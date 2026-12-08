import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import logo from "../assets/logo.png";
import "../styles/LoginPage.styles.css";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div className="login-page">
      <header className="login-header">
        <img src={logo} className="login-logo" alt="Stopify logo" />
      </header>

      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Welcome back to Stopify</h2>

        <div className="login-field">
          <label htmlFor="email">Email</label>
          <div className="login-input-group">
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

        <div className="login-field">
          <label htmlFor="password">Password</label>
          <div className="login-input-group">
            <input
              type="password"
              id="password"
              placeholder="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="login-actions">
          <button type="submit" className="login-btn">
            Login
          </button>
        </div>

        <p className="login-register">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
