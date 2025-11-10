import React from "react";
import { Link } from "react-router-dom";
import "./ThankYouPage.css";

function ThankYouPage() {
  return (
    <div className="thankyou-page">
      <h1>Thank You!</h1>
      <p>Your resume information has been submitted successfully.</p>
      <Link to="/"><button>Back to Home</button></Link>
    </div>
  );
}

export default ThankYouPage;
