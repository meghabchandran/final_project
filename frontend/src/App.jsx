import { Routes, Route, Navigate } from "react-router-dom";

// Authentication
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ChangePassword from "./pages/auth/ChangePassword";

// Authority
import AuthorityLayout from "./pages/authority/AuthorityLayout";
import AuthorityHome from "./pages/authority/AuthorityHome";
import TrafficMapPage from "./pages/authority/TrafficMapPage";
import CCTVPage from "./pages/authority/CCTVPage";
import TrafficAnalyticsPage from "./pages/authority/TrafficAnalyticsPage";
import TrafficPredictionPage from "./pages/authority/TrafficPredictionPage";
import RoadIncidentsPage from "./pages/authority/RoadIncidentsPage";
import EmergencyTrackingPage from "./pages/authority/EmergencyTrackingPage";
import RouteRecommendationsPage from "./pages/authority/RouteRecommendationsPage";
import BroadcastAlerts from "./pages/authority/BroadcastAlerts";
import AuthoritySettings from "./pages/authority/AuthoritySettings";

// Citizen
import CitizenDashboard from "./pages/citizen/CitizenDashboard";
import CitizenLayout from "./pages/citizen/CitizenLayout";

// Ambulance
import AmbulanceDashboard from "./pages/ambulance/AmbulanceDashboard";

// Hospital
import HospitalDashboard from "./pages/hospital/HospitalDashboard";

// Staff
import StaffLayout from "./pages/staff/StaffLayout";
import StaffDashboard from "./pages/staff/StaffDashboard";
import StaffNotifications from "./pages/staff/StaffNotifications";
import ReceivedUpdates from "./pages/staff/ReceivedUpdates";
import DistributionHistory from "./pages/staff/DistributionHistory";
import StaffProfile from "./pages/staff/StaffProfile";

function App() {
  return (
    <Routes>
      {/* Authentication */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/change-password" element={<ChangePassword />} />

      {/* Authority */}
      <Route path="/authority" element={<AuthorityLayout />}>
        <Route index element={<AuthorityHome />} />
        <Route path="traffic-map" element={<TrafficMapPage />} />
        <Route path="cctv" element={<CCTVPage />} />
        <Route path="analytics" element={<TrafficAnalyticsPage />} />
        <Route path="prediction" element={<TrafficPredictionPage />} />
        <Route path="incidents" element={<RoadIncidentsPage />} />
        <Route path="emergency-tracking" element={<EmergencyTrackingPage />} />
        <Route path="routes" element={<RouteRecommendationsPage />} />
        <Route path="alerts" element={<BroadcastAlerts />} />
        <Route path="settings" element={<AuthoritySettings />} />
      </Route>

      {/* Citizen */}
      <Route path="/citizen" element={<CitizenLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<CitizenDashboard />} />
      </Route>

      {/* Ambulance and hospital */}
      <Route path="/ambulance" element={<AmbulanceDashboard />} />
      <Route path="/hospital" element={<HospitalDashboard />} />

      {/* Traffic staff */}
      <Route path="/staff" element={<StaffLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StaffDashboard />} />
        <Route path="updates" element={<ReceivedUpdates />} />
        <Route path="history" element={<DistributionHistory />} />
        <Route path="notifications" element={<StaffNotifications />} />
        <Route path="profile" element={<StaffProfile />} />
      </Route>

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;