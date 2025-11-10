import React from "react";
import { useNavigate } from "react-router-dom";
import "./TemplatesPage.css";

function TemplatesPage() {
  const navigate = useNavigate();
  const templates = [1,2,3,4,5];

  return (
    <div className="templates-page">
      <h1>ATS Friendly Resume</h1>
      <div className="template-grid">
        {templates.map((t)=>(
          <div key={t} className="template-card" onClick={()=>navigate("/resume-form")}>
            <img src="https://via.placeholder.com/200x250" alt={`Template ${t}`} />
            <h4>Template {t}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TemplatesPage;
