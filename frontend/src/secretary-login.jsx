import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { 
  CssBaseline,
  Avatar,
  Typography,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  IconButton,
  InputAdornment,
  Container,
  Box,
  Fade,
  LinearProgress
} from '@mui/material';
import {
  LockOutlined,
  Visibility,
  VisibilityOff,
  Person
} from '@mui/icons-material';

const SecretaryLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      remember: false
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email('Invalid email address')
        .required('Required'),
      password: Yup.string()
        .min(8, 'Minimum 8 characters required')
        .required('Required')
    }),
    onSubmit: async (values) => {
      setIsSubmitting(true);
      await new Promise(resolve => setTimeout(resolve, 500)); // Fake delay
    
      const correctEmail = 'secretaryharmony@gmail.com';    
      const correctPassword = 'secretaryharmony';       
    
      if (values.email === correctEmail && values.password === correctPassword) {
        // Login success
        navigate('/secretary-homepage');
      } else {
        // Login failed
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
        linear-gradient(45deg, rgba(76, 175, 80, 0.3) 0%, rgb(233, 236, 239) 100%)
      `,
      padding: 2
    },
    card: {
      background: '#ffffff',
      padding: { xs: 3, md: 4 },
      borderRadius: '12px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)',
      maxWidth: 440,
      width: '100%',
      position: 'relative',
      overflow: 'hidden',
      '&:before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: 'linear-gradient(90deg, #00b894 0%, #81C784 100%)'
      }
    },
    avatar: {
      bgcolor: '#00b894',
      width: 56,
      height: 56,
      margin: '0 auto 2rem',
      transition: 'transform 0.3s',
      '&:hover': {
        transform: 'scale(1.1)'
      }
    },
    title: {
      fontWeight: 700,
      textAlign: 'center',
      mb: 3,
      color: '#2d3436',
      fontSize: '1.75rem',
      letterSpacing: '-0.5px'
    },
    input: {
      '& .MuiOutlinedInput-root': {
        borderRadius: '8px',
        transition: 'all 0.3s',
        '&.Mui-focused fieldset': {
          borderWidth: 2,
          borderColor: '#4CAF50 !important',
          boxShadow: '0 0 0 3px rgba(76, 175, 80, 0.1)'
        }
      },
      '& .MuiInputLabel-root.Mui-focused': {
        color: '#00b894'
      }
    },
    button: {
      py: 1.75,
      fontWeight: 600,
      letterSpacing: '0.5px',
      borderRadius: '8px',
      transition: 'all 0.3s',
      background: '#00b894',
      '&:hover': {
        background: '#388E3C',
        transform: 'translateY(-2px)'
      },
      '&:disabled': {
        background: '#e9ecef'
      }
    },
    progress: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '4px'
    }
  };

  return (
    <Container maxWidth={false} sx={styles.root}>
      <CssBaseline />
      
      <Fade in timeout={500}>
        <Box sx={styles.card}>
          {isSubmitting && <LinearProgress sx={styles.progress} />}
          
          <Avatar sx={styles.avatar}>
            <LockOutlined sx={{ color: '#fff' }} />
          </Avatar>

          <Typography variant="h1" sx={styles.title}>
            Secretary Portal
          </Typography>

          <form onSubmit={formik.handleSubmit}>
            <TextField
              fullWidth
              id="email"
              name="email"
              label="Office Email"
              variant="outlined"
              value={formik.values.email}
              onChange={formik.handleChange}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              sx={styles.input}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person sx={{ color: 'action.active' }} />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              value={formik.values.password}
              onChange={formik.handleChange}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              sx={styles.input}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined sx={{ color: 'action.active' }} />
                  </InputAdornment>
                ),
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

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formik.values.remember}
                    onChange={formik.handleChange}
                    name="remember"
                    color="primary"
                  />
                }
                label="Remember me"
                sx={{ '& .MuiTypography-root': { color: '#636e72' } }}
              />
              <Button 
                variant="text" 
                sx={{ color: '#4CAF50', textTransform: 'none' }}
              >
                Forgot password?
              </Button>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isSubmitting}
              sx={styles.button}
              size="large"
            >
              {isSubmitting ? 'Accessing Portal...' : 'Sign In'}
            </Button>
          </form>
        </Box>
      </Fade>
    </Container>
  );
};

export default SecretaryLogin;
