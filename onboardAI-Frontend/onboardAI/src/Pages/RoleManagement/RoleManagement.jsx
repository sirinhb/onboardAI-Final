import { useState } from 'react';
import './RoleManagement.css';

function RoleManagement() {

  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'New Hire' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Manager' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Product Owner' }
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'New Hire' });

  const roles = ['Project Lead', 'Manager', 'Product Owner', 'New Hire'];

  const handleAddUser = () => {
    if (newUser.name && newUser.email && newUser.password) {
      setUsers([...users, { ...newUser, id: Date.now() }]);
      setNewUser({ name: '', email: '', password: '', role: 'New Hire' });
      setShowAddUser(false);
    }
  };

  const handleRemoveUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const handleRoleChange = (id, newRole) => {
    setUsers(users.map(user => user.id === id ? { ...user, role: newRole } : user));
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'All Roles' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="role-management-page">
      <div className="page-header">
        <h1>Role Management</h1>
        <p>Manage users and their roles in your project</p>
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
                  <option key={role} value={role}>{role}</option>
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
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
              <div className="form-actions">
                <button onClick={handleAddUser} className="save-btn">Create User</button>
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
                  <div className="user-role">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className="role-select"
                    >
                      {roles.map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </div>
                  <div className="user-actions">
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
