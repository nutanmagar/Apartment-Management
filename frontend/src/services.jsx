import { Link } from 'react-router-dom';
import { ArrowBack, Build } from '@mui/icons-material';

const ServicesPage = () => {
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
    borderRadius: '10px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    transition: 'transform 0.2s',
    cursor: 'pointer'
  };

  const services = [
    { id: 1, title: 'Plumbing', description: 'Fix leaks, install pipes, and other plumbing services.', phone: '9876543210' },
    { id: 2, title: 'Electrician', description: 'Electrical wiring, appliance installation, and repairs.', phone: '8765432109' },
    { id: 3, title: 'Housekeeping', description: 'Daily and weekly housekeeping services available.', phone: '9988776655' },
    { id: 4, title: 'Pest Control', description: 'Termite control, rodent control, and fumigation services.', phone: '9123456780' },
    { id: 5, title: 'Security Services', description: '24x7 security guards and visitor management.', phone: '9876001234' },
    { id: 6, title: 'Car Wash', description: 'On-site car washing and detailing services.', phone: '9345678123' },
    { id: 7, title: 'Gardening', description: 'Garden maintenance and plant care services.', phone: '9001234567' }
  ];

  return (
    <div style={containerStyles}>
      <div style={headerStyles}>
        <Link to="/user-homepage" style={backIconStyles}>
          <ArrowBack fontSize="small" />
        </Link>
        <h1 style={{ margin: 0, fontSize: '1.5rem', color: '#333' }}>Services</h1>
      </div>

      {services.map((service) => (
        <div key={service.id} style={cardStyles}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <Build style={{ color: '#6a0dad' }} />
            <h3 style={{ margin: 0, color: '#2e2e2e' }}>{service.title}</h3>
          </div>

          <div style={{ color: '#555', fontSize: '0.95rem', marginBottom: '8px' }}>
            {service.description}
          </div>

          <div style={{ color: '#333', fontSize: '0.95rem' }}>
            Phone: <strong>{service.phone}</strong>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ServicesPage;
