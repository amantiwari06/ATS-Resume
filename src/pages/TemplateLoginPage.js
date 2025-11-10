import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TemplateLoginPage.css";

function TemplateLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/templates");
  };

  return (
    <div className="login-page">
      <h1>ATS Friendly Resume</h1>
      <form onSubmit={handleLogin} className="login-form">
        <input type="email" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default TemplateLoginPage;
