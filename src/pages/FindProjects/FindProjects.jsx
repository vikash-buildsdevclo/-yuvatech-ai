import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader/PageHeader';
import SearchBar from '../../components/SearchBar/SearchBar';
import FilterPanel from '../../components/FilterPanel/FilterPanel';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import EmptyState from '../../components/EmptyState/EmptyState';
import ExportButton from '../../components/ExportButton/ExportButton';
import { masterProjectsData } from '../../data/masterProjectsData';
import { uniqueStates } from '../../data/demoData';
import { useApp } from '../../context/AppContext';
import { filterProjectsForRole } from '../../utils/rbacEngine';
import './FindProjects.css';

const projectCategoriesList = [
  'Education',
  'Healthcare',
  'Road Infrastructure',
  'Drinking Water',
  'Sanitation',
  'Community Assets',
  'Sports Infrastructure',
  'Digital Infrastructure',
];

const projectStatusesList = ['Completed', 'In Progress', 'Delayed'];

export default function FindProjects() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialDistrict = searchParams.get('district') || '';
  const initialState = searchParams.get('state') || '';

  const [searchTerm, setSearchTerm] = useState('');
  const [pendingFilters, setPendingFilters] = useState({
    state: initialState,
    category: '',
    status: '',
    district: initialDistrict,
  });
  const [appliedFilters, setAppliedFilters] = useState({
    state: initialState,
    category: '',
    status: '',
    district: initialDistrict,
  });
  const [isDirty, setIsDirty] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const filterConfig = [
    {
      key: 'state',
      label: 'State',
      placeholder: 'All States (28 States)',
      options: [
        { label: 'All States', value: '' },
        ...uniqueStates.map((st) => ({ label: st, value: st })),
      ],
    },
    {
      key: 'category',
      label: 'Category',
      placeholder: 'All Categories (8 Sectors)',
      options: [
        { label: 'All Categories', value: '' },
        ...projectCategoriesList.map((c) => ({ label: c, value: c })),
      ],
    },
    {
      key: 'status',
      label: 'Status',
      placeholder: 'All Statuses',
      options: [
        { label: 'All Statuses', value: '' },
        ...projectStatusesList.map((s) => ({ label: s, value: s })),
      ],
    },
  ];

  const handleFilterChange = (key, val) => {
    setPendingFilters((prev) => {
      const next = { ...prev, [key]: val };
      setIsDirty(true);
      return next;
    });
  };

  const handleApplyFilters = () => {
    setAppliedFilters({ ...pendingFilters });
    setIsDirty(false);
  };

  const handleClearFilters = () => {
    const reset = { state: '', category: '', status: '', district: '' };
    setPendingFilters(reset);
    setAppliedFilters(reset);
    setIsDirty(false);
  };

  const handleRemoveChip = (key) => {
    setPendingFilters((prev) => ({ ...prev, [key]: '' }));
    setAppliedFilters((prev) => ({ ...prev, [key]: '' }));
  };

  const { currentRoleKey, currentRole } = useApp();

  const filteredProjects = useMemo(() => {
    const scopedBase = filterProjectsForRole(masterProjectsData, currentRoleKey);
    return scopedBase.filter((project) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        !term ||
        project.name.toLowerCase().includes(term) ||
        project.id.toLowerCase().includes(term) ||
        project.district.toLowerCase().includes(term) ||
        (project.mpName && project.mpName.toLowerCase().includes(term)) ||
        (project.vendor && project.vendor.toLowerCase().includes(term));

      const matchesState = !appliedFilters.state || project.state === appliedFilters.state;
      const matchesCategory = !appliedFilters.category || project.category === appliedFilters.category;
      const matchesStatus = !appliedFilters.status || project.status === appliedFilters.status;
      const matchesDistrict = !appliedFilters.district || project.district.toLowerCase() === appliedFilters.district.toLowerCase();

      return matchesSearch && matchesState && matchesCategory && matchesStatus && matchesDistrict;
    });
  }, [searchTerm, appliedFilters, currentRoleKey]);

  return (
    <div className="page-container find-projects-layout">
      <PageHeader
        title="Find Projects"
        subtitle={`Live registry of ${masterProjectsData.length} verified parliamentary development works with GPS verification and AI risk telemetry.`}
        actions={
          <ExportButton
            data={filteredProjects}
            filename={`mplads-projects-registry-${appliedFilters.state || 'national'}`}
            activeFilters={appliedFilters}
          />
        }
      />

      <div className="projects-controls">
        <div className="projects-search-row">
          <SearchBar
            placeholder="Search 60+ projects by Name, ID, District, MP, or Vendor..."
            onSearch={setSearchTerm}
          />
        </div>
        <FilterPanel
          filters={filterConfig}
          pendingFilters={pendingFilters}
          activeFilters={appliedFilters}
          onChange={handleFilterChange}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
          onRemoveChip={handleRemoveChip}
          isDirty={isDirty}
        />
      </div>

      {/* Summary Banner */}
      <div className="projects-meta-bar">
        <span>
          Showing <strong>{filteredProjects.length}</strong> of {masterProjectsData.length} Projects
        </span>
        {appliedFilters.state && (
          <span className="state-badge-active">
            Filtered by State: <strong>{appliedFilters.state}</strong>
          </span>
        )}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={idx * 0.04 > 0.4 ? 0.4 : idx * 0.04}
              onClick={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Projects Matching Selected Criteria"
          description="Try selecting a different state, category or clearing search terms."
          onAction={handleClearFilters}
          actionLabel="Reset All Filters"
        />
      )}

      {/* Complete Project Intelligence Modal */}
      <ProjectDetailModal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </div>
  );
}
