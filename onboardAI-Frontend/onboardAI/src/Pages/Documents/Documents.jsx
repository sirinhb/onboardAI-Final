import { useState, useEffect, useRef } from 'react';
import './Documents.css';
import apiService from '../../services/api.js';

function Documents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [documents, setDocuments] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [editingDoc, setEditingDoc] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);
  
  const availableRoles = ['PROJECT_LEAD', 'MANAGER', 'PRODUCT_OWNER', 'NEW_HIRE'];

  const handleChooseFiles = () => {
    fileInputRef.current?.click();
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const response = await apiService.getDocuments();
      setDocuments(response.documents || []);
    } catch (error) {
      setError('Failed to fetch documents');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (event) => {
    const files = event.target.files;
    if (files.length > 0) {
      setSelectedFile(files[0]);
      setShowUploadModal(true);
    }
  };
  
  const handleRoleToggle = (role) => {
    setSelectedRoles(prev => 
      prev.includes(role) 
        ? prev.filter(r => r !== role)
        : [...prev, role]
    );
  };
  
  const handleUploadConfirm = async () => {
    if (!selectedFile || selectedRoles.length === 0) return;
    
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('roles', selectedRoles.join(','));
      
      await apiService.uploadDocument(formData);
      await fetchDocuments();
      setSelectedFile(null);
      setSelectedRoles([]);
      setShowUploadModal(false);
    } catch (error) {
      setError('Failed to upload document');
    } finally {
      setLoading(false);    
    }
  };
  
  const handleEditRoles = (doc) => {
    setEditingDoc(doc);
    setSelectedRoles(doc.roles);
    setShowUploadModal(true);
  };
  
  const handleEditConfirm = async () => {
    if (editingDoc && selectedRoles.length > 0) {
      try {
        setLoading(true);
        await apiService.updateDocumentRoles(editingDoc.id, selectedRoles);
        setDocuments(documents.map(doc => 
          doc.id === editingDoc.id 
            ? { ...doc, roles: selectedRoles }
            : doc
        ));
        setEditingDoc(null);
        setSelectedRoles([]);
        setShowUploadModal(false);
      } catch (error) {
        setError('Failed to update document roles');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleDeleteDocument = async (docId) => {
    setLoading(true);
    try {
      await apiService.deleteDocument(docId);
      await fetchDocuments(); // Refresh the list
    } catch (error) {
      setError('Failed to delete document');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDocument = (doc) => {
    const fileUrl = `http://localhost:8080/uploads/${doc.fileName}`;
    window.open(fileUrl, '_blank');
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files.length > 0) {
      setSelectedFile(files[0]);
      setShowUploadModal(true);
    }
  };

  // Filter documents based on search term
  const filteredDocuments = documents.filter(doc => {
    const searchLower = searchTerm.toLowerCase();
    const fileName = (doc.originalName || doc.fileName).toLowerCase();
    return fileName.includes(searchLower);
  });

  return (
    <div className="documents-page">
      <div className="page-header">
        <h1>Document Management</h1>
        <p>Upload and manage your documents</p>
      </div>

      <div className="upload-card">
        <div 
          className="drop-zone"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <div className="upload-icon">📄</div>
          <h3>Upload Documents</h3>
          <p>Drag and drop files here or click to browse</p>
          <button className="upload-btn" onClick={handleChooseFiles}>Choose Files</button>
          <input 
            ref={fileInputRef}
            type="file" 
            onChange={handleFileUpload}
            className="file-input"
            style={{ display: 'none' }}
          />
        </div>
      </div>

      <div className="documents-card">
        <div className="card-header">
          <h2>Available Documents</h2>
          <div className="search-container">
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search documents..."
              className="search-input"
            />
          </div>
        </div>
        
        <div className="table-container">
          <table className="documents-table">
            <thead>
              <tr>
                <th>File Name</th>
                <th>Uploaded By</th>
                <th>Roles</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocuments.length === 0 && searchTerm ? (
                <tr><td colSpan="5">No documents found matching "{searchTerm}"</td></tr>
              ) : filteredDocuments.length === 0 ? (
                <tr><td colSpan="5">No documents yet...</td></tr>
              ) : (
                filteredDocuments.map(doc => (
                  <tr key={doc.id}>
                  <td>
                    <div className="file-info">
                      <span className="file-icon">📄</span>
                      {doc.originalName || doc.fileName}
                    </div>
                  </td>
                  <td>{doc.uploadedBy?.name || 'Unknown'}</td>
                  <td>
                    <div className="roles-container">
                      {doc.roles.map(role => (
                        <span key={role} className="role-badge">{role}</span>
                      ))}
                    </div>
                  </td>
                  <td>{new Date(doc.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button 
                      className="action-btn view-btn"
                      onClick={() => handleViewDocument(doc)}
                    >
                      View
                    </button>
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleEditRoles(doc)}
                    >
                      Edit Roles
                    </button>
                    <button 
                      className="action-btn delete-btn" 
                      onClick={() => handleDeleteDocument(doc.id)}
                    >
                      ×
                    </button>
                  </td>
                </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {showUploadModal && (
        <div className="modal-overlay">
          <div className="upload-modal">
            <h3>{editingDoc ? 'Edit Document Roles' : 'Assign Document Roles'}</h3>
            <p>File: <strong>{selectedFile?.name || editingDoc?.name}</strong></p>
            <p>Select which roles can access this document:</p>
            
            <div className="role-checkboxes">
              {availableRoles.map(role => (
                <label key={role} className="role-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedRoles.includes(role)}
                    onChange={() => handleRoleToggle(role)}
                  />
                  <span>{role}</span>
                </label>
              ))}
            </div>
            
            <div className="modal-actions">
              <button 
                onClick={editingDoc ? handleEditConfirm : handleUploadConfirm}
                className="confirm-btn"
                disabled={selectedRoles.length === 0}
              >
                {editingDoc ? 'Update Roles' : 'Upload Document'}
              </button>
              <button 
                onClick={() => {
                  setShowUploadModal(false);
                  setSelectedFile(null);
                  setSelectedRoles([]);
                  setEditingDoc(null);
                }}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Documents;
