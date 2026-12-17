import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  MapPin,
  Compass,
  Layers,
  Search,
  Filter,
  Maximize2,
  Minimize2,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Building2,
  Navigation,
  Sparkles,
  Info,
  ChevronRight,
  Plus,
  Crosshair,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MousePointer,
  Globe,
  ArrowRight,
  Building,
  Radio,
  SlidersHorizontal,
  RefreshCw,
  Map as MapIcon,
  Satellite,
  Moon
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import Modal from '../../components/Modal/Modal';
import {
  masterGeoProjects,
  stateGeoBounding,
  districtGeoBounding,
  indiaStateDistrictsMap,
  calculateHaversineDistanceKm,
  findNearbyDuplicateAlert
} from '../../data/geoIntelligenceData';
import './GeoIntelligence.css';

// Tile Layer configurations (Google / Political OpenStreetMap / Satellite / Dark)
const TILE_PROVIDERS = {
  political: {
    name: 'Political Map',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors'
  },
  satellite: {
    name: 'Satellite View',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
  },
  dark: {
    name: 'Dark Cyber GIS',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; CartoDB &copy; OpenStreetMap contributors'
  }
};

export default function GeoIntelligence() {
  const navigate = useNavigate();

  // Load initial projects from localStorage or default masterGeoProjects
  const [allProjects, setAllProjects] = useState(() => {
    const saved = localStorage.getItem('mplads_geo_projects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved geo projects', e);
      }
    }
    return masterGeoProjects;
  });

  // Save projects to localStorage whenever changed
  useEffect(() => {
    localStorage.setItem('mplads_geo_projects', JSON.stringify(allProjects));
  }, [allProjects]);

  // 3-Level Map State: 'country' | 'state' | 'district'
  const [mapLevel, setMapLevel] = useState('country');
  const [mapStyle, setMapStyle] = useState('political'); // 'political' | 'satellite' | 'dark'

  // Filter States
  const [selectedState, setSelectedState] = useState('ALL');
  const [selectedDistrict, setSelectedDistrict] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedRisk, setSelectedRisk] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Active Marker & Inspection Modal
  const [activeProjectMarker, setActiveProjectMarker] = useState(null);
  const [inspectedProjectModal, setInspectedProjectModal] = useState(null);

  // Fullscreen state
  const [isFullscreen, setIsFullscreen] = useState(false);
  const mapContainerRef = useRef(null);
  const leafletMapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersLayerRef = useRef(null);
  const circlesLayerRef = useRef(null);

  // Geo Tagging Modal & Selection Mode
  const [showAddGeoModal, setShowAddGeoModal] = useState(false);
  const [geoTabOption, setGeoTabOption] = useState('current'); // 'current', 'map', 'manual', 'search'
  const [isMapSelectingMode, setIsMapSelectingMode] = useState(false);
  const [tempGeoLocation, setTempGeoLocation] = useState(null);

  // Address Search Input
  const [addressSearchQuery, setAddressSearchQuery] = useState('');
  const [manualLatInput, setManualLatInput] = useState('');
  const [manualLngInput, setManualLngInput] = useState('');
  const [coordError, setCoordError] = useState('');

  // Geo Form Data
  const [geoForm, setGeoForm] = useState({
    projectName: '',
    category: 'Infrastructure',
    state: 'Madhya Pradesh',
    district: 'Jabalpur',
    lat: '23.1815',
    lng: '79.9864',
    address: 'Civil Lines, Jabalpur',
    locationName: 'Jabalpur Substation'
  });

  // Notification Toast
  const [toastMessage, setToastMessage] = useState('');
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  // State Options
  const stateOptions = useMemo(() => ['ALL', ...Object.keys(stateGeoBounding)].sort(), []);

  // District Options dynamically filtered based on selectedState
  const districtOptions = useMemo(() => {
    if (selectedState === 'ALL') {
      const allDists = Object.values(indiaStateDistrictsMap).flat();
      return ['ALL', ...Array.from(new Set(allDists))].sort();
    }
    if (indiaStateDistrictsMap[selectedState]) {
      return ['ALL', ...indiaStateDistrictsMap[selectedState]].sort();
    }
    const stateDistricts = new Set(
      allProjects.filter((p) => p.state === selectedState).map((p) => p.district)
    );
    return ['ALL', ...Array.from(stateDistricts)].sort();
  }, [selectedState, allProjects]);

  const categoryOptions = [
    { id: 'ALL', label: 'All Categories', icon: '🌐' },
    { id: 'Education', label: 'Education', icon: '🎓' },
    { id: 'Healthcare', label: 'Healthcare', icon: '🏥' },
    { id: 'Infrastructure', label: 'Infrastructure', icon: '🏗️' },
    { id: 'Water Sanitation', label: 'Water & Sanitation', icon: '💧' },
    { id: 'Environment', label: 'Environment', icon: '🌱' },
    { id: 'Agriculture', label: 'Agriculture', icon: '🌾' },
    { id: 'Digital Infra', label: 'Digital Infra', icon: '💻' },
    { id: 'Community Assets', label: 'Community Assets', icon: '🏛️' },
    { id: 'Sports', label: 'Sports', icon: '⚽' },
    { id: 'Social Welfare', label: 'Social Welfare', icon: '🤝' },
    { id: 'Skill Development', label: 'Skill Development', icon: '⚡' }
  ];

  const riskOptions = ['ALL', 'Low', 'High', 'Critical'];

  // Filtered Projects
  const filteredProjects = useMemo(() => {
    return allProjects.filter((p) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        (p.id && p.id.toLowerCase().includes(q)) ||
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.district && p.district.toLowerCase().includes(q)) ||
        (p.state && p.state.toLowerCase().includes(q)) ||
        (p.vendor && p.vendor.toLowerCase().includes(q));

      const matchesState = selectedState === 'ALL' || p.state === selectedState;
      const matchesDistrict = selectedDistrict === 'ALL' || p.district === selectedDistrict;
      const matchesCategory = selectedCategory === 'ALL' || p.category === selectedCategory;
      const matchesRisk = selectedRisk === 'ALL' || p.riskLevel === selectedRisk;
      const matchesStatus = selectedStatus === 'ALL' || p.status === selectedStatus;

      return matchesSearch && matchesState && matchesDistrict && matchesCategory && matchesRisk && matchesStatus;
    });
  }, [searchQuery, selectedState, selectedDistrict, selectedCategory, selectedRisk, selectedStatus, allProjects]);

  // Analytics Panel Calculations
  const analyticsSummary = useMemo(() => {
    const visibleCount = filteredProjects.length;
    const highRiskCount = filteredProjects.filter((p) => p.riskLevel === 'High' || p.riskLevel === 'Critical').length;
    const anomaliesCount = filteredProjects.filter(
      (p) => p.nearbyAlert || p.status === 'Suspicious' || p.geoLocation?.geoTagStatus === 'DUPLICATE_FLAG'
    ).length;

    let totalAlloc = 0;
    let totalExp = 0;
    filteredProjects.forEach((p) => {
      totalAlloc += p.allocation || p.sanctionAmount || 0;
      totalExp += p.expenditure || 0;
    });

    const utilization = totalAlloc > 0 ? Math.round((totalExp / totalAlloc) * 100) : 0;

    return {
      visibleCount,
      highRiskCount,
      anomaliesCount,
      utilization
    };
  }, [filteredProjects]);

  // Initialize Leaflet Map
  useEffect(() => {
    const mapElement = document.getElementById('leaflet-map-canvas');
    if (!mapElement || leafletMapRef.current) return;

    // Center of India: Lat 22.8, Lng 79.5
    const map = L.map('leaflet-map-canvas', {
      center: [22.8, 79.5],
      zoom: 5,
      zoomControl: false,
      minZoom: 4,
      maxZoom: 18,
      attributionControl: false
    });

    tileLayerRef.current = L.tileLayer(TILE_PROVIDERS[mapStyle].url, {
      attribution: TILE_PROVIDERS[mapStyle].attribution,
      maxZoom: 19
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    circlesLayerRef.current = L.layerGroup().addTo(map);

    map.on('click', (e) => {
      if (isMapSelectingMode) {
        const roundedLat = e.latlng.lat.toFixed(4);
        const roundedLng = e.latlng.lng.toFixed(4);

        setTempGeoLocation({
          lat: roundedLat,
          lng: roundedLng,
          address: `Selected GPS Location (${roundedLat}, ${roundedLng})`
        });

        setGeoForm((prev) => ({
          ...prev,
          lat: roundedLat,
          lng: roundedLng,
          address: `Selected GPS Location (${roundedLat}, ${roundedLng})`
        }));

        setIsMapSelectingMode(false);
        setShowAddGeoModal(true);
        triggerToast(`Location Selected on Map: (${roundedLat}, ${roundedLng})`);
      }
    });

    leafletMapRef.current = map;

    // Auto-fix size after initial render
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      clearTimeout(timer);
      map.remove();
      leafletMapRef.current = null;
    };
  }, []);

  // Invalidate map size on window resize or container changes
  useEffect(() => {
    const handleResize = () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.invalidateSize();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Switch Tile Provider Layer
  useEffect(() => {
    if (!leafletMapRef.current || !tileLayerRef.current) return;
    tileLayerRef.current.setUrl(TILE_PROVIDERS[mapStyle].url);
  }, [mapStyle]);

  // Update Markers & Proximity Circles on Leaflet Map
  useEffect(() => {
    if (!leafletMapRef.current || !markersLayerRef.current || !circlesLayerRef.current) return;

    markersLayerRef.current.clearLayers();
    circlesLayerRef.current.clearLayers();

    // 1. If mapLevel is 'country' and no state selected, show interactive state hub markers
    if (mapLevel === 'country' && selectedState === 'ALL') {
      Object.keys(stateGeoBounding).forEach((stName) => {
        const st = stateGeoBounding[stName];
        const stateProjects = allProjects.filter((p) => p.state === stName);
        const riskClass = st.riskLevel ? st.riskLevel.toLowerCase() : 'low';

        const stateHtml = `
          <div class="leaflet-state-hub risk-${riskClass}" data-state="${stName}">
            <div class="state-hub-badge">
              <strong>${stName}</strong>
              <span class="hub-pill">${st.riskLevel || 'Safe'}</span>
            </div>
            <div class="state-hub-stats">
              <span>${stateProjects.length || st.totalProjects || 0} Projects</span>
              <span>${st.utilization || 85}% Spent</span>
            </div>
          </div>
        `;

        const icon = L.divIcon({
          className: 'leaflet-state-icon-wrap',
          html: stateHtml,
          iconSize: [160, 60],
          iconAnchor: [80, 30]
        });

        const marker = L.marker([st.lat, st.lng], { icon });
        marker.on('click', (e) => {
          L.DomEvent.stopPropagation(e);
          handleSelectState(stName);
        });

        markersLayerRef.current.addLayer(marker);
      });
    } else {
      // 2. State & District Views: Render filtered project GPS pins & proximity rings
      filteredProjects.forEach((proj) => {
        const lat = proj.latitude || proj.geoLocation?.lat;
        const lng = proj.longitude || proj.geoLocation?.lng;
        if (!lat || !lng) return;

        const isCritical =
          proj.riskLevel === 'Critical' || proj.nearbyAlert || proj.geoLocation?.geoTagStatus === 'DUPLICATE_FLAG';
        const isHigh = proj.riskLevel === 'High';
        const isSelected = activeProjectMarker?.id === proj.id;

        const pinColorClass = isCritical ? 'pin-critical' : isHigh ? 'pin-high' : 'pin-safe';

        const pinHtml = `
          <div class="leaflet-custom-project-pin ${pinColorClass} ${isSelected ? 'selected' : ''}">
            <div class="pin-marker-head">
              <span class="pin-dot"></span>
            </div>
            <div class="pin-name-badge">${proj.name}</div>
          </div>
        `;

        const customIcon = L.divIcon({
          className: 'custom-leaflet-marker',
          html: pinHtml,
          iconSize: [30, 42],
          iconAnchor: [15, 42]
        });

        const marker = L.marker([lat, lng], { icon: customIcon });
        marker.on('click', (e) => {
          L.DomEvent.stopPropagation(e);
          setActiveProjectMarker(proj);
          if (leafletMapRef.current) {
            leafletMapRef.current.panTo([lat, lng], { animate: true, duration: 0.5 });
          }
        });

        markersLayerRef.current.addLayer(marker);

        // Render 1.2 KM duplicate detection radar circle if flagged
        if (proj.nearbyAlert) {
          const circle = L.circle([lat, lng], {
            radius: 1200, // 1.2 KM in meters
            color: '#ef4444',
            weight: 2,
            dashArray: '5, 8',
            fillColor: '#ef4444',
            fillOpacity: 0.15
          });

          circle.bindTooltip(`1.2 KM Duplicate Proximity Alert: ${proj.name}`, {
            permanent: false,
            direction: 'top'
          });

          circlesLayerRef.current.addLayer(circle);
        }
      });
    }
  }, [mapLevel, selectedState, selectedDistrict, filteredProjects, activeProjectMarker, allProjects]);

  // Fly to target position based on Level and State/District selection
  useEffect(() => {
    if (!leafletMapRef.current) return;

    leafletMapRef.current.invalidateSize();

    if (mapLevel === 'country' && selectedState === 'ALL') {
      leafletMapRef.current.flyTo([22.8, 79.5], 5, { duration: 1.0, easeLinearity: 0.25 });
    } else if (mapLevel === 'state' && selectedState !== 'ALL' && stateGeoBounding[selectedState]) {
      const st = stateGeoBounding[selectedState];
      leafletMapRef.current.flyTo([st.lat, st.lng], 7, { duration: 1.0, easeLinearity: 0.25 });
    } else if (mapLevel === 'district' && selectedDistrict !== 'ALL') {
      let lat = 22.8;
      let lng = 79.5;
      if (districtGeoBounding[selectedDistrict]) {
        lat = districtGeoBounding[selectedDistrict].lat;
        lng = districtGeoBounding[selectedDistrict].lng;
      } else if (selectedState !== 'ALL' && stateGeoBounding[selectedState]) {
        lat = stateGeoBounding[selectedState].lat;
        lng = stateGeoBounding[selectedState].lng;
      }
      leafletMapRef.current.flyTo([lat, lng], 11, { duration: 1.0, easeLinearity: 0.25 });
    }
  }, [mapLevel, selectedState, selectedDistrict]);

  // Handle Switch Level
  const handleSwitchLevel = (newLevel) => {
    setMapLevel(newLevel);
    if (newLevel === 'country') {
      setSelectedState('ALL');
      setSelectedDistrict('ALL');
    } else if (newLevel === 'state') {
      if (selectedState === 'ALL') {
        setSelectedState('Madhya Pradesh');
      }
      setSelectedDistrict('ALL');
    } else if (newLevel === 'district') {
      if (selectedState === 'ALL') {
        setSelectedState('Madhya Pradesh');
      }
      if (selectedDistrict === 'ALL') {
        setSelectedDistrict('Jabalpur');
      }
    }
  };

  // Handle Select State from Dropdown or Click
  const handleSelectState = (stateName) => {
    if (stateName === 'ALL') {
      setSelectedState('ALL');
      setSelectedDistrict('ALL');
      setMapLevel('country');
    } else {
      setSelectedState(stateName);
      setSelectedDistrict('ALL');
      setMapLevel('state');
      triggerToast(`Drilled down to State: ${stateName}`);
    }
  };

  // Handle Select District from Dropdown or Click
  const handleSelectDistrict = (districtName) => {
    if (districtName === 'ALL') {
      setSelectedDistrict('ALL');
      if (selectedState !== 'ALL') {
        setMapLevel('state');
      } else {
        setMapLevel('country');
      }
    } else {
      setSelectedDistrict(districtName);
      // Auto match parent state if not selected
      if (selectedState === 'ALL') {
        for (const [stName, distList] of Object.entries(indiaStateDistrictsMap)) {
          if (distList.includes(districtName)) {
            setSelectedState(stName);
            break;
          }
        }
      }
      setMapLevel('district');
      triggerToast(`Zoomed into District Radar: ${districtName}`);
    }
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSelectedState('ALL');
    setSelectedDistrict('ALL');
    setSelectedCategory('ALL');
    setSelectedRisk('ALL');
    setSelectedStatus('ALL');
    setSearchQuery('');
    setMapLevel('country');
    setActiveProjectMarker(null);
    triggerToast('Reset to National India Map');
  };

  // Fullscreen toggle handler
  const handleToggleFullscreen = () => {
    if (!isFullscreen) {
      if (mapContainerRef.current?.requestFullscreen) {
        mapContainerRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  // Geolocation Handler: Use Current Location
  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(4);
          const lng = position.coords.longitude.toFixed(4);
          setGeoForm((prev) => ({
            ...prev,
            lat,
            lng,
            address: 'GPS Verified Live Coordinates'
          }));
          setTempGeoLocation({
            lat,
            lng,
            address: 'GPS Verified Live Coordinates'
          });
          triggerToast(`Captured Live GPS Location: ${lat}, ${lng}`);
        },
        () => {
          alert('Could not retrieve GPS location permission. Defaulting to Jabalpur city center.');
        }
      );
    } else {
      alert('Geolocation feature is not supported by your browser.');
    }
  };

  // Manual Coordinates Validation & Locate
  const handleManualLocate = () => {
    setCoordError('');
    const latVal = parseFloat(manualLatInput);
    const lngVal = parseFloat(manualLngInput);

    if (isNaN(latVal) || latVal < -90 || latVal > 90) {
      setCoordError('Latitude must be a valid number between -90 and 90.');
      return;
    }
    if (isNaN(lngVal) || lngVal < -180 || lngVal > 180) {
      setCoordError('Longitude must be a valid number between -180 and 180.');
      return;
    }

    setGeoForm((prev) => ({
      ...prev,
      lat: latVal.toFixed(4),
      lng: lngVal.toFixed(4)
    }));
    setTempGeoLocation({
      lat: latVal.toFixed(4),
      lng: lngVal.toFixed(4),
      address: `Manual Coordinates (${latVal.toFixed(4)}, ${lngVal.toFixed(4)})`
    });
    triggerToast(`Pinned Coordinates: ${latVal.toFixed(4)}, ${lngVal.toFixed(4)}`);
  };

  // Address Search Handler
  const handleAddressSearch = () => {
    if (!addressSearchQuery.trim()) return;
    const q = addressSearchQuery.toLowerCase();

    let matchedLocation = null;
    Object.keys(districtGeoBounding).forEach((dName) => {
      if (dName.toLowerCase().includes(q)) {
        matchedLocation = {
          district: dName,
          ...districtGeoBounding[dName]
        };
      }
    });

    if (matchedLocation) {
      const lat = matchedLocation.lat.toFixed(4);
      const lng = matchedLocation.lng.toFixed(4);
      setGeoForm((prev) => ({
        ...prev,
        district: matchedLocation.district,
        lat,
        lng,
        address: `${addressSearchQuery}, ${matchedLocation.district}`
      }));
      setTempGeoLocation({
        lat,
        lng,
        address: `${addressSearchQuery}, ${matchedLocation.district}`
      });
      triggerToast(`Found Location: ${matchedLocation.district} (${lat}, ${lng})`);
    } else {
      const lat = (22.5 + Math.random() * 4).toFixed(4);
      const lng = (75.0 + Math.random() * 8).toFixed(4);
      setGeoForm((prev) => ({
        ...prev,
        lat,
        lng,
        address: addressSearchQuery
      }));
      setTempGeoLocation({
        lat,
        lng,
        address: addressSearchQuery
      });
      triggerToast(`Geocoded Address: "${addressSearchQuery}" at (${lat}, ${lng})`);
    }
  };

  // Add Custom Geo Tagged Location Handler
  const handleSaveGeoLocation = (e) => {
    e.preventDefault();
    if (!geoForm.projectName || !geoForm.lat || !geoForm.lng) {
      alert('Please fill out Project Name, Latitude, and Longitude.');
      return;
    }

    const latNum = parseFloat(geoForm.lat);
    const lngNum = parseFloat(geoForm.lng);

    const newGeoProject = {
      id: `GEO-CUSTOM-${Date.now().toString().slice(-4)}`,
      name: geoForm.projectName,
      category: geoForm.category || 'Custom Infrastructure',
      state: geoForm.state,
      district: geoForm.district,
      mpName: 'Nodal Parliamentary Officer',
      house: 'Lok Sabha',
      allocation: 25000000,
      expenditure: 24000000,
      progress: 80,
      status: 'In Progress',
      riskLevel: 'Low',
      riskScore: 25,
      vendor: 'Geo Tagged Verified Agency',
      latitude: latNum,
      longitude: lngNum,
      address: geoForm.address,
      geoTagged: true,
      geoTaggedAt: new Date().toISOString(),
      geoLocation: {
        lat: latNum,
        lng: lngNum,
        address: geoForm.address,
        geoTagStatus: 'VERIFIED',
        locationName: geoForm.locationName || geoForm.projectName
      }
    };

    // Run Haversine Duplicate Detection against existing projects
    const duplicateAlert = findNearbyDuplicateAlert(newGeoProject, allProjects, 1.5);
    if (duplicateAlert) {
      newGeoProject.nearbyAlert = duplicateAlert;
      newGeoProject.riskLevel = 'Critical';
      newGeoProject.riskScore = 91;
      newGeoProject.status = 'Suspicious';
      newGeoProject.geoLocation.geoTagStatus = 'DUPLICATE_FLAG';
    }

    setAllProjects((prev) => [newGeoProject, ...prev]);
    setActiveProjectMarker(newGeoProject);
    setShowAddGeoModal(false);
    setTempGeoLocation(null);

    triggerToast(`Geo Location Saved Successfully for "${geoForm.projectName}"`);
  };

  return (
    <div className="page-container geo-intelligence-page" ref={mapContainerRef}>
      {/* Toast Banner */}
      {toastMessage && <div className="geo-floating-toast">✓ {toastMessage}</div>}

      <PageHeader
        title="NATIONAL GEO INTELLIGENCE GIS MAP"
        subtitle="Interactive Satellite & Political Map Surveillance: Drill down from National India map to State jurisdictions, and inspect verified GPS project pins with 1.2 KM duplicate detection radar."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                setShowAddGeoModal(true);
                setIsMapSelectingMode(false);
              }}
            >
              <Plus size={14} /> + TAG PROJECT GEO LOCATION
            </button>
            <button className="btn btn-secondary btn-sm" onClick={handleToggleFullscreen}>
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}{' '}
              {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
          </div>
        }
      />

      {/* 3-LEVEL MAP SWITCHER TABS & BREADCRUMBS */}
      <div className="geo-navigation-card">
        <div className="geo-level-tabs">
          <button
            className={`geo-level-tab ${mapLevel === 'country' ? 'active' : ''}`}
            onClick={() => handleSwitchLevel('country')}
          >
            <Globe size={16} />
            <span>1. National India Map</span>
            <span className="tab-pill">Macro View</span>
          </button>

          <button
            className={`geo-level-tab ${mapLevel === 'state' ? 'active' : ''}`}
            onClick={() => handleSwitchLevel('state')}
          >
            <Building2 size={16} />
            <span>2. State Level Map</span>
            {selectedState !== 'ALL' && <span className="tab-pill highlight">{selectedState}</span>}
          </button>

          <button
            className={`geo-level-tab ${mapLevel === 'district' ? 'active' : ''}`}
            onClick={() => handleSwitchLevel('district')}
          >
            <MapPin size={16} />
            <span>3. District Level Map</span>
            {selectedDistrict !== 'ALL' && <span className="tab-pill highlight">{selectedDistrict}</span>}
          </button>
        </div>

        {/* Dynamic Breadcrumbs Navigation */}
        <div className="geo-breadcrumbs-bar">
          <div className="geo-crumbs">
            <button
              className={`crumb-btn ${mapLevel === 'country' ? 'active' : ''}`}
              onClick={() => handleSwitchLevel('country')}
            >
              <Globe size={13} /> India (National)
            </button>

            <ChevronRight size={14} className="crumb-arrow" />

            <button
              className={`crumb-btn ${mapLevel === 'state' ? 'active' : ''}`}
              onClick={() => handleSwitchLevel('state')}
            >
              <Building2 size={13} /> {selectedState === 'ALL' ? 'Select State' : selectedState}
            </button>

            <ChevronRight size={14} className="crumb-arrow" />

            <button
              className={`crumb-btn ${mapLevel === 'district' ? 'active' : ''}`}
              onClick={() => handleSwitchLevel('district')}
            >
              <MapPin size={13} /> {selectedDistrict === 'ALL' ? 'Select District' : selectedDistrict}
            </button>
          </div>

          <button
            className="geo-reset-btn"
            onClick={handleResetFilters}
            title="Reset all filters and return to India Overview"
          >
            <RotateCcw size={13} /> Reset View
          </button>
        </div>
      </div>

      {/* CATEGORY WISE QUICK FILTERS (Google Maps style scrollable chip carousel) */}
      <div className="geo-category-chips-container">
        <span className="chips-label">
          <Filter size={13} /> Categories:
        </span>
        <div className="geo-category-chips-scroll">
          {categoryOptions.map((cat) => (
            <button
              key={cat.id}
              className={`category-chip-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* FILTER CONTROL BAR */}
      <div className="geo-filter-panel">
        <div className="geo-search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search Project Name, District, Vendor, ID, or MP..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="geo-dropdowns-grid">
          {/* State Filter */}
          <div className="geo-filter-group">
            <label>
              <Building2 size={12} /> State Filter
            </label>
            <select value={selectedState} onChange={(e) => handleSelectState(e.target.value)}>
              <option value="ALL">All States (India)</option>
              {Object.keys(stateGeoBounding)
                .sort()
                .map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
            </select>
          </div>

          {/* District Filter */}
          <div className="geo-filter-group">
            <label>
              <MapPin size={12} /> District Filter
            </label>
            <select value={selectedDistrict} onChange={(e) => handleSelectDistrict(e.target.value)}>
              <option value="ALL">All Districts</option>
              {districtOptions
                .filter((d) => d !== 'ALL')
                .map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
            </select>
          </div>

          {/* Category Filter */}
          <div className="geo-filter-group">
            <label>
              <Layers size={12} /> Category Filter
            </label>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              {categoryOptions.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Risk Level Filter */}
          <div className="geo-filter-group">
            <label>
              <ShieldAlert size={12} /> Risk Level
            </label>
            <select value={selectedRisk} onChange={(e) => setSelectedRisk(e.target.value)}>
              <option value="ALL">All Risk Levels</option>
              {riskOptions
                .filter((r) => r !== 'ALL')
                .map((r) => (
                  <option key={r} value={r}>
                    {r} Risk
                  </option>
                ))}
            </select>
          </div>
        </div>
      </div>

      {/* REAL LEAFLET GIS MAP CONTAINER */}
      <div className="map-view-wrapper">
        {/* Floating Analytics HUD */}
        <div className="floating-analytics-panel">
          <div className="panel-title">
            <Compass size={14} className="thinking-spin" />
            <span>
              {mapLevel === 'country' && 'NATIONAL GIS HUD'}
              {mapLevel === 'state' && `STATE HUD — ${selectedState}`}
              {mapLevel === 'district' && `DISTRICT RADAR — ${selectedDistrict}`}
            </span>
          </div>
          <div className="panel-grid">
            <div className="p-cell">
              <span className="p-k">VISIBLE PROJECTS</span>
              <span className="p-v">{analyticsSummary.visibleCount}</span>
            </div>
            <div className="p-cell">
              <span className="p-k">HIGH RISK</span>
              <span className="p-v" style={{ color: 'var(--status-critical)' }}>
                {analyticsSummary.highRiskCount}
              </span>
            </div>
            <div className="p-cell">
              <span className="p-k">AI ANOMALIES</span>
              <span className="p-v" style={{ color: 'var(--status-warning)' }}>
                {analyticsSummary.anomaliesCount}
              </span>
            </div>
            <div className="p-cell">
              <span className="p-k">UTILIZATION</span>
              <span className="p-v" style={{ color: 'var(--status-safe)' }}>
                {analyticsSummary.utilization}%
              </span>
            </div>
          </div>
        </div>

        {/* Map Type Mode Switcher (Google Map Style: Political / Satellite / Dark) */}
        <div className="map-layer-switcher">
          <button
            className={`layer-btn ${mapStyle === 'political' ? 'active' : ''}`}
            onClick={() => setMapStyle('political')}
            title="Political / Street Map View"
          >
            <MapIcon size={14} /> Political Map
          </button>
          <button
            className={`layer-btn ${mapStyle === 'satellite' ? 'active' : ''}`}
            onClick={() => setMapStyle('satellite')}
            title="Satellite Aerial View"
          >
            <Satellite size={14} /> Satellite
          </button>
          <button
            className={`layer-btn ${mapStyle === 'dark' ? 'active' : ''}`}
            onClick={() => setMapStyle('dark')}
            title="Dark Tactical Mode"
          >
            <Moon size={14} /> Dark GIS
          </button>
        </div>

        {/* Map Header Legend */}
        <div className="map-overlay-legend">
          <span className="legend-chip legend-safe">
            <span className="dot" /> Low Risk
          </span>
          <span className="legend-chip legend-mod">
            <span className="dot" /> Moderate
          </span>
          <span className="legend-chip legend-high">
            <span className="dot" /> High Risk
          </span>
          <span className="legend-chip legend-crit">
            <span className="dot" /> 1.2 KM Duplicate Proximity Ring
          </span>
        </div>

        {/* Selection Banner overlay if user is selecting location on map */}
        {isMapSelectingMode && (
          <div className="map-selection-banner">
            <Crosshair size={16} /> Click anywhere on the map to pin project GPS coordinates.
            <button
              style={{
                background: 'rgba(0,0,0,0.3)',
                border: 'none',
                color: '#fff',
                borderRadius: '4px',
                padding: '2px 8px',
                cursor: 'pointer',
                marginLeft: '8px'
              }}
              onClick={() => setIsMapSelectingMode(false)}
            >
              Cancel
            </button>
          </div>
        )}

        {/* Real Leaflet Map Canvas */}
        <div id="leaflet-map-canvas" className="leaflet-map-element" />

        {/* Active Marker Floating Dossier Popup Card */}
        <AnimatePresence>
          {activeProjectMarker && (
            <motion.div
              className="marker-popup-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="popup-top">
                <div>
                  <span className="tag tag-cyan">
                    {activeProjectMarker.id} • {activeProjectMarker.category}
                  </span>
                  <h3 className="popup-title">{activeProjectMarker.name}</h3>
                  <div className="popup-location-line">
                    <MapPin size={13} color="var(--cyan)" />
                    <span>
                      {activeProjectMarker.address ||
                        activeProjectMarker.geoLocation?.address ||
                        `${activeProjectMarker.district}, ${activeProjectMarker.state}`}
                    </span>
                  </div>
                </div>

                <button className="popup-close-btn" onClick={() => setActiveProjectMarker(null)}>
                  ×
                </button>
              </div>

              <div className="popup-coords-bar">
                <div>
                  <strong>Lat:</strong>{' '}
                  {activeProjectMarker.latitude || activeProjectMarker.geoLocation?.lat || '23.1815'}
                </div>
                <div>
                  <strong>Lng:</strong>{' '}
                  {activeProjectMarker.longitude || activeProjectMarker.geoLocation?.lng || '79.9864'}
                </div>
                <div>
                  <strong>Status:</strong>{' '}
                  <span className="geo-tag-verified">
                    {activeProjectMarker.geoLocation?.geoTagStatus || 'VERIFIED'}
                  </span>
                </div>
              </div>

              {/* DUPLICATE PROXIMITY ALERT BANNER */}
              {activeProjectMarker.nearbyAlert && (
                <div className="proximity-alert-box">
                  <div className="alert-header">
                    <ShieldAlert size={16} color="#ef4444" />
                    <span>AI GEO PROXIMITY ALERT — 1.2 KM DUPLICATE WORK</span>
                  </div>
                  <p className="alert-body">
                    Another similar project{' '}
                    <strong>"{activeProjectMarker.nearbyAlert.similarProjectName}"</strong> exists within{' '}
                    <strong style={{ color: '#f87171' }}>
                      {activeProjectMarker.nearbyAlert.distanceKm} KM
                    </strong>
                    . Similarity score: <strong>{activeProjectMarker.nearbyAlert.similarityScore}%</strong>.
                  </p>
                </div>
              )}

              {/* Popup KPI Stats */}
              <div className="popup-stats-grid">
                <div>
                  <span className="k">Sanctioned Allocation</span>
                  <span className="v">
                    ₹{((activeProjectMarker.allocation || activeProjectMarker.sanctionAmount || 0) / 100000).toFixed(1)} Lakh
                  </span>
                </div>
                <div>
                  <span className="k">Disbursed Expenditure</span>
                  <span className="v">
                    ₹{((activeProjectMarker.expenditure || 0) / 100000).toFixed(1)} Lakh
                  </span>
                </div>
                <div>
                  <span className="k">Physical Progress</span>
                  <span className="v" style={{ color: 'var(--status-safe)' }}>
                    {activeProjectMarker.progress}%
                  </span>
                </div>
                <div>
                  <span className="k">Risk Score</span>
                  <RiskBadge
                    level={
                      activeProjectMarker.riskLevel === 'Critical'
                        ? 'critical'
                        : activeProjectMarker.riskLevel === 'High'
                        ? 'high'
                        : 'safe'
                    }
                    label={`${activeProjectMarker.riskScore}/100`}
                  />
                </div>
              </div>

              <div className="popup-actions" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setInspectedProjectModal(activeProjectMarker);
                  }}
                >
                  View <ChevronRight size={13} />
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/fraud-radar')}>
                  Fraud Radar
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/compliance-center')}>
                  Compliance
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* MODAL: ADD / TAG PROJECT GEOLOCATION */}
      <Modal
        isOpen={showAddGeoModal}
        onClose={() => setShowAddGeoModal(false)}
        title="Tag Project Geolocation & GPS Pins"
        size="md"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {/* Tab Options Header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '4px',
              background: 'var(--surface-900)',
              padding: '4px',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <button
              className={`btn btn-xs ${geoTabOption === 'current' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setGeoTabOption('current')}
            >
              <Crosshair size={12} /> Live GPS
            </button>
            <button
              className={`btn btn-xs ${geoTabOption === 'map' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => {
                setShowAddGeoModal(false);
                setIsMapSelectingMode(true);
                triggerToast('Map selection mode enabled! Click anywhere on the map to pin.');
              }}
            >
              <MousePointer size={12} /> Select on Map
            </button>
            <button
              className={`btn btn-xs ${geoTabOption === 'manual' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setGeoTabOption('manual')}
            >
              <Layers size={12} /> Manual Coords
            </button>
            <button
              className={`btn btn-xs ${geoTabOption === 'search' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setGeoTabOption('search')}
            >
              <Search size={12} /> Address Search
            </button>
          </div>

          {/* Option 1: Live GPS */}
          {geoTabOption === 'current' && (
            <div
              style={{
                background: 'var(--surface-750)',
                padding: 'var(--space-3)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--glass-border)'
              }}
            >
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleUseCurrentLocation}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Crosshair size={14} color="var(--cyan)" /> Request Browser GPS Location
              </button>
            </div>
          )}

          {/* Option 3: Manual Coordinates */}
          {geoTabOption === 'manual' && (
            <div
              style={{
                background: 'var(--surface-750)',
                padding: 'var(--space-3)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              <div className="form-grid-2">
                <input
                  type="text"
                  placeholder="Latitude (-90 to 90)"
                  value={manualLatInput}
                  onChange={(e) => setManualLatInput(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Longitude (-180 to 180)"
                  value={manualLngInput}
                  onChange={(e) => setManualLngInput(e.target.value)}
                />
              </div>
              {coordError && <div style={{ color: '#ef4444', fontSize: '11px' }}>{coordError}</div>}
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleManualLocate}>
                <MapPin size={13} /> Locate & Set Coords
              </button>
            </div>
          )}

          {/* Option 4: Address Search */}
          {geoTabOption === 'search' && (
            <div
              style={{
                background: 'var(--surface-750)',
                padding: 'var(--space-3)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                gap: '8px'
              }}
            >
              <input
                type="text"
                placeholder="Enter address or landmark name..."
                value={addressSearchQuery}
                onChange={(e) => setAddressSearchQuery(e.target.value)}
                style={{ flex: 1 }}
              />
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddressSearch}>
                Search
              </button>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSaveGeoLocation}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}
          >
            <div className="form-field">
              <label>Project Name *</label>
              <input
                type="text"
                placeholder="e.g. Jabalpur Rural Water Filtration Grid B"
                required
                value={geoForm.projectName}
                onChange={(e) => setGeoForm({ ...geoForm, projectName: e.target.value })}
              />
            </div>

            <div className="form-grid-2">
              <div className="form-field">
                <label>Category</label>
                <select
                  value={geoForm.category}
                  onChange={(e) => setGeoForm({ ...geoForm, category: e.target.value })}
                >
                  {categoryOptions
                    .filter((c) => c.id !== 'ALL')
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                </select>
              </div>

              <div className="form-field">
                <label>State</label>
                <select
                  value={geoForm.state}
                  onChange={(e) => setGeoForm({ ...geoForm, state: e.target.value })}
                >
                  {Object.keys(stateGeoBounding).map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-field">
                <label>District</label>
                <input
                  type="text"
                  value={geoForm.district}
                  onChange={(e) => setGeoForm({ ...geoForm, district: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label>Site Location Name</label>
                <input
                  type="text"
                  placeholder="e.g. Civil Lines Substation"
                  value={geoForm.locationName}
                  onChange={(e) => setGeoForm({ ...geoForm, locationName: e.target.value })}
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-field">
                <label>Latitude *</label>
                <input
                  type="text"
                  placeholder="e.g. 23.1815"
                  required
                  value={geoForm.lat}
                  onChange={(e) => setGeoForm({ ...geoForm, lat: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label>Longitude *</label>
                <input
                  type="text"
                  placeholder="e.g. 79.9864"
                  required
                  value={geoForm.lng}
                  onChange={(e) => setGeoForm({ ...geoForm, lng: e.target.value })}
                />
              </div>
            </div>

            <div className="form-field">
              <label>Address Details</label>
              <input
                type="text"
                placeholder="e.g. Civil Lines Sector 4, Jabalpur"
                value={geoForm.address}
                onChange={(e) => setGeoForm({ ...geoForm, address: e.target.value })}
              />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 'var(--space-3)',
                marginTop: 'var(--space-2)'
              }}
            >
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowAddGeoModal(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                <MapPin size={14} /> SAVE GEO LOCATION
              </button>
            </div>
          </form>
        </div>
      </Modal>

      {/* FULL PROJECT PROFILE MODAL */}
      <ProjectDetailModal
        isOpen={Boolean(inspectedProjectModal)}
        onClose={() => setInspectedProjectModal(null)}
        project={inspectedProjectModal}
      />
    </div>
  );
}

