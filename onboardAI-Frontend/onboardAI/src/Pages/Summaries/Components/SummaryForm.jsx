import React, { useState, useEffect } from "react";
import "../Summary.css";
import apiService from "../../../services/api.js";
import ChatBot from "../../../components/ChatBot.jsx";
import ChatBotButton from "../../../components/ChatBotButton.jsx";

export default function SummaryForm() {
  const [documents, setDocuments] = useState([]);
  const [selectedDocumentId, setSelectedDocumentId] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await apiService.getDocuments();
      setDocuments(response.documents || []);
    } catch (error) {
      setError("Failed to fetch documents");
    }
  };

  const handleGenerateSummary = async (e) => {
    e.preventDefault();
    if (!selectedDocumentId) return;

    setLoading(true);
    setError("");
    
    try {
      const response = await apiService.generateSummary({ 
        documentId: selectedDocumentId 
      });
      setSummary(response.summary);
    } catch (error) {
      setError(error.message || "Failed to generate summary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="summary-form">
      <form onSubmit={handleGenerateSummary}>
        <div className="form-group">
          <label>Select Document:</label>
          <select
            value={selectedDocumentId}
            onChange={(e) => setSelectedDocumentId(e.target.value)}
            required
          >
            <option value="">Choose a document...</option>
            {documents.map(doc => (
              <option key={doc.id} value={doc.id}>
                {doc.originalName || doc.fileName}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={loading || !selectedDocumentId}>
          {loading ? "Generating Summary..." : "Generate Summary"}
        </button>
      </form>

      <div style={{position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000}}>
        <ChatBotButton onClick={() => setIsChatOpen(true)} />
      </div>

      {error && <div className="error-message" style={{color: 'red', margin: '10px 0'}}>{error}</div>}
      
      {summary && (
        <div className="summary-result" style={{marginTop: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px'}}>
          <h3>Generated Summary:</h3>
          <div style={{whiteSpace: 'pre-wrap'}}>{summary}</div>
        </div>
      )}
      
      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
