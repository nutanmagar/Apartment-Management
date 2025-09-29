import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Button,
  Radio,
  FormControlLabel,
  RadioGroup,
  Divider
} from '@mui/material';
import {
  ArrowBack,
  CreditCard,
  AccountBalance,
  Payment
} from '@mui/icons-material';
import { useState } from 'react';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location;

  const [paymentMethod, setPaymentMethod] = useState('creditCard');

  const paymentMethods = [
    { value: 'creditCard', label: 'Credit Card', icon: <CreditCard /> },
    { value: 'debitCard', label: 'Debit Card', icon: <CreditCard /> },
    { value: 'netBanking', label: 'Net Banking', icon: <AccountBalance /> },
    { value: 'upi', label: 'UPI Payment', icon: <Payment /> }
  ];

  const handlePayment = () => {
    alert(`Payment of ${state.amount} for ${state.billName} successful!`);
    navigate('/bills');
  };

  if (!state) {
    return (
      <Box
        sx={{
          maxWidth: '600px',
          margin: '0 auto',
          padding: '20px',
          background: 'linear-gradient(135deg,rgb(220, 196, 246),rgb(114, 87, 160))',
          minHeight: '100vh',
          fontFamily: "'Segoe UI', sans-serif"
        }}
      >
        <Typography variant="h6" sx={{ mb: 2 }}>
          No bill selected
        </Typography>
        <Button component={Link} to="/bills" variant="contained">
          Back to Bills
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: '700px',
        margin: '0 auto',
        padding: '40px 20px',
        background: 'linear-gradient(135deg,rgb(220, 196, 246),rgb(122, 100, 161))',
        minHeight: '100vh',
        fontFamily: "'Segoe UI', sans-serif"
      }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: '24px',
          borderRadius: '16px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
          backgroundColor: '#fff'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
          <Link to="/bills" style={{ marginRight: '15px', color: '#333' }}>
            <ArrowBack />
          </Link>
          <Typography variant="h5" sx={{ color: '#333' }}>
            Payment Details
          </Typography>
        </Box>

        <Paper
          elevation={1}
          sx={{
            padding: '20px',
            borderRadius: '12px',
            backgroundColor: '#fafafa',
            marginBottom: '20px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#333' }}>
            {state.billName}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Due Date: {state.dueDate}
          </Typography>
          <Divider sx={{ my: 2 }} />
          <Typography variant="h6" sx={{ textAlign: 'right', color: '#222' }}>
            Amount: {state.amount}
          </Typography>
        </Paper>

        <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
          Select Payment Method
        </Typography>

        <RadioGroup
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          {paymentMethods.map((method) => (
            <Paper
              key={method.value}
              elevation={1}
              sx={{
                mb: 1.5,
                padding: '12px 16px',
                borderRadius: '12px',
                backgroundColor: '#fdfdfd',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
              }}
            >
              <FormControlLabel
                value={method.value}
                control={<Radio />}
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {method.icon}
                    <Typography variant="body1">{method.label}</Typography>
                  </Box>
                }
              />
            </Paper>
          ))}
        </RadioGroup>

        <Button
          variant="contained"
          fullWidth
          size="large"
          sx={{
            mt: 3,
            backgroundColor: '#6a0dad',
            padding: '12px',
            fontSize: '1rem',
            fontWeight: 600,
            borderRadius: '10px',
            ':hover': { backgroundColor: '#5c0bbb' }
          }}
          onClick={handlePayment}
        >
          Pay {state.amount}
        </Button>
      </Paper>
    </Box>
  );
};

export default PaymentPage;
