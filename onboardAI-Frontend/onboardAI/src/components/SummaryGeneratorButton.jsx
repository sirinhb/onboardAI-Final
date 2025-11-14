import React from "react";
import { useNavigate } from "react-router-dom";

const SummaryGeneratorButton = () => {
  const navigate = useNavigate();
  
  return (
    <button className="btn" onClick={() => navigate('/summaries')}>
      Summary Generator
    </button>
  );
};

export default SummaryGeneratorButton;
