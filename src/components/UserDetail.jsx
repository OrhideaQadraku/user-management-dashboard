import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './UserDetail.css';

const UserDetail = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const user = useSelector(state =>
    state.users.list.find(u => u.localId.toString() === userId.toString())
  );

  if (!user) {
    return (
      <div className="user-detail-not-found">
        <h2>User Not Found</h2>
        <p>The user with this id: {userId} does not exist.</p>
        <button onClick={() => navigate('/')}>Back to List</button>
      </div>
    );
  }

  return (
    <div className="user-detail-card">
      <h2 className="user-detail-header">{user.name} Details</h2>
      
      <div className="detail-group">
        <h3 className="detail-section-header">User Info & Contact</h3>
        <p><strong>User ID:</strong> {user.id || 'Local Entry'}</p>
        <p><strong>Username:</strong> {user.username || 'N/A'}</p>
        <p><strong>Email:</strong> {user.email || 'N/A'}</p>
        <p><strong>Phone:</strong> {user.phone || 'N/A'}</p>
        <p><strong>Website:</strong> {user.website ? <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a> : 'N/A'}</p>
      </div>

      <div className="detail-group">
        <h3 className="detail-section-header">Address</h3>
        <p><strong>Street:</strong> {user.address?.street || 'N/A'}, {user.address?.suite || ''}</p>
        <p><strong>City/Zip:</strong> {user.address?.city || 'N/A'}, {user.address?.zipcode || 'N/A'}</p>
        <p><strong>Geo Location:</strong> {user.address?.geo?.lat || 'N/A'}, {user.address?.geo?.lng || 'N/A'}</p>
      </div>

      <div className="detail-group">
        <h3 className="detail-section-header">Company</h3>
        <p><strong>Name:</strong> {user.company?.name || 'N/A'}</p>
        <p><strong>Catchphrase:</strong> {user.company?.catchPhrase || 'N/A'}</p>
        <p><strong>BS:</strong> {user.company?.bs || 'N/A'}</p>
      </div>

      <button onClick={() => navigate('/')} className="back-btn">
        Back to List
      </button>
    </div>
  );
};

export default UserDetail;