import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link } from 'react-router-dom';
import { ArrowBack} from '@mui/icons-material';
const NotificationPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/visitors/get-requests/1")
      .then((response) => {
        setNotifications(response.data);
      })
      .catch((err) => {
        console.error("Error fetching notifications:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleApproval = async (log_id, status) => {
    try {
      const response = await axios.post('http://localhost:5000/api/visitors/update-status', {
        log_id,
        status
      });

      if (response.status === 200) {
        toast.success('Approval status updated');
      } else {
        toast.error('Failed to update approval status');
      }
    } catch (error) {
      console.error('Error updating approval status:', error);
      toast.error('Failed to update approval status');
    }
  };

  const containerStyles = {
    padding: '40px 20px',
    maxWidth: '900px',
    margin: '0 auto',
    background: 'linear-gradient(135deg, rgb(220, 196, 246), rgb(122, 100, 161))',
    minHeight: '100vh',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const headerStyles = {
    backgroundColor: '#fff',
    padding: '16px 24px',
    borderRadius: '16px',
    boxShadow: '0 6px 20px rgba(80, 0, 200, 0.08)',
    marginBottom: '32px',
    textAlign: 'center',
    color: '#333'
  };

  const notificationCardStyles = {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    transition: 'transform 0.2s',
  };

  const unreadStyles = {
    borderLeft: '6px solid #6a0dad'
  };
  const backIconStyles = {
    marginRight: '800px',
    color: '#5e5e5e',
    fontSize: '22px',
    cursor: 'pointer',
    textDecoration: 'none'
  };
  const buttonStyles = {
    backgroundColor: '#AA60C8',
    color: 'white',
    border: 'none',
    padding: '8px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 500,
    fontSize: '0.95rem',
    marginRight: '10px',
    marginTop: '10px',
    transition: 'background-color 0.3s ease'
  };

  const denyButtonStyles = {
    ...buttonStyles,
    backgroundColor: '#AA60C8'
  };

  return (
    <div style={containerStyles}>
      <div style={headerStyles}>
      <Link to="/user-homepage" style={backIconStyles}>
          <ArrowBack fontSize="small" />
        </Link>
        <h2 style={{ margin: 0 }}>Visitor Notifications</h2>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : notifications.length === 0 ? (
        <p>No visitor notifications found.</p>
      ) : (
        notifications.map((notification) => (
          <div
            key={notification.log_id}
            style={{
              ...notificationCardStyles,
              ...(notification.approval_status === 'pending' ? unreadStyles : {})
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🚪</div>
            <div style={{ marginBottom: '12px' }}>
              <h3 style={{ margin: '0 0 8px 0', color: '#2e2e2e' }}>Visitor: {notification.visitor_name}</h3>
              <p style={{ margin: '0 0 8px 0', color: '#777' }}>Contact: {notification.visitor_contact}</p>
              <small style={{ color: '#999' }}>
                Time: {new Date(notification.entry_time).toLocaleString()}
              </small>
            </div>

            {notification.approval_status === 'pending' ? (
              <div style={{ marginTop: '1rem' }}>
                <button
                  style={buttonStyles}
                  onClick={() => handleApproval(notification.log_id, 'approved')}
                >
                  ✅ Approve
                </button>
                <button
                  style={denyButtonStyles}
                  onClick={() => handleApproval(notification.log_id, 'denied')}
                >
                  ❌ Deny
                </button>
              </div>
            ) : (
              <p style={{ marginTop: '1rem', fontWeight: 600, color: '#555' }}>
                Status: {notification.approval_status}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default NotificationPage;
