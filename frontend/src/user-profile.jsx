import { useEffect, useState } from 'react';
import { FiMessageSquare, FiDollarSign, FiUser, FiHome } from 'react-icons/fi';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Link  } from 'react-router-dom';
import { ArrowBack} from '@mui/icons-material';

const UserProfile = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState('messages');
  const [reminders, setReminders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [reminderMessage, setReminderMessage] = useState('');

  const user = {
    name: currentUser?.name || 'Mr. Ajith Singh',
    email: currentUser?.email || 'ajith12@gmail.com',
    phone: currentUser?.phone || '7634552107',
    flatNo: currentUser?.flatNo || '2-102',
    photo: currentUser?.photo || 'https://www.shutterstock.com/image-photo/portrait-smiling-man-indian-origin-260nw-1862064466.jpg',
  };
  const backIconStyles = {
    marginRight: '16px',
    color: '#5e5e5e',
    fontSize: '22px',
    cursor: 'pointer',
    textDecoration: 'none'
  };
  const [payments] = useState([
    {
      id: 1,
      type: 'Maintenance',
      dueDate: '2024-04-05',
      amount: 850,
      status: 'pending',
      details: 'Common area maintenance & security services'
    }
  ]);

  useEffect(() => {
    const fetchReminders = async () => {
      if (!currentUser?.id) return;

      try {
        const res = await fetch(
          `http://localhost:5000/api/reminders?receiver_id=${currentUser?.id}`,
          { method: 'GET' }
        );

        console.log('Response status:', res.status);

        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(errorData.message || 'Failed to load reminders');
        }

        const data = await res.json();
        console.log('Received data:', data);

        if (data.status === 'success') {
          setReminders(data.reminders || []);

          const seenIds = JSON.parse(localStorage.getItem('seenReminders') || '[]');
          const newReminders = (data.reminders || []).filter(r => !seenIds.includes(r.id));

          newReminders.forEach(r => {
            toast.info(`📢 ${r.message}`, {
              position: 'top-right',
              autoClose: 5000,
              closeOnClick: true
            });
          });

          const updatedIds = [...new Set([...seenIds, ...newReminders.map(r => r.id)])];
          localStorage.setItem('seenReminders', JSON.stringify(updatedIds));
        }
      } catch (err) {
        console.error('Fetch error:', err);
        toast.error(err.message || 'Failed to load reminders');
        setReminders([]);
      }
    };

    let isMounted = true;
    fetchReminders();

    return () => {
      isMounted = false;
    };
  }, [currentUser?.id]);

  const handleSendReminder = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/reminders', {
        receiver_id: currentUser.id,
        message: reminderMessage,
      });

      if (response.status === 200) {
        //toast.success('Reminder sent successfully');
        setReminderMessage('');
      } else {
        //toast.error('Failed to send reminder');
      }
    } catch (error) {
      console.error('Send Error:', error);
      //toast.error('An error occurred while sending the reminder');
    }
  };

  const styles = {
    container: {
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '2rem',
      fontFamily: "'Inter', sans-serif",
      background: '#f8fafc',
      minHeight: '100vh'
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
    paymentCard: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.5rem',
      background: '#f8fafc',
      borderRadius: '16px',
      borderLeft: '4px solid #00b894',
      marginBottom: '1rem'
    },
    reminderInput: {
      marginTop: '1rem',
      padding: '0.8rem',
      width: '100%',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      fontSize: '1rem',
    },
    sendButton: {
      marginTop: '1rem',
      padding: '0.8rem 2rem',
      background: '#00b894',
      color: 'white',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      fontWeight: '600'
    }
  };

  return (
    <div style={styles.container}>
      {/* Profile Info */}
      <div style={styles.profileHeader}>
      <Link to="/secretary-homepage" style={backIconStyles}>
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

      {/* Tabs */}
      <div style={styles.tabBar}>
        
        <button
          style={styles.tabBtn(activeTab === 'payments')}
          onClick={() => setActiveTab('payments')}
        >
          <FiDollarSign /> Payments
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.card}>
    
            {reminders.map((reminder) => (
              <div key={reminder.id} style={styles.message}>
                <strong>{reminder.type === 'payment' ? '💰 Payment Reminder' : 'Message'}:</strong>
                <p>{reminder.message}</p>
                <small>From: Management | {new Date(reminder.timestamp).toLocaleString()}</small>
              </div>
            ))}
          
        

        {activeTab === 'payments' && (
          <>
            <h3>💵 Payment Info</h3>
            {payments.map((payment) => (
              <div key={payment.id} style={styles.paymentCard}>
                <div>
                  <h4><FiHome /> {payment.type}</h4>
                  <p>{payment.details}</p>
                  <small>Due: {payment.dueDate}</small>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>Rs.{payment.amount}</div>
                  <span style={{ color: payment.status === 'pending' ? '#dc2626' : '#16a34a' }}>
                    {payment.status}
                  </span>
                </div>
              </div>
            ))}
            <div>
              <textarea
                style={styles.reminderInput}
                placeholder="Enter a message to send as a reminder"
                value={reminderMessage}
                onChange={(e) => setReminderMessage(e.target.value)}
              />
              <button style={styles.sendButton} onClick={handleSendReminder}>
                Send Reminder
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
