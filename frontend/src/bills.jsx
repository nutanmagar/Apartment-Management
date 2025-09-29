import { Link, useNavigate } from 'react-router-dom';
import { ArrowBack, Payment } from '@mui/icons-material';

const BillPage = () => {
  const navigate = useNavigate();

  const containerStyles = {
    padding: '40px 20px',
    maxWidth: '900px',
    margin: '0 auto',
    background: 'linear-gradient(135deg,rgb(220, 196, 246),rgb(122, 100, 161))',  // light violet gradient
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

  const billCardStyles = {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    transition: 'transform 0.2s',
  };

  const statusStyles = (status) => ({
    backgroundColor: status === 'Paid' ? '#4CAF50' : '#FF9800',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '0.85rem',
    fontWeight: 600
  });

  const bills = [
    { id: 1, name: 'Event Bill', amount: '₹1500', dueDate: '2023-08-25', status: 'Paid' },
    { id: 2, name: 'Maintenance Charge', amount: '₹3500', dueDate: '2023-08-28', status: 'Pending' },
    { id: 3, name: 'Water Bill', amount: '₹800', dueDate: '2023-08-30', status: 'Pending' }
  ];

  return (
    <div style={containerStyles}>
      <div style={headerStyles}>
        <Link to="/user-homepage" style={backIconStyles}>
          <ArrowBack fontSize="small" />
        </Link>
        <h1 style={{ margin: 0, fontSize: '1.5rem', color: '#333' }}>Your Bills</h1>
      </div>

      {bills.map((bill) => (
        <div key={bill.id} style={billCardStyles}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <h3 style={{ margin: 0, color: '#2e2e2e' }}>{bill.name}</h3>
            <span style={statusStyles(bill.status)}>
              {bill.status}
            </span>
          </div>

          <div style={{ color: '#777', fontSize: '0.9rem', marginBottom: '16px' }}>
            Due Date: {bill.dueDate}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, color: '#222', fontSize: '1.3rem' }}>{bill.amount}</h2>

            {bill.status === 'Pending' && (
              <button 
                onClick={() => navigate('/Payment', { 
                  state: { 
                    billName: bill.name, 
                    amount: bill.amount,
                    dueDate: bill.dueDate
                  }
                })}
                style={{
                  backgroundColor: '#6a0dad',
                  color: 'white',
                  border: 'none',
                  padding: '8px 20px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  fontWeight: 500,
                  fontSize: '0.95rem',
                  gap: '6px',
                  transition: 'background-color 0.3s ease'
                }}
              >
                <Payment style={{ fontSize: '18px' }} />
                Pay Now
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default BillPage;
