import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowBack, Home, Search } from '@mui/icons-material';

const ResidentDirectory = () => {
  const [searchTerm, setSearchTerm] = useState('');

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
    marginBottom: '20px',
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

  const searchBarStyles = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '30px',
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '8px 16px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
  };

  const searchInputStyles = {
    border: 'none',
    outline: 'none',
    flex: 1,
    fontSize: '1rem',
    padding: '8px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const cardStyles = {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    transition: 'transform 0.2s',
  };

  const residents = [
    { id: 1, name: 'Mr.Ajith Singh', flatNumber: '2-102', phoneNumber: '7634552107' },
    { id: 2, name: 'Mr.Shyam Bhosale', flatNumber: '1-102', phoneNumber: '8765432109' },
    { id: 3, name: 'Mr.Aditya Mahajan', flatNumber: '1-103', phoneNumber: '7312457729' },
    { id: 4, name: 'Mrs.Sangeeta Tiwari', flatNumber: '2-103', phoneNumber: '8765420331' },
    { id: 5, name: 'Mr.Thomas Jose', flatNumber: '2-104', phoneNumber: '8762481009' },
    { id: 6, name: 'Mr.Abhijeet Singh', flatNumber: '3-122', phoneNumber: '6542432109' },
    { id: 7, name: 'Mrs.Anjali Mehta', flatNumber: '6-402', phoneNumber: '1265412346' }
  ];

  const filteredResidents = residents.filter(resident =>
    resident.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resident.flatNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={containerStyles}>
      <div style={headerStyles}>
        <Link to="/user-homepage" style={backIconStyles}>
          <ArrowBack fontSize="small" />
        </Link>
        <h1 style={{ margin: 0, fontSize: '1.5rem', color: '#333' }}>Resident Directory</h1>
      </div>

      {/* Search Bar */}
      <div style={searchBarStyles}>
        <Search style={{ color: '#6a0dad', marginRight: '10px' }} />
        <input
          type="text"
          placeholder="Search by Name or Flat Number"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={searchInputStyles}
        />
      </div>

      {/* Resident Cards */}
      {filteredResidents.length > 0 ? (
        filteredResidents.map((resident) => (
          <div key={resident.id} style={cardStyles}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <Home style={{ color: '#6a0dad' }} />
              <h3 style={{ margin: 0, color: '#2e2e2e' }}>{resident.name}</h3>
            </div>
            <div style={{ color: '#555', fontSize: '0.95rem', marginBottom: '4px' }}>
              Flat Number: <strong>{resident.flatNumber}</strong>
            </div>
            <div style={{ color: '#555', fontSize: '0.95rem' }}>
              Phone: <strong>{resident.phoneNumber}</strong>
            </div>
          </div>
        ))
      ) : (
        <div style={{ color: '#fff', textAlign: 'center', marginTop: '30px', fontSize: '1.1rem' }}>
          No residents found.
        </div>
      )}
    </div>
  );
};

export default ResidentDirectory;
