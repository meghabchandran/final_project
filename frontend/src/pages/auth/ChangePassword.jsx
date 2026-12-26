import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Loader2, AlertCircle } from "lucide-react";

import api, { initializeCSRF } from "../../api/axiosClient";

const fields = [
  { name: "current_password", label: "Current password", autoComplete: "current-password" },
  { name: "new_password", label: "New password (at least 8 characters)", autoComplete: "new-password" },
  { name: "confirm_password", label: "Confirm new password", autoComplete: "new-password" },
];

const dashboardRoutes = {
  traffic_admin: "/authority",
  traffic_staff: "/staff/dashboard",
  public: "/citizen",
  ambulance: "/ambulance",
  hospital: "/hospital",
};

function ChangePassword() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ current_password: "", new_password: "", confirm_password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.new_password !== form.confirm_password) {
      setError("New passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await initializeCSRF();
      await api.post("/api/accounts/change-password/", form);
    } catch (err) {
      const data = err.response?.data;
      setError(
        data && typeof data === "object"
          ? Object.values(data).flat().join(" ")
          : "Couldn't change the password. Please try again."
      );
      setLoading(false);
      return;
    }

    // Password changed: open the right dashboard, or sign in again
    try {
      const { data } = await api.get("/api/accounts/me/");
      const role = (data.user || data).role;
      navigate(dashboardRoutes[role] || "/login", { replace: true });
    } catch {
      navigate("/login", { replace: true });
    }
  };

  return (
    <main className="auth-form-side">
      <div className="auth-card">
        <div className="auth-form-heading">
          <span className="auth-overline">ACCOUNT SECURITY</span>
          <h2>Change your password<span>.</span></h2>
          <p>Enter your current password, then choose a new one.</p>
        </div>

        <form className="auth-form mt-6" onSubmit={handleSubmit}>
          {error && (
            <div className="login-error" role="alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {fields.map(({ name, label, autoComplete }) => (
            <div className="auth-field" key={name}>
              <label htmlFor={name}>{label}</label>
              <div className="auth-input-wrap">
                <Lock size={18} />
                <input
                  id={name}
                  type="password"
                  value={form[name]}
                  onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                  autoComplete={autoComplete}
                  minLength={name === "current_password" ? undefined : 8}
                  required
                  disabled={loading}
                />
              </div>
            </div>
          ))}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading && <Loader2 size={18} className="auth-spinner" />}
            {loading ? "Saving..." : "Change password"}
          </button>
          <button type="button" className="soft-button" onClick={() => navigate(-1)} disabled={loading}>
            Back
          </button>
        </form>
      </div>
    </main>
  );
}

export default ChangePassword;