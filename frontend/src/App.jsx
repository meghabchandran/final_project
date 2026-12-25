
import { Routes, Route, Navigate } from "react-router-dom";

// Authentication
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Authority
import AuthorityDashboard from "./pages/authority/AuthorityDashboard";

// Citizen
import CitizenDashboard from "./pages/citizen/CitizenDashboard";
import CitizenLayout from "./pages/citizen/CitizenLayout";
// Ambulance
import AmbulanceDashboard from "./pages/ambulance/AmbulanceDashboard";

// Hospital
import HospitalDashboard from "./pages/hospital/HospitalDashboard";

// Staff layout and pages
import StaffLayout from "./pages/staff/StaffLayout";
import StaffDashboard from "./pages/staff/StaffDashboard";
import StaffNotifications from "./pages/staff/StaffNotifications";
import ReceivedUpdates from "./pages/staff/ReceivedUpdates";
import DistributionHistory from "./pages/staff/DistributionHistory";

// Temporary staff pages
function StaffPlaceholder({ title, description }) {
  return (
    <div className="rounded-2xl border border-[#006DAA]/20 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-[#0353A4]">
        Staff Control Centre
      </p>

      <h1 className="mt-2 text-2xl font-bold text-[#003559]">
        {title}
      </h1>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {description}
      </p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      {/* ================= AUTHENTICATION ================= */}

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />


      {/* ================= AUTHORITY ================= */}

      <Route
        path="/authority"
        element={<AuthorityDashboard />}
      />


      {/* ================= CITIZEN ================= */}

     <Route path="/citizen" element={<CitizenLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<CitizenDashboard />} />
     </Route>


      {/* ================= AMBULANCE ================= */}

      <Route
        path="/ambulance"
        element={<AmbulanceDashboard />}
      />


      {/* ================= HOSPITAL ================= */}

      <Route
        path="/hospital"
        element={<HospitalDashboard />}
      />


      {/* ================= TRAFFIC STAFF ================= */}

      <Route path="/staff" element={<StaffLayout />}>

        {/* Default staff route */}
        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        {/* Staff Dashboard */}
        <Route
          path="dashboard"
          element={<StaffDashboard />}
        />

        {/* Received Traffic Updates */}
        <Route
          path="updates"
          element={<ReceivedUpdates />}
        />

        {/* Distribution History */}
        <Route
          path="history"
          element={<DistributionHistory />}
        />

        {/* Notifications */}
        <Route
          path="notifications"
          element={<StaffNotifications />}
        />

        {/* Staff Profile */}
        <Route
          path="profile"
          element={
            <StaffPlaceholder
              title="Staff Profile"
              description="View your staff account information."
            />
          }
        />

      </Route>


      {/* ================= UNKNOWN ROUTES ================= */}

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

export default App;
