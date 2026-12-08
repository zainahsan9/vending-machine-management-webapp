import { useState } from "react";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Globe,
  Zap,
  Activity,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import bvlogo from "../../assets/bvlogo.png";

import "./Login.css";

import { urls } from "../urls";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(urls.LOGIN, {
        email: email,
        userpass: password,
      });
      const data = response.data;
      console.log("Logged in user:", data);

      if (response.status === 200) {
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);
        localStorage.setItem("user", JSON.stringify(data.user));

        //        console.log("ACCESS SAVED:", !!localStorage.getItem("access"));
        // console.log("REFRESH SAVED:", !!localStorage.getItem("refresh"));

        // console.log(
        //   "Access token length:",
        //   localStorage.getItem("access")?.length
        // );

        // console.log(
        //   "Refresh token length:",
        //   localStorage.getItem("refresh")?.length
        // );

        navigate("/main/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
    }
  };

  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };

  return (
    <div className="login-page">
      {/* LEFT SIDE */}
      <section className="login-visual">
        <div className="visual-glow glow-one"></div>
        <div className="visual-glow glow-two"></div>

        <div className="visual-content">
          <div className="brand">
            <div className="logo-icon">
              <img src={bvlogo} alt="Vendora logo" />
            </div>

            <span>BVMachine</span>
          </div>

          <div className="visual-heading">
            <span className="eyebrow">
              <span className="live-dot"></span>
              SMART VENDING MANAGEMENT
            </span>

            <h1>
              Manage smarter.
              <br />
              <span>Grow faster.</span>
            </h1>

            <p>
              Everything you need to manage your vending operations, monitor
              machines, and track performance — all in one place.
            </p>
          </div>

          {/* Animated dashboard illustration */}
          <div className="dashboard-art">
            <div className="art-circle circle-one"></div>
            <div className="art-circle circle-two"></div>

            <div className="floating-card floating-card-left">
              <div className="floating-icon">
                <Activity size={19} />
              </div>
              <div>
                <span>Machine status</span>
                <strong>All systems active</strong>
              </div>
              <span className="status-dot"></span>
            </div>

            <div className="dashboard-window">
              <div className="window-header">
                <div className="window-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <span>Dashboard Overview</span>
              </div>

              <div className="window-body">
                <div className="window-welcome">
                  <div>
                    <small>OVERVIEW</small>
                    <h3>Welcome back!</h3>
                  </div>
                  <div className="logo-icon">
                    <img src={bvlogo} alt="Vendora logo" />
                  </div>
                </div>

                <div className="stats-row">
                  <div className="stat-box">
                    <div className="stat-icon purple">
                      <Zap size={16} />
                    </div>
                    <small>Total Machines</small>
                    <strong>248</strong>
                    <span>+12.5% this month</span>
                  </div>

                  <div className="stat-box">
                    <div className="stat-icon green">
                      <Activity size={16} />
                    </div>
                    <small>Active Machines</small>
                    <strong>192</strong>
                    <span>Systems operational</span>
                  </div>
                </div>

                <div className="chart-box">
                  <div className="chart-heading">
                    <span>Machine Performance</span>
                    <BarChart3 size={17} />
                  </div>

                  <div className="chart-bars">
                    {[35, 55, 42, 75, 52, 90, 68, 100, 72, 85, 60, 95].map(
                      (height, index) => (
                        <div className="chart-bar" key={index}>
                          <span style={{ height: `${height}%` }}></span>
                        </div>
                      ),
                    )}
                  </div>

                  <div className="chart-labels">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                    <span>Jul</span>
                    <span>Sep</span>
                    <span>Dec</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-card floating-card-right">
              <div className="floating-icon shield">
                <ShieldCheck size={20} />
              </div>
              <div>
                <strong>Secure platform</strong>
                <span>Protected & monitored</span>
              </div>
            </div>
          </div>

          <div className="visual-footer">
            <span>© 2026 VENDORA</span>
            <span>SMARTER OPERATIONS START HERE</span>
          </div>
        </div>
      </section>

      {/* RIGHT SIDE */}
      <section className="login-form-section">
        <div className="mobile-brand">
          <div className="brand-icon">
            <Zap size={21} fill="currentColor" />
          </div>
          <span>VENDORA</span>
        </div>

        <div className="login-container">
          <div className="login-top-text">
            <span className="welcome-label">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your details to access your dashboard.</p>
          </div>

          <button
            type="button"
            className="google-button"
            onClick={handleGoogleLogin}
          >
            <Globe size={19} />
            Continue with Google
          </button>

          <div className="separator">
            <span></span>
            <p>OR CONTINUE WITH EMAIL</p>
            <span></span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email address</label>

              <div className="input-wrapper">
                <Mail size={19} />
                <input
                  type="email"
                  placeholder="name@company.com"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="password-label">
                <label>Password</label>
                <a href="/forgot-password">Forgot password?</a>
              </div>

              <div className="input-wrapper">
                <LockKeyhole size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setpassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <label className="remember-option">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <button type="submit" className="login-button">
              Sign in to dashboard
              <ArrowRight size={19} />
            </button>
          </form>

          <div className="signup-text">
            Don't have an account?
            <a href="/signup"> Create an account</a>
          </div>

          <div className="security-note">
            <ShieldCheck size={16} />
            Your data is protected with secure encryption
          </div>
        </div>

        <div className="form-footer">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Help & Support</span>
        </div>
      </section>
    </div>
  );
}

export default Login;
