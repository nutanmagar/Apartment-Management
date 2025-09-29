import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { 
  Container,
  Box,
  Avatar,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Fade,
  CssBaseline
} from '@mui/material';
import { LockOutlined, Visibility, VisibilityOff } from '@mui/icons-material';

const SecurityLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Required'),
      password: Yup.string().required('Required'),
    }),
    onSubmit: async (values) => {
      setIsSubmitting(true);
      await new Promise(resolve => setTimeout(resolve, 1000));

      const correctEmail = 'securityharmony@gmail.com';     // Your hardcoded email
      const correctPassword = 'securityharmony';            // Your hardcoded password

      if (values.email === correctEmail && values.password === correctPassword) {
        navigate('/security-homepage');
      } else {
        alert('Invalid Email or Password!');
      }

      setIsSubmitting(false);
    },
  });

  const styles = {
    root: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: `
        linear-gradient(
          135deg,
          rgba(220, 53, 69, 0.33) 0%,
          rgba(220, 53, 69, 0.15) 50%,
          rgba(210, 88, 149, 0.01) 100%
        ),
        radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.73) 0%, #f8fafc 100%)
      `,
      backdropFilter: 'blur(20px)',
      padding: 2
    },
    card: {
      background: 'rgba(255, 255, 255, 0.95)',
      padding: { xs: 3, md: 4 },
      borderRadius: 4,
      boxShadow: `
        0 12px 24px -10px rgba(220, 53, 69, 0.15),
        0 8px 16px -8px rgba(0, 0, 0, 0.1)
      `,
      maxWidth: 480,
      width: '100%',
      transform: 'translateY(0)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: `
          0 16px 32px -12px rgba(220, 53, 69, 0.25),
          0 12px 24px -8px rgba(0, 0, 0, 0.1)
        `
      }
    },
    avatar: {
      bgcolor: '#dc3545',
      width: 64,
      height: 64,
      margin: '0 auto 2rem',
      transition: 'transform 0.3s, box-shadow 0.3s',
      '&:hover': {
        transform: 'scale(1.05) rotate(-5deg)',
        boxShadow: '0 8px 16px rgba(220, 53, 69, 0.2)'
      }
    },
    title: {
      fontWeight: 800,
      textAlign: 'center',
      mb: 3,
      color: 'text.primary',
      letterSpacing: '-0.5px',
      fontSize: '2rem',
      background: 'linear-gradient(45deg, #dc3545 30%, #e4606d 90%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    input: {
      '& .MuiOutlinedInput-root': {
        borderRadius: 2,
        transition: 'all 0.3s',
        '&.Mui-focused fieldset': {
          borderWidth: 2,
          borderColor: '#dc3545 !important',
          boxShadow: '0 0 0 4px rgba(220, 53, 69, 0.1)'
        }
      },
      '& .MuiInputLabel-root.Mui-focused': {
        color: '#dc3545'
      }
    },
    button: {
      py: 1.75,
      fontWeight: 700,
      letterSpacing: '0.5px',
      borderRadius: 2,
      transition: 'all 0.3s',
      background: 'linear-gradient(45deg, #dc3545 30%, #e4606d 90%)',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 8px 16px rgba(220, 53, 69, 0.2)'
      },
      '&:disabled': {
        background: '#f8d7da'
      }
    }
  };

  return (
    <Container maxWidth={false} sx={styles.root}>
      <CssBaseline />

      <Fade in timeout={600}>
        <Box sx={styles.card}>
          <Avatar sx={styles.avatar}>
            <LockOutlined sx={{ fontSize: 32 }} />
          </Avatar>

          <Typography variant="h1" sx={styles.title}>
            Security Portal
          </Typography>

          <form onSubmit={formik.handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              margin="normal"
              {...formik.getFieldProps('email')}
              error={formik.touched.email && !!formik.errors.email}
              helperText={formik.touched.email && formik.errors.email}
              sx={styles.input}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined color="action" sx={{ opacity: 0.6 }} />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              margin="normal"
              {...formik.getFieldProps('password')}
              error={formik.touched.password && !!formik.errors.password}
              helperText={formik.touched.password && formik.errors.password}
              sx={styles.input}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: 'text.secondary' }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isSubmitting}
              sx={styles.button}
            >
              {isSubmitting ? 'Authenticating...' : 'Security Login'}
            </Button>
          </form>
        </Box>
      </Fade>
    </Container>
  );
};

export default SecurityLogin;
