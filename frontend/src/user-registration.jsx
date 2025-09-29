import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { CssBaseline, Avatar, Typography, TextField, Button, Box, Fade, Container, InputAdornment, IconButton } from "@mui/material";
import { LockOutlined, Visibility, VisibilityOff } from "@mui/icons-material";
import { Link } from 'react-router-dom';
import axios from "axios";
const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
  
    const formik = useFormik({
      initialValues: {
        name: "",
        email: "",
        phone: "",
        apartment: "",
        password: "",
      },
      validationSchema: Yup.object({
        name: Yup.string().required("Required"),
        email: Yup.string()
          .email("Invalid email address")
          .required("Required"),
        phone: Yup.string().required("Required"),
        apartment: Yup.string().required("Required"),
        password: Yup.string().min(8, "Password must be at least 8 characters").required("Required"),
      }),
      onSubmit: async (values) => {
        try {
          const { name, email, phone, apartment, password } = values;  
          const response = await axios.post("http://localhost:5000/api/register", {
            name,
            email,
            phone,
            apartment,
            password
          });
      
          if (response && response.data) {
            console.log('Registration Data:', response.data);
            alert('Registration successful!');
            navigate('/user-login'); // Redirect to login page after successful registration
          } else {
            console.error('Unexpected response structure:', response);
            alert('Something went wrong with the registration!');
          }
        } catch (error) {
          console.error('Error during registration:', error);
      
          if (error.response) {
            // Handle server errors
            console.error('Server error response:', error.response);
            alert(`Error: ${error.response.data.message || 'An error occurred during registration!'}`);
          } else if (error.request) {
            // No response from the server
            console.error('No response received:', error.request);
            alert('No response from the server, please try again later.');
          } else {
            // Other errors
            console.error('Error message:', error.message);
            alert('An error occurred during registration!');
          }
        }
      },
    });
  // Modern design styles
  const styles = {
    root: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: `
        linear-gradient(
          135deg,
          rgba(222, 99, 241, 0.33) 0%,
          rgba(234, 85, 247, 0.15) 50%,
          rgba(210, 88, 149, 0.01) 100%
        ),
        radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.73) 0%, #f8fafc 100%)
      `,
      backdropFilter: "blur(20px)",
      padding: 2,
    },
    card: {
      background: "rgba(255, 255, 255, 0.95)",
      padding: { xs: 3, md: 4 },
      borderRadius: 4,
      boxShadow: `
        0 12px 24px -10px rgba(99, 102, 241, 0.15),
        0 8px 16px -8px rgba(0, 0, 0, 0.1)
      `,
      maxWidth: 480,
      width: "100%",
      transform: "translateY(0)",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      "&:hover": {
        transform: "translateY(-4px)",
        boxShadow: `
          0 16px 32px -12px rgba(99, 102, 241, 0.25),
          0 12px 24px -8px rgba(0, 0, 0, 0.1)
        `,
      },
    },
    avatar: {
      bgcolor: "primary.main",
      width: 64,
      height: 64,
      margin: "0 auto 2rem",
      transition: "transform 0.3s, box-shadow 0.3s",
      "&:hover": {
        transform: "scale(1.05) rotate(-5deg)",
        boxShadow: "0 8px 16px rgba(99, 102, 241, 0.2)",
      },
    },
    title: {
      fontWeight: 800,
      textAlign: "center",
      mb: 3,
      color: "text.primary",
      letterSpacing: "-0.5px",
      fontSize: "2rem",
      background: "linear-gradient(45deg, #6366f1 30%, #8b5cf6 90%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    input: {
      "& .MuiOutlinedInput-root": {
        borderRadius: 2,
        transition: "all 0.3s",
        "&.Mui-focused fieldset": {
          borderWidth: 2,
          borderColor: "#6366f1 !important",
          boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.1)",
        },
      },
      "& .MuiInputLabel-root.Mui-focused": {
        color: "#6366f1",
      },
    },
    button: {
      py: 1.75,
      fontWeight: 700,
      letterSpacing: "0.5px",
      borderRadius: 2,
      transition: "all 0.3s",
      background: "linear-gradient(45deg, #6366f1 30%, #8b5cf6 90%)",
      "&:hover": {
        transform: "translateY(-2px)",
        boxShadow: "0 8px 16px rgba(99, 102, 241, 0.2)",
      },
      "&:disabled": {
        background: "#e0e7ff",
      },
    },
    footer: {
      mt: 3,
      textAlign: "center",
      color: "text.secondary",
      fontSize: "0.875rem",
      "& a": {
        color: "primary.main",
        textDecoration: "none",
        fontWeight: 600,
        transition: "all 0.2s",
        "&:hover": {
          color: "primary.dark",
          textDecoration: "underline",
        },
      },
    },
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
            Harmony Residence Portal
          </Typography>

          <form onSubmit={formik.handleSubmit}>
            <TextField
              fullWidth
              id="name"
              name="name"
              label="Full Name"
              variant="outlined"
              value={formik.values.name}
              onChange={formik.handleChange}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              sx={styles.input}
              margin="normal"
            />

            <TextField
              fullWidth
              id="email"
              name="email"
              label="Email Address"
              variant="outlined"
              value={formik.values.email}
              onChange={formik.handleChange}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              sx={styles.input}
              margin="normal"
            />

            <TextField
              fullWidth
              id="phone"
              name="phone"
              label="Phone Number"
              variant="outlined"
              value={formik.values.phone}
              onChange={formik.handleChange}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}
              sx={styles.input}
              margin="normal"
            />

            <TextField
              fullWidth
              id="apartment"
              name="apartment"
              label="Apartment Number"
              variant="outlined"
              value={formik.values.apartment}
              onChange={formik.handleChange}
              error={formik.touched.apartment && Boolean(formik.errors.apartment)}
              helperText={formik.touched.apartment && formik.errors.apartment}
              sx={styles.input}
              margin="normal"
            />

            <TextField
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              value={formik.values.password}
              onChange={formik.handleChange}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              sx={styles.input}
              margin="normal"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: "text.secondary" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={styles.button}
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? "Registering..." : "Register"}
            </Button>

            <Box sx={styles.footer}>
              <Typography variant="body2">
                Already have an account?{" "}
                <Link to="/user-login">Login</Link>
              </Typography>
            </Box>
          </form>
        </Box>
      </Fade>
    </Container>
  );
};

export default Register;
