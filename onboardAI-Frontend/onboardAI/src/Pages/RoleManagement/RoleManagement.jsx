import { useState, useEffect } from 'react';
import './RoleManagement.css';
import apiService from '../../services/api.js';

function RoleManagement() {

  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'PROJECT_LEAD' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const roles = ['PROJECT_LEAD', 'MANAGER', 'PRODUCT_OWNER', 'NEW_HIRE'];
  const roleDisplayNames = {
    'PROJECT_LEAD': 'Project Lead',
    'MANAGER': 'Manager', 
    'PRODUCT_OWNER': 'Product Owner',
    'NEW_HIRE': 'New Hire'
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await apiService.getUsers();
      setUsers(response.users || []);
    } catch (error) {
      setError('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async () => {
    if (!newUser.name || !newUser.email || !newUser.password) return;
    
    try {
      setLoading(true);
      const nameParts = newUser.name.trim().split(' ');
      const firstName = nameParts[0];
      const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : 'User';
      
      // Validate minimum lengths
      if (firstName.length < 2) {
        setError('First name must be at least 2 characters');
        return;
      }
      
      await apiService.createUser({
        email: newUser.email,
        password: newUser.password,
        firstName,
        lastName,
        role: newUser.role
      });
      
      await fetchUsers();
      setNewUser({ name: '', email: '', password: '', role: 'PROJECT_LEAD' });
      setShowAddUser(false);
      setError(''); // Clear error on success
    } catch (error) {
      setError(error.message || 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveUser = async (id) => {
    try {
      setLoading(true);
      await apiService.deleteUser(id);
      await fetchUsers();
    } catch (error) {
      setError('Failed to delete user');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      setLoading(true);
      await apiService.updateUserRole(id, newRole);
      setUsers(users.map(user => user.id === id ? { ...user, role: newRole } : user));
    } catch (error) {
      setError('Failed to update user role');
      // Revert the change by refetching users
      await fetchUsers();
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'All Roles' || roleDisplayNames[user.role] === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="role-management-page">
      <div className="page-header">
        <h1>Role Management</h1>
        <p>Manage users and their roles in your project</p>
        {error && <div style={{color: 'red', margin: '10px 0'}}>{error}</div>}
      </div>

      <div className="users-section">
          <div className="section-header">
            <div className="search-filter">
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select 
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="filter-select"
              >
                <option value="All Roles">All Roles</option>
                {roles.map(role => (
                  <option key={role} value={roleDisplayNames[role]}>{roleDisplayNames[role]}</option>
                ))}
              </select>
            </div>
            <button 
              className="add-user-btn"
              onClick={() => setShowAddUser(true)}
            >
              + Add New User
            </button>
          </div>

          {showAddUser && (
            <div className="add-user-form">
              <h3>Create New User</h3>
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={newUser.email}
                  onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                />
                <input
                  type="password"
                  placeholder="Temporary Password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                />
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                >
                  {roles.map(role => (
                    <option key={role} value={role}>{roleDisplayNames[role]}</option>
                  ))}
                </select>
              </div>
              <div className="form-actions">
                <button onClick={handleAddUser} className="save-btn" disabled={loading}>
                  {loading ? 'Creating...' : 'Create User'}
                </button>
                <button onClick={() => setShowAddUser(false)} className="cancel-btn">Cancel</button>
              </div>
            </div>
          )}

          <div className="users-card">
            <div className="card-header">
              <h2>User Role Assignment</h2>
              <p>All users must be assigned a role.</p>
            </div>
            
            <div className="users-table">
              <div className="table-header">
                <div>Name:</div>
                <div>Email:</div>
                <div>Role:</div>
                <div>Actions:</div>
              </div>
              
              {filteredUsers.map(user => (
                <div key={user.id} className="table-row">
                  <div className="user-name">{user.name}</div>
                  <div className="user-email">{user.email}</div>
                  <div className="user-role">{roleDisplayNames[user.role]}</div>
                  <div className="user-actions">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className="role-select"
                    >
                      {roles.map(role => (
                        <option key={role} value={role}>{roleDisplayNames[role]}</option>
                      ))}
                    </select>
                    <button 
                      onClick={() => handleRemoveUser(user.id)}
                      className="remove-btn"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
    </div>
  );
}

export default RoleManagement;
