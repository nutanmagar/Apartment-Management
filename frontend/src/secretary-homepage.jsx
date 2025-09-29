import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemText,
  TextField,
  Button,
  Avatar,
  Badge,
  IconButton,
  AppBar,
  Toolbar,
  CircularProgress
} from '@mui/material';
import {
  People,
  Announcement,
  Report,
  Mail,
  Notifications,
  AccountCircle,
  Home
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const theme = createTheme({
  palette: {
    primary: {
      main: '#00b894', // Green color for primary
    },
    secondary: {
      main: '#ff9800', // Matching color (orange)
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
});


const SecretaryDashboard = () => {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [noticeInput, setNoticeInput] = useState('');
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [complaints, setComplaints] = useState([
    { id: 1, resident: 'Mr.Tiwari', flatNo: "2-102", text: 'Water leakage', status: 'Pending' },
    { id: 2, resident: 'Abhijeet Singh', flatNo: "3-122", text: 'Elevator not working', status: 'Resolved' },
  ]);

  const residents = [
    { id: 1, name: 'Mr.Ajith Singh', apartment: '2-102', phone: '7634552107' },
    { id: 2, name: 'Mr.Shyam Bhosale', apartment: '1-102', phone: '8765432109' },
    { id: 3, name: 'Mr.Aditya Mahajan', apartment: '1-103', phone: '7312457729' },
    { id: 4, name: 'Mrs.Sangeeta Tiwari', apartment: '2-103', phone: '8765420331' },
    { id: 5, name: 'Mr.Thomas Jose', apartment: '2-104', phone: '8762481009' },
    { id: 6, name: 'Mr.Abhijeet Singh', apartment: '3-122', phone: '6542432109' },
    { id: 7, name: 'Mrs.Anjali Mehta', apartment: '6-402', phone: '1265412346' }
  ];

  const fetchWithRetry = async (url, retries = 3) => {
    try {
      const response = await axios.get(url, {
        timeout: 5000,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache'
        }
      });
      return response;
    } catch (err) {
      if (retries <= 0) throw err;
      await new Promise(res => setTimeout(res, 1000));
      return fetchWithRetry(url, retries - 1);
    }
  };

  const fetchNotices = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchWithRetry(`${API_URL}/api/notices`);
      setNotices(response.data);
    } catch (error) {
      setError(error.message);
      if (error.code === 'ECONNABORTED') {
        toast.error('Backend is not responding. Is the server running?');
      } else if (error.response) {
        toast.error(`Server error: ${error.response.status}`);
      } else if (error.request) {
        toast.error('No response from server - check network connection');
      } else {
        toast.error(`Error: ${error.message}`);
      }
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const postNotice = async () => {
    if (!noticeInput.trim()) {
      toast.warning('Notice cannot be empty!');
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/api/notices`, {
        title: noticeInput,
        message: noticeInput
      }, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 5000
      });

      setNotices([response.data, ...notices]);
      setNoticeInput('');
      toast.success('Notice posted successfully!');
    } catch (error) {
      console.error('Post error:', error);
      toast.error(
        error.response?.data?.message || 
        error.message || 
        'Failed to post notice'
      );
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const updateComplaintStatus = (id, status) => {
    setComplaints(complaints.map(c => 
      c.id === id ? { ...c, status } : c
    ));
    toast.success(`Complaint marked as ${status}!`);
  };

  const handleLogout = () => {
    toast.info('Logging out...');
    setTimeout(() => navigate('/secretary-login'), 1000);
  };

  return (
    <ThemeProvider theme={theme}>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        toastStyle={{
          backgroundColor: '#3f51b5',
          color: 'white',
          borderRadius: '4px',
        }}
        progressStyle={{ background: '#f50057' }}
      />
      
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
        
<Paper sx={{ 
  width: 240, 
  p: 2,
  bgcolor: 'background.paper', // White background
  color: 'text.primary', // Black text
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between'
}}>
  <Box>
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
      <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
        <AccountCircle />
      </Avatar>
      <Typography variant="h6" color="text.primary">Secretary Portal</Typography>
    </Box>

    <Tabs
      orientation="vertical"
      value={tabValue}
      onChange={handleTabChange}
      sx={{ 
        '& .MuiTab-root': { 
          color: 'text.secondary', // normal tab text color
          '&.Mui-selected': { color: 'primary.main' }, // selected tab text color green
        },
        '& .MuiTabs-indicator': { bgcolor: 'primary.main' } // Green underline for selected tab
      }}
    >
      <Tab icon={<People />} iconPosition="start" label="Residents" />
      <Tab icon={<Announcement />} iconPosition="start" label="Notice Board" />
      <Tab icon={<Report />} iconPosition="start" label="Complaints" />
    </Tabs>
  </Box>

  <Button
    variant="contained"
    startIcon={<Mail />}
    onClick={handleLogout}
    sx={{ 
      bgcolor: 'primary.main', 
      color: 'white',
      '&:hover': { bgcolor: 'primary.dark' } 
    }}
  >
    Logout
  </Button>
</Paper>


        {/* Main Content */}
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <AppBar 
            position="static" 
            elevation={0}
            sx={{ bgcolor: 'white', color: 'text.primary', borderBottom: '1px solid rgba(0, 0, 0, 0.12)' }}
          >
            <Toolbar sx={{ justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Home sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" color="primary">Harmony Residences</Typography>
              </Box>
              
            </Toolbar>
          </AppBar>

          <Box sx={{ p: 3, flexGrow: 1 }}>
            <Typography variant="h4" gutterBottom color="primary">
              {['Resident Details', 'Notice Board', 'Complaints'][tabValue]}
            </Typography>

            {tabValue === 0 && (
              <Paper sx={{ p: 2 }}>
                <List>
                  {residents.map((resident) => (
                    <ListItem key={resident.id} divider>
                      <ListItemText
                        primary={resident.name}
                        secondary={`Apartment: ${resident.apartment} | Phone: ${resident.phone}`}
                      />
                      <Button 
                        variant="contained" 
                        size="small"
                        sx={{ bgcolor: 'primary.main', color: 'white', '&:hover': { bgcolor: 'primary.dark' } }}
                        onClick={() => navigate('/user-profile')}
                      >
                        View Details
                      </Button>
                    </ListItem>
                  ))}
                </List>
              </Paper>
            )}

            {tabValue === 1 && (
              <Box>
                <Box sx={{ display: 'flex', mb: 3, alignItems: 'center' }}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    label="New Notice"
                    value={noticeInput}
                    onChange={(e) => setNoticeInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && postNotice()}
                    sx={{ mr: 2 }}
                  />
                  <Button 
                    variant="contained" 
                    onClick={postNotice}
                    disabled={!noticeInput.trim()}
                    sx={{ 
                      bgcolor: 'primary.main', color: 'white',
                      '&:hover': { bgcolor: 'primary.dark' },
                      height: '56px'
                    }}
                  >
                    Post Notice
                  </Button>
                </Box>
                
                {loading ? (
                  <Box display="flex" justifyContent="center" py={4}>
                    <CircularProgress />
                  </Box>
                ) : error ? (
                  <Typography color="error" align="center" py={2}>
                    {error}
                  </Typography>
                ) : (
                  <Paper elevation={3} sx={{ p: 2 }}>
                    <List>
                      {notices.length > 0 ? (
                        notices.map((notice) => (
                          <ListItemText
  primary={
    <Typography variant="subtitle1" fontWeight="medium">
      {/*{notice.title}*/}
    </Typography>
  }
  secondary={
    <>
      <Typography component="span" variant="body2">
       <h3> {notice.message}</h3>
      </Typography>
      <br />
      <Typography variant="caption" color="text.secondary">
        Posted on: {new Date(notice.created_at).toLocaleString()}
      </Typography>
    </>
  }
/>

                          
                        ))
                      ) : (
                        <Typography variant="body1" color="text.secondary" align="center" py={2}>
                          No notices available
                        </Typography>
                      )}
                    </List>
                  </Paper>
                )}
              </Box>
            )}

            {tabValue === 2 && (
              <Paper sx={{ p: 2 }}>
                <List>
                  {complaints.map((complaint) => (
                    <ListItem key={complaint.id} divider>
                      <ListItemText
                        primary={complaint.text}
                        secondary={`From: ${complaint.resident} | Flat No: ${complaint.flatNo} | Status: ${complaint.status}`}
                      />
                      {complaint.status === 'Pending' && (
                        <Button 
                          variant="contained" 
                          size="small"
                          onClick={() => updateComplaintStatus(complaint.id, 'Resolved')}
                          sx={{ bgcolor: 'primary.main',color: 'white', '&:hover': { bgcolor: 'primary.dark' } }}
                        >
                          Mark Resolved
                        </Button>
                      )}
                    </ListItem>
                  ))}
                </List>
              </Paper>
            )}
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default SecretaryDashboard;