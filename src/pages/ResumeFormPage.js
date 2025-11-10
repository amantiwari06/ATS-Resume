import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ResumeFormPage.css";

function ResumeFormPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "", email:"", phone:"", address:"", summary:"", education:"", experience:"", skills:""
  });

  const handleChange = (e) => {
    setFormData({...formData,[e.target.name]:e.target.value});
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/thank-you");
  }

  return (
    <div className="resume-form-page">
      <h1>ATS Friendly Resume</h1>
      <form onSubmit={handleSubmit} className="resume-form">
        <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
        <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
        <textarea name="summary" placeholder="Professional Summary" value={formData.summary} onChange={handleChange} required />
        <textarea name="education" placeholder="Education Details" value={formData.education} onChange={handleChange} required />
        <textarea name="experience" placeholder="Work Experience" value={formData.experience} onChange={handleChange} required />
        <input name="skills" placeholder="Skills (comma separated)" value={formData.skills} onChange={handleChange} required />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ResumeFormPage;
