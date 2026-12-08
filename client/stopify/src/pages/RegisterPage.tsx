import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import logo from "../assets/logo.png";
import "../styles/RegisterPage.styles.css";

function RegisterPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    navigate("/");
  };

  return (
    <div className="register-page">
      <header className="register-header">
        <img src={logo} className="register-logo" alt="Stopify logo" />
      </header>

      <form className="register-card" onSubmit={handleSubmit}>
        <h2>Register Your Account</h2>

        <div className="register-field">
          <label htmlFor="email">Email</label>
          <div className="register-input-group">
            <input
              type="email"
              id="email"
              placeholder="Email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="register-field">
          <label htmlFor="password">Password</label>
          <div className="register-input-group">
            <input
              type="password"
              id="password"
              placeholder="Password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="register-field">
          <label htmlFor="confirm-password">Confirm Password</label>
          <div className="register-input-group">
            <input
              type="password"
              id="confirm-password"
              placeholder="Confirm Password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
        </div>

        {error && (
          <p className="register-error" role="alert">
            {error}
          </p>
        )}

        <div className="register-actions">
          <button type="submit" className="register-btn">
            Register
          </button>
        </div>

        <p className="register-footer">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
