import { useEffect, useState } from 'react';
import { FiMessageSquare, FiUser, FiSend, FiUsers } from 'react-icons/fi';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Link  } from 'react-router-dom';
import { ArrowBack} from '@mui/icons-material';

const ProfilePage1 = () => {
  const [activeTab, setActiveTab] = useState('messages');
  const [newMessage, setNewMessage] = useState('');
  const [visitorName, setVisitorName] = useState('');
  const [visitorContact, setVisitorContact] = useState('');
  const [visitorPurpose, setVisitorPurpose] = useState('');
  const [visitorRequests, setVisitorRequests] = useState([]);

  const user = {
    name: 'Mr.Ajith Singh',
    email: 'ajith12@gmail.com',
    phone: '7634552107',
    flatNo: '2-102',
    photo: 'https://www.shutterstock.com/image-photo/portrait-smiling-man-indian-origin-260nw-1862064466.jpg',
    qrData: 'residence-user:abhisharma-1-101'
  };

  const [messages, setMessages] = useState([
    { id: 1, text: 'House work will start from Tomorrow', date: '10:30 AM', sender: 'management' },
  ]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        text: newMessage,
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sender: 'management'
      }]);
      setNewMessage('');
    }
  };
  const backIconStyles = {
    marginRight: '16px',
    color: '#5e5e5e',
    fontSize: '22px',
    cursor: 'pointer',
    textDecoration: 'none'
  };

  const handleAskApproval = async () => {
    if (!visitorName || !visitorContact || !visitorPurpose) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/visitors/request-approval', {
        visitor_name: visitorName,
        visitor_contact: visitorContact,
        visitor_purpose: visitorPurpose,
        resident_id: 1,
        entry_time: new Date().toISOString().slice(0, 19).replace('T', ' '),
        logged_by: 'Security123'
      });

      if (response.data.success) {
        toast.success('Approval request sent!');
        setVisitorName('');
        setVisitorContact('');
        setVisitorPurpose('');
      } else {
        toast.error('Failed to send request.');
      }
    } catch (err) {
      toast.error('Error contacting server');
    }
  };
  

  // 🌀 Polling for approvals and status updates
  useEffect(() => {
    const fetchVisitorRequests = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/visitors/get-requests/1`);
        setVisitorRequests(res.data);
      } catch (err) {
        console.error('Error fetching visitor requests:', err);
      }
    };

    fetchVisitorRequests();
    const interval = setInterval(fetchVisitorRequests, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, []); // Empty dependency array means it runs only once when component mounts

  // Inline styles
  
    const styles = {
      container: { 
        padding: '2rem',  // Keep the newer padding
        fontFamily: "'Inter', sans-serif", // Keep the newer font
        maxWidth: '1100px',
        margin: '0 auto',
        background: '#f8fafc',
        minHeight: '100vh'
      },
      profileContainer: { 
        padding: '20px', 
        border: '1px solid #ccc', 
        borderRadius: '10px', 
        display: 'flex', 
        gap: '20px', 
        alignItems: 'center',
        backgroundColor: '#f9f9f9' 
      },
    
    
      profileHeader: {
        display: 'flex',
        gap: '2rem',
        alignItems: 'center',
        background: '#fff',
        padding: '2rem',
        borderRadius: '20px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        marginBottom: '2rem'
      },
      profileImage: {
        width: '140px',
        height: '140px',
        borderRadius: '50%',
        border: '2px solid #e2e8f0',
        objectFit: 'cover',
      },
      infoSection: {
        flex: 1
      },
      tabBar: {
        display: 'flex',
        gap: '1rem',
        marginBottom: '1rem'
      },
      tabBtn: (active) => ({
        padding: '1rem 2rem',
        borderRadius: '10px',
        border: 'none',
        cursor: 'pointer',
        fontWeight: '600',
        background: active ? '#00b894' : '#e2e8f0',
        color: active ? 'white' : '#334155'
      }),
      card: {
        background: '#ffffff',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 6px 24px rgba(0,0,0,0.04)'
      },
      message: {
        padding: '1rem',
        borderRadius: '12px',
        marginBottom: '1rem',
        background: '#f1f5f9',
        borderLeft: '4px solid #00b894'
      },     
    
    
    tabButton: {
      padding: '10px 20px',
      cursor: 'pointer',
      border: '1px solid #ccc',
      borderRadius: '5px',
      backgroundColor: 'linear-gradient(45deg, #dc3545 30%, #e4606d 90%)',
      color: 'white',
      active: { backgroundColor: '#dc3545', color: '#fff' }
    },
    contentCard: { marginTop: '20px', border: '1px solid #ccc', borderRadius: '8px', padding: '20px' },
    messagesContainer: { display: 'flex', flexDirection: 'column', gap: '10px' },
    messageBubble: {
      padding: '10px',
      borderRadius: '8px',
      backgroundColor: '#e4606d',
      maxWidth: '70%',
      user: { backgroundColor: '#dc3545', color: 'white', alignSelf: 'flex-end' }
    },
    messageTime: { fontSize: '0.8rem', color: '#666', marginTop: '5px' },
    messageInputContainer: { display: 'flex', marginTop: '10px', gap: '10px' },
    messageInput: { flex: 1, padding: '10px', borderRadius: '5px', border: '1px solid #ccc' },
    sendButton: { padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    visitorForm: { display: 'flex', flexDirection: 'column', gap: '10px' },
    visitorInput: { padding: '10px', borderRadius: '5px', border: '1px solid #ccc' },
    visitorTextarea: { padding: '10px', borderRadius: '5px', border: '1px solid #ccc', minHeight: '80px' },
    askApprovalButton: { padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    table: { width: '100%', marginTop: '20px', borderCollapse: 'collapse' },
    tableHeader: { backgroundColor: '#f0f0f0', padding: '10px', textAlign: 'left', width: '100%' },
    tableRow: { borderBottom: '1px solid #ccc' },
    tableCell: { padding: '10px', width: '100%' },
    statusApproved: { color: 'green' },
    statusDenied: { color: 'red' },
    statusPending: { color: 'orange' },
  };

  return (
    
      <div style={styles.container}>
        {/* Profile Info */}
        <div style={styles.profileHeader}>
        <Link to="/security-homepage" style={backIconStyles}>
          <ArrowBack fontSize="small" />
        </Link>
          <img src={user.photo} alt="User" style={styles.profileImage} />
          <div style={styles.infoSection}>
            <h2 style={{ marginBottom: '0.5rem' }}>{user.name}</h2>
            <p><FiUser /> Flat No: {user.flatNo}</p>
            <p>📧 {user.email}</p>
            <p>📱 {user.phone}</p>
          </div>
        </div>

      {/* Tabs (Messages & Visitors) */}
      <div style={styles.tabs}>
        
        <button
          style={{ ...styles.tabButton, ...(activeTab === 'visitors' && styles.tabButton.active) }}
          onClick={() => setActiveTab('visitors')}
        >
          <FiUsers /> Visitors
        </button>
      </div>

      
      
        {activeTab === 'visitors' && (
          <>
            <h2>Request Visitor Approval</h2>
            <div style={styles.visitorForm}>
              <input
                type="text"
                placeholder="Visitor Name"
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                style={styles.visitorInput}
              />
              <input
                type="text"
                placeholder="Visitor Contact"
                value={visitorContact}
                onChange={(e) => setVisitorContact(e.target.value)}
                style={styles.visitorInput}
              />
              <textarea
                placeholder="Purpose"
                value={visitorPurpose}
                onChange={(e) => setVisitorPurpose(e.target.value)}
                style={styles.visitorTextarea}
              />
              <button style={styles.askApprovalButton} onClick={handleAskApproval}>
                <FiSend /> Submit
              </button>
            </div>

            {/* Visitor Requests Table */}
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.tableCell}>Visitor Name</th>
                  <th style={styles.tableCell}>Status</th>
                </tr>
              </thead>
              <tbody>
                {visitorRequests.map(request => (
                  <tr key={request.log_id} style={styles.tableRow}>
                    <td style={styles.tableCell}>{request.visitor_name}</td>
                    <td
                      style={{
                        ...styles.tableCell,
                        ...(request.approval_status === 'approved' ? styles.statusApproved :
                          request.approval_status === 'denied' ? styles.statusDenied : styles.statusPending)
                      }}
                    >
                      {request.approval_status.charAt(0).toUpperCase() + request.approval_status.slice(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
 
  );
};

export default ProfilePage1;
