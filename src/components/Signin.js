import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Custom Styles
  const pageStyle = {
    backgroundColor: "#000000",
    minHeight: "100vh",
    color: "#f8f9fa"
  };

  const cardStyle = {
    backgroundColor: "#1a1a1a",
    border: "1px solid #d4af37",
    color: "#f8f9fa",
    borderRadius: "12px"
  };

  const goldButtonStyle = {
    backgroundColor: "#d4af37",
    borderColor: "#b8860b",
    color: "#000",
    fontWeight: "bold"
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading("Please wait as we log you in");
    setError("");

    try {
      const data = new FormData();
      data.append("email", email);
      data.append("passwd", password);

      const response = await axios.post(
        "https://joykuria.alwaysdata.net/api/signin",
        data
      );

      setLoading("");
      if (response.data.user) {
        navigate("/");
      } else {
        setError("Login Failed");
      }
    } catch (error) {
      setLoading("");
      setError("There was a server Error");
    }
  };

  return (
    <div style={pageStyle} className="row justify-content-center align-items-center m-0">
      {/* Injecting light placeholder styles */}
      <style>
        {`
          .light-placeholder::placeholder {
            color: #ced4da !important;
            opacity: 0.8;
          }
          .light-placeholder:focus {
            background-color: #2a2a2a !important;
            color: white !important;
            border-color: #d4af37 !important;
            box-shadow: 0 0 0 0.25rem rgba(212, 175, 55, 0.25) !important;
          }
        `}
      </style>

      <div className="col-md-4 card shadow-lg p-4" style={cardStyle}>
        <h2 className="text-center mb-4" style={{ color: "#d4af37" }}>Sign In</h2>
        
        <form onSubmit={submit}>
          {loading && <div className="alert alert-info py-2 small">{loading}</div>}
          {error && <div className="alert alert-danger py-2 small">{error}</div>}
          
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control bg-dark text-light border-secondary light-placeholder"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control bg-dark text-light border-secondary light-placeholder"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn w-100 mt-2 py-2" style={goldButtonStyle}>
            Sign In
          </button>
        </form>

        <div className="mt-4 text-center">
          <span className="text-secondary small">Don't have an account?</span>{" "}
          <Link to="/signup" style={{ color: "#d4af37", textDecoration: "none", fontWeight: "500" }}>
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signin;