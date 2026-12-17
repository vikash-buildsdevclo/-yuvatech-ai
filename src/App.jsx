import { Routes, Route } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import IntelligenceHome from './pages/IntelligenceHome/IntelligenceHome';
import FindProjects from './pages/FindProjects/FindProjects';
import States from './pages/States/States';
import MPIntelligence from './pages/MPIntelligence/MPIntelligence';
import MPProfile from './pages/MPProfile/MPProfile';
import Compare from './pages/Compare/Compare';
import AIRiskLab from './pages/AIRiskLab/AIRiskLab';
import FraudIntelligence from './pages/FraudIntelligence/FraudIntelligence';
import ProjectFuturecast from './pages/ProjectFuturecast/ProjectFuturecast';
import Compliance from './pages/Compliance/Compliance';
import ComplianceCenter from './pages/ComplianceCenter/ComplianceCenter';
import AICopilot from './pages/AICopilot/AICopilot';
import ReportCenter from './pages/ReportCenter/ReportCenter';
import DataHub from './pages/DataHub/DataHub';
import GeoIntelligence from './pages/GeoIntelligence/GeoIntelligence';
import EarlyWarningCenter from './pages/EarlyWarningCenter/EarlyWarningCenter';
import NotificationCenter from './pages/NotificationCenter/NotificationCenter';
import CaseManagement from './pages/CaseManagement/CaseManagement';
import AuditTrail from './pages/AuditTrail/AuditTrail';
import ComplaintCenter from './pages/ComplaintCenter/ComplaintCenter';
import AssetVerification from './pages/AssetVerification/AssetVerification';
import VendorIntelligence from './pages/VendorIntelligence/VendorIntelligence';
import FundIntelligence from './pages/FundIntelligence/FundIntelligence';
import FraudNetworkGraph from './pages/FraudNetworkGraph/FraudNetworkGraph';
import PublicTransparency from './pages/PublicTransparency/PublicTransparency';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

function App() {
  return (
    <Routes>
      {/* Public Citizen Transparency Portal (Accessible to all citizens without login requirement) */}
      <Route path="/public-transparency" element={<PublicTransparency />} />
      <Route path="/public" element={<PublicTransparency />} />

      <Route element={<AppLayout />}>
        <Route path="/" element={<IntelligenceHome />} />
        <Route path="/projects" element={<ProtectedRoute><FindProjects /></ProtectedRoute>} />
        <Route path="/states" element={<ProtectedRoute><States /></ProtectedRoute>} />
        <Route path="/compliance" element={<ProtectedRoute><Compliance /></ProtectedRoute>} />
        <Route path="/compliance-center" element={<ProtectedRoute><ComplianceCenter /></ProtectedRoute>} />
        <Route path="/asset-verification" element={<ProtectedRoute><AssetVerification /></ProtectedRoute>} />
        <Route path="/vendor-intelligence" element={<ProtectedRoute><VendorIntelligence /></ProtectedRoute>} />
        <Route path="/vendors" element={<ProtectedRoute><VendorIntelligence /></ProtectedRoute>} />
        <Route path="/fund-intelligence" element={<ProtectedRoute><FundIntelligence /></ProtectedRoute>} />
        <Route path="/funds" element={<ProtectedRoute><FundIntelligence /></ProtectedRoute>} />
        <Route path="/fraud-network" element={<ProtectedRoute><FraudNetworkGraph /></ProtectedRoute>} />
        <Route path="/network" element={<ProtectedRoute><FraudNetworkGraph /></ProtectedRoute>} />
        <Route path="/mp-intelligence" element={<ProtectedRoute><MPIntelligence /></ProtectedRoute>} />
        <Route path="/mp/:id" element={<ProtectedRoute><MPProfile /></ProtectedRoute>} />
        <Route path="/complaints" element={<ProtectedRoute><ComplaintCenter /></ProtectedRoute>} />
        <Route path="/compare" element={<ProtectedRoute><Compare /></ProtectedRoute>} />
        <Route path="/risk-lab" element={<ProtectedRoute><AIRiskLab /></ProtectedRoute>} />
        <Route path="/fraud-radar" element={<ProtectedRoute><FraudIntelligence /></ProtectedRoute>} />
        <Route path="/futurecast" element={<ProtectedRoute><ProjectFuturecast /></ProtectedRoute>} />
        <Route path="/alerts" element={<ProtectedRoute><FraudIntelligence /></ProtectedRoute>} />
        <Route path="/early-warning" element={<ProtectedRoute><EarlyWarningCenter /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><NotificationCenter /></ProtectedRoute>} />
        <Route path="/case-management" element={<ProtectedRoute><CaseManagement /></ProtectedRoute>} />
        <Route path="/cases" element={<ProtectedRoute><CaseManagement /></ProtectedRoute>} />
        <Route path="/audit-trail" element={<ProtectedRoute><AuditTrail /></ProtectedRoute>} />
        <Route path="/audit" element={<ProtectedRoute><AuditTrail /></ProtectedRoute>} />
        <Route path="/copilot" element={<ProtectedRoute><AICopilot /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><ReportCenter /></ProtectedRoute>} />
        <Route path="/data-hub" element={<ProtectedRoute><DataHub /></ProtectedRoute>} />
        <Route path="/geo-map" element={<ProtectedRoute><GeoIntelligence /></ProtectedRoute>} />
      </Route>
    </Routes>
  );
}

export default App;
