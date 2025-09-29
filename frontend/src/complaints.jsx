import { Link } from 'react-router-dom';
import { ArrowBack, ReportProblem } from '@mui/icons-material';
import { useState } from 'react';

const ComplaintPage = () => {
  const [complaints, setComplaints] = useState([]);
  const [newComplaint, setNewComplaint] = useState('');

  const containerStyles = {
    padding: '40px 20px',
    maxWidth: '900px',
    margin: '0 auto',
    background: 'linear-gradient(135deg, rgb(220, 196, 246), rgb(122, 100, 161))',
    minHeight: '100vh',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const headerStyles = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '40px',
    backgroundColor: '#fff',
    padding: '16px 24px',
    borderRadius: '16px',
    boxShadow: '0 6px 20px rgba(80, 0, 200, 0.08)',
    justifyContent: 'space-between'
  };

  const backIconStyles = {
    marginRight: '16px',
    color: '#5e5e5e',
    fontSize: '22px',
    cursor: 'pointer',
    textDecoration: 'none'
  };

  const cardStyles = {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    transition: 'transform 0.2s',
  };

  const inputStyles = {
    width: '100%',
    padding: '12px',
    marginBottom: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '1rem'
  };

  const buttonStyles = {
    backgroundColor: '#6a0dad',
    color: 'white',
    border: 'none',
    padding: '10px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 500,
    fontSize: '1rem',
    transition: 'background-color 0.3s ease'
  };

  const handleComplaintSubmit = () => {
    if (newComplaint.trim() !== '') {
      setComplaints([...complaints, { id: Date.now(), text: newComplaint }]);
      setNewComplaint('');
    }
  };

  return (
    <div style={containerStyles}>
      <div style={headerStyles}>
        <Link to="/user-homepage" style={backIconStyles}>
          <ArrowBack fontSize="small" />
        </Link>
        <h1 style={{ margin: 0, fontSize: '1.5rem', color: '#333' }}>Register a Complaint</h1>
      </div>

      <div style={cardStyles}>
        <textarea
          style={{ ...inputStyles, height: '120px', resize: 'none' }}
          placeholder="Describe your issue..."
          value={newComplaint}
          onChange={(e) => setNewComplaint(e.target.value)}
        ></textarea>
        <button style={buttonStyles} onClick={handleComplaintSubmit}>
          Submit Complaint
        </button>
      </div>

      {/* Display complaints */}
      {complaints.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h2 style={{ color: '#333', marginBottom: '20px' }}>Your Complaints</h2>
          {complaints.map((complaint) => (
            <div key={complaint.id} style={cardStyles}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <ReportProblem style={{ color: '#ff5722' }} />
                <p style={{ margin: 0, fontSize: '1rem', color: '#555' }}>{complaint.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintPage;
