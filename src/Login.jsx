// Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import "./Login.css";

const Login = ({ setUserType }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "user123" && password === "user123") {
      setUserType("user");
      navigate("/"); // user home
    } else if (username === "admin" && password === "admin123") {
      setUserType("admin");
      navigate("/admin/dashboard"); // admin dashboard
    } else {
      setErrorMsg("❌ Invalid username or password");
    }
  };

  return (
    <div className="updated-login-wrapper">
      <form className="updated-login-card" onSubmit={handleLogin}>
        <h2 className="login-title">Welcome Back</h2>
        {errorMsg && <p className="login-error">{errorMsg}</p>}

        <div className="input-group">
          <span className="input-icon"><FaUser /></span>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <span className="input-icon"><FaLock /></span>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
