import { useState, useEffect } from "react";
import ChatBotButton from "../../components/ChatBotButton";
import SummaryGeneratorButton from "../../components/SummaryGeneratorButton";
import ChatBot from "../../components/ChatBot";
import apiService from "../../services/api.js";
import "./Dashboard.css";

const Dashboard = () => {
  const [isChatBotOpen, setIsChatBotOpen] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [filters, setFilters] = useState({
    docType: '',
    uploadedBy: '',
    dateFrom: '',
    dateTo: '',
    sizeMin: '',
    sizeMax: ''
  });

  useEffect(() => {
    fetchDocuments();
    fetchUserInfo();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await apiService.getDocuments();
      setDocuments(response.documents || []);
    } catch (error) {
      console.error('Failed to fetch documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserInfo = async () => {
    try {
      const response = await apiService.getCurrentUser();
      setUserInfo(response);
    } catch (error) {
      console.error('Failed to fetch user info:', error);
    }
  };

  const handleViewDocument = (doc) => {
    const fileUrl = `http://localhost:8080/uploads/${doc.fileName}`;
    window.open(fileUrl, '_blank');
  };



  return (
    <div className="dashboard">

      <section className="top-cards">
        <div className="card">
          <span className="card-label">Total Documents:</span><br/>
          <span className="card-value">{documents.length}</span>
        </div>
        <div className="card">
          <span className="card-label">Project Leader:</span><br/>
          <span className="card-value">{userInfo?.projectLead || 'Loading...'}</span>
        </div>
        <div className="card">
          <span className="card-label">Assigned Role:</span><br/>
          <span className="card-value">{userInfo?.user?.role?.replace('_', ' ') || 'Loading...'}</span>
        </div>
      </section>

      <div className="button-row">
        <SummaryGeneratorButton />
        <ChatBotButton onClick={() => setIsChatBotOpen(true)} />
      </div>

      <section className="document-library">
        <div className="library-header">
          <h3>Document Library:</h3>
          <input 
            type="text" 
            placeholder="Search documents..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={() => setSearchTerm('')}>Clear</button>
          <button onClick={() => setShowFilterModal(true)}>Filter</button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Doc Name</th>
              <th>Uploaded by</th>
              <th>Doc Type</th>
              <th>Date</th>
              <th>Size</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7">Loading documents...</td></tr>
            ) : documents.filter(doc => {
              const searchLower = searchTerm.toLowerCase();
              const fileName = (doc.originalName || doc.fileName).toLowerCase();
              const uploaderName = (doc.uploadedBy?.name || '').toLowerCase();
              const docType = (doc.originalName?.split('.').pop() || '').toLowerCase();
              const docSize = parseInt(doc.fileSize) / 1024;
              const docDate = new Date(doc.createdAt);
              
              // Search filter
              const matchesSearch = fileName.includes(searchLower) || uploaderName.includes(searchLower);
              
              // Column filters
              const matchesType = !filters.docType || docType.includes(filters.docType.toLowerCase());
              const matchesUploader = !filters.uploadedBy || uploaderName.includes(filters.uploadedBy.toLowerCase());
              const matchesDateFrom = !filters.dateFrom || docDate >= new Date(filters.dateFrom);
              const matchesDateTo = !filters.dateTo || docDate <= new Date(filters.dateTo);
              const matchesSizeMin = !filters.sizeMin || docSize >= parseFloat(filters.sizeMin);
              const matchesSizeMax = !filters.sizeMax || docSize <= parseFloat(filters.sizeMax);
              
              return matchesSearch && matchesType && matchesUploader && matchesDateFrom && matchesDateTo && matchesSizeMin && matchesSizeMax;
            }).length === 0 ? (
              <tr><td colSpan="7">{searchTerm ? `No documents found matching "${searchTerm}"` : 'No documents available for your role...'}</td></tr>
            ) : (
              documents.filter(doc => {
                const searchLower = searchTerm.toLowerCase();
                const fileName = (doc.originalName || doc.fileName).toLowerCase();
                const uploaderName = (doc.uploadedBy?.name || '').toLowerCase();
                const docType = (doc.originalName?.split('.').pop() || '').toLowerCase();
                const docSize = parseInt(doc.fileSize) / 1024;
                const docDate = new Date(doc.createdAt);
                
                const matchesSearch = fileName.includes(searchLower) || uploaderName.includes(searchLower);
                const matchesType = !filters.docType || docType.includes(filters.docType.toLowerCase());
                const matchesUploader = !filters.uploadedBy || uploaderName.includes(filters.uploadedBy.toLowerCase());
                const matchesDateFrom = !filters.dateFrom || docDate >= new Date(filters.dateFrom);
                const matchesDateTo = !filters.dateTo || docDate <= new Date(filters.dateTo);
                const matchesSizeMin = !filters.sizeMin || docSize >= parseFloat(filters.sizeMin);
                const matchesSizeMax = !filters.sizeMax || docSize <= parseFloat(filters.sizeMax);
                
                return matchesSearch && matchesType && matchesUploader && matchesDateFrom && matchesDateTo && matchesSizeMin && matchesSizeMax;
              }).map(doc => (
                <tr key={doc.id}>
                  <td>{doc.originalName || doc.fileName}</td>
                  <td>{doc.uploadedBy?.name || 'Unknown'}</td>
                  <td>{doc.originalName?.split('.').pop()?.toUpperCase() || 'Unknown'}</td>
                  <td>{new Date(doc.createdAt).toLocaleDateString()}</td>
                  <td>{(parseInt(doc.fileSize) / 1024).toFixed(1)} KB</td>
                  <td>Available</td>
                  <td>
                    <button 
                      className="view-btn"
                      onClick={() => handleViewDocument(doc)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>


      {showFilterModal && (
        <div className="modal-overlay">
          <div className="filter-modal">
            <h3>Filter Documents</h3>
            <div className="filter-grid">
              <div className="filter-group">
                <label>Doc Type:</label>
                <input 
                  type="text" 
                  placeholder="e.g. pdf, docx"
                  value={filters.docType}
                  onChange={(e) => setFilters({...filters, docType: e.target.value})}
                />
              </div>
              <div className="filter-group">
                <label>Uploaded By:</label>
                <input 
                  type="text" 
                  placeholder="Uploader name"
                  value={filters.uploadedBy}
                  onChange={(e) => setFilters({...filters, uploadedBy: e.target.value})}
                />
              </div>
              <div className="filter-group">
                <label>Date From:</label>
                <input 
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
                />
              </div>
              <div className="filter-group">
                <label>Date To:</label>
                <input 
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => setFilters({...filters, dateTo: e.target.value})}
                />
              </div>
              <div className="filter-group">
                <label>Min Size (KB):</label>
                <input 
                  type="number"
                  placeholder="0"
                  value={filters.sizeMin}
                  onChange={(e) => setFilters({...filters, sizeMin: e.target.value})}
                />
              </div>
              <div className="filter-group">
                <label>Max Size (KB):</label>
                <input 
                  type="number"
                  placeholder="1000"
                  value={filters.sizeMax}
                  onChange={(e) => setFilters({...filters, sizeMax: e.target.value})}
                />
              </div>
            </div>
            <div className="modal-actions">
              <button 
                onClick={() => {
                  setFilters({
                    docType: '',
                    uploadedBy: '',
                    dateFrom: '',
                    dateTo: '',
                    sizeMin: '',
                    sizeMax: ''
                  });
                }}
                className="clear-filters-btn"
              >
                Clear Filters
              </button>
              <button 
                onClick={() => setShowFilterModal(false)}
                className="apply-filters-btn"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      <ChatBot 
        isOpen={isChatBotOpen} 
        onClose={() => setIsChatBotOpen(false)} 
      />
    </div>
  );
};

export default Dashboard;