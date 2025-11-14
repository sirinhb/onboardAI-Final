import SummaryForm from "./Components/SummaryForm";
import "./Summary.css";

function Summaries() {
  return (
    <div className="summaries-page">
      <div className="page-header">
        <h1>Summary Generator</h1>
        <p>Generate AI-powered summaries for your projects</p>
      </div>

      <div className="summary-container">
        <div className="summary-card">
          <SummaryForm />
        </div>
      </div>
    </div>
  );
}

export default Summaries;
