
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  Loader2,
  AlertCircle,
  CheckCircle,
  Eye,
  EyeOff,
  Activity,
  Radio,
  Zap,
} from "lucide-react";

import api, { initializeCSRF } from "../../api/axiosClient";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    password_confirm: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const passwordsMismatch =
    formData.password_confirm.length > 0 &&
    formData.password !== formData.password_confirm;

  const phoneError =
    formData.phone.length > 0 && formData.phone.length !== 10;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);

      setFormData((previous) => ({
        ...previous,
        phone: digitsOnly,
      }));
    } else {
      setFormData((previous) => ({
        ...previous,
        [name]: value,
      }));
    }

    setError("");
  };

  // Convert Django REST Framework validation responses into readable messages.
  const getErrorMessage = (data) => {
    if (!data) {
      return "Registration failed. Please check your details.";
    }

    if (typeof data === "string") {
      return data;
    }

    if (data.detail) {
      return data.detail;
    }

    if (data.message) {
      return data.message;
    }

    const messages = Object.entries(data).flatMap(([field, value]) => {
      const values = Array.isArray(value) ? value : [value];

      return values.map((message) => {
        const fieldName =
          field === "non_field_errors"
            ? ""
            : `${field.replaceAll("_", " ")}: `;

        return `${fieldName}${typeof message === "string" ? message : JSON.stringify(message)}`;
      });
    });

    return (
      messages.join(" ") ||
      "Registration failed. Please check your details."
    );
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.username.trim()) {
      setError("Please enter a username.");
      return;
    }

    if (formData.phone.length !== 10) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.password_confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      // Obtain the CSRF cookie before sending the registration request.
      await initializeCSRF();

      // Send only fields supported by the citizen registration API.
      // The backend assigns the public role automatically.
      const registrationData = {
        username: formData.username.trim(),
        password: formData.password,
        password_confirm: formData.password_confirm,
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        email: formData.email.trim(),
        phone: formData.phone,
      };

      await api.post("/api/accounts/register/", registrationData);

      // Registration does not automatically log the user in.
      setSuccess(true);
    } catch (err) {
      console.error("Registration error:", err);

      if (!err.response) {
        setError(
          "Cannot connect to the backend. Please make sure the Django server is running."
        );
      } else {
        setError(getErrorMessage(err.response.data));
      }
    } finally {
      setLoading(false);
    }
  };

  const renderPasswordToggle = (visible, toggle) => (
    <button
      className="auth-password-toggle"
      type="button"
      onClick={toggle}
      aria-label={visible ? "Hide password" : "Show password"}
      disabled={loading}
    >
      {visible ? <EyeOff size={19} /> : <Eye size={19} />}
    </button>
  );

  return (
    <main className="auth-page auth-register-page">
      <section className="auth-visual">
        <div className="auth-visual-grid" />

        <header className="auth-brand">
          <div className="auth-brand-icon">
            <ShieldCheck size={27} strokeWidth={2.2} />
          </div>
          <div>
            <span className="auth-brand-name">IntelliTraffic</span>
            <span className="auth-brand-tag">
              AI MOBILITY INTELLIGENCE
            </span>
          </div>
        </header>

        <div className="auth-hero">
          <div className="auth-live-pill">
            <span className="auth-live-dot" />
            JOIN THE SMART MOBILITY NETWORK
          </div>

          <h1>
            Be part of
            <br />
            <span>smarter mobility.</span>
          </h1>

          <p>
            Create your citizen account and connect with an
            intelligent traffic and emergency response network
            designed for safer journeys.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature">
              <div className="auth-feature-icon">
                <Activity size={19} />
              </div>
              <div>
                <strong>Stay traffic-aware</strong>
                <span>
                  Access road conditions and traffic updates.
                </span>
              </div>
            </div>

            <div className="auth-feature">
              <div className="auth-feature-icon">
                <Radio size={19} />
              </div>
              <div>
                <strong>Report road incidents</strong>
                <span>
                  Help authorities respond to emergencies.
                </span>
              </div>
            </div>

            <div className="auth-feature">
              <div className="auth-feature-icon">
                <Zap size={19} />
              </div>
              <div>
                <strong>Travel smarter</strong>
                <span>
                  Make informed decisions about your journeys.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-visual-footer">
          <span>AI-POWERED EMERGENCY MOBILITY</span>
          <span className="auth-footer-line" />
          <span>BUILT FOR SAFER CITIES</span>
        </div>

        <div className="auth-orbit auth-orbit-one" />
        <div className="auth-orbit auth-orbit-two" />
      </section>

      <section className="auth-form-side auth-register-side">
        <div className="auth-mobile-brand">
          <div className="auth-brand-icon">
            <ShieldCheck size={25} />
          </div>
          <span>IntelliTraffic AI</span>
        </div>

        <div className="auth-card auth-register-card">
          {success ? (
            <div className="registration-success auth-success">
              <div className="auth-success-icon">
                <CheckCircle size={34} />
              </div>

              <span className="auth-overline">
                REGISTRATION COMPLETE
              </span>

              <h2>You're all set!</h2>

              <p className="auth-success-description">
                Your citizen account has been registered successfully.
                You can now sign in using your username and password.
              </p>

              <button
                className="auth-submit"
                type="button"
                onClick={() => navigate("/login", { replace: true })}
              >
                Continue to Login
                <ArrowRight size={19} />
              </button>
            </div>
          ) : (
            <>
              <div className="auth-form-heading">
                <span className="auth-overline">
                  CITIZEN REGISTRATION
                </span>

                <h2>
                  Create your account<span>.</span>
                </h2>

                <p>
                  Fill in your details to join IntelliTraffic AI.
                </p>
              </div>

              {error && (
                <div className="login-error" role="alert">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              <form
                className="auth-form auth-register-form"
                onSubmit={handleRegister}
              >
                <div className="auth-register-grid">
                  <div className="auth-field">
                    <label htmlFor="register-first-name">
                      First name
                    </label>
                    <div className="auth-input-wrap">
                      <User size={18} />
                      <input
                        id="register-first-name"
                        type="text"
                        name="first_name"
                        placeholder="First name"
                        value={formData.first_name}
                        onChange={handleChange}
                        autoComplete="given-name"
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="register-last-name">
                      Last name
                    </label>
                    <div className="auth-input-wrap">
                      <User size={18} />
                      <input
                        id="register-last-name"
                        type="text"
                        name="last_name"
                        placeholder="Last name"
                        value={formData.last_name}
                        onChange={handleChange}
                        autoComplete="family-name"
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="register-username">
                    Username
                  </label>
                  <div className="auth-input-wrap">
                    <User size={18} />
                    <input
                      id="register-username"
                      type="text"
                      name="username"
                      placeholder="Choose a username"
                      value={formData.username}
                      onChange={handleChange}
                      autoComplete="username"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="register-email">
                    Email address
                  </label>
                  <div className="auth-input-wrap">
                    <Mail size={18} />
                    <input
                      id="register-email"
                      type="email"
                      name="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="register-phone">
                    Phone number
                  </label>
                  <div className="auth-input-wrap">
                    <Phone size={18} />
                    <input
                      id="register-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter 10-digit phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      inputMode="numeric"
                      maxLength={10}
                      autoComplete="tel-national"
                      required
                      disabled={loading}
                    />
                  </div>

                  {phoneError && (
                    <p className="field-error">
                      <AlertCircle size={14} />
                      Enter 10 digits. Currently: {formData.phone.length}.
                    </p>
                  )}

                  {formData.phone.length === 10 && (
                    <p className="field-success">
                      <CheckCircle size={14} />
                      Valid 10-digit phone number.
                    </p>
                  )}
                </div>

                <div className="auth-field">
                  <label htmlFor="register-password">
                    Password
                  </label>
                  <div className="auth-input-wrap">
                    <Lock size={18} />
                    <input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      minLength={8}
                      required
                      disabled={loading}
                    />
                    {renderPasswordToggle(
                      showPassword,
                      () =>
                        setShowPassword((previous) => !previous)
                    )}
                  </div>

                  <p className="auth-field-hint">
                    Use at least 8 characters.
                  </p>
                </div>

                <div className="auth-field">
                  <label htmlFor="register-confirm-password">
                    Confirm password
                  </label>
                  <div className="auth-input-wrap">
                    <Lock size={18} />
                    <input
                      id="register-confirm-password"
                      type={
                        showConfirmPassword ? "text" : "password"
                      }
                      name="password_confirm"
                      placeholder="Re-enter your password"
                      value={formData.password_confirm}
                      onChange={handleChange}
                      autoComplete="new-password"
                      minLength={8}
                      required
                      disabled={loading}
                    />
                    {renderPasswordToggle(
                      showConfirmPassword,
                      () =>
                        setShowConfirmPassword(
                          (previous) => !previous
                        )
                    )}
                  </div>

                  {passwordsMismatch && (
                    <p className="field-error">
                      <AlertCircle size={14} />
                      Passwords do not match.
                    </p>
                  )}

                  {!passwordsMismatch &&
                    formData.password_confirm.length > 0 &&
                    formData.password.length >= 8 && (
                      <p className="field-success">
                        <CheckCircle size={14} />
                        Passwords match.
                      </p>
                    )}
                </div>

                <button
                  className="auth-submit"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={19}
                        className="auth-spinner"
                      />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create Citizen Account
                      <ArrowRight size={19} />
                    </>
                  )}
                </button>
              </form>

              <div className="auth-register-link">
                <span>Already have an account?</span>
                <Link to="/login">
                  Sign in <ArrowRight size={15} />
                </Link>
              </div>
            </>
          )}

          <div className="auth-security">
            <ShieldCheck size={16} />
            <span>Secure access to IntelliTraffic AI</span>
          </div>
        </div>

        <p className="auth-copyright">
          © 2026 IntelliTraffic AI. Intelligent mobility for safer cities.
        </p>
      </section>
    </main>
  );
}

export default Register;
