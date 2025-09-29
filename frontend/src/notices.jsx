import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  Typography,
  CircularProgress,
  Button
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Notice = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('http://localhost:5000/api/notices');
      setNotices(data);
      toast.success('Notices loaded successfully');
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      toast.error(`Failed to load notices: ${err.response?.data?.error || err.message}`);
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: 'linear-gradient(135deg, #f3e8ff, #e0d4f7)',
          fontFamily: "'Segoe UI', sans-serif"
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          padding: 4,
          background: 'linear-gradient(135deg, #f3e8ff, #e0d4f7)',
          minHeight: '100vh',
          fontFamily: "'Segoe UI', sans-serif"
        }}
      >
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: '800px',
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
          <Link to="/user-homepage" style={{ marginRight: '15px', color: '#333' }}>
            <ArrowBack />
          </Link>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: '#333' }}>
            Notice Board
          </Typography>
        </Box>

        <List>
          {notices.length > 0 ? (
            notices.map((notice) => (
              <ListItem
                key={notice.id}
                divider
                sx={{
                  alignItems: 'flex-start',
                  paddingY: 2
                }}
              >
                <ListItemText
                  primary={
                    <Typography variant="subtitle1" fontWeight="bold" color="#333">
                      {/*{notice.title}*/}
                    </Typography>
                  }
                  secondary={
                    <>
                      <Typography component="span" display="block" color="text.primary">
                        {notice.message}
                      </Typography>
                      <Typography
                        component="span"
                        variant="caption"
                        color="text.secondary"
                      >
                        Posted: {notice.created_at}
                      </Typography>
                    </>
                  }
                />
              </ListItem>
            ))
          ) : (
            <Typography variant="body1" color="text.secondary">
              No notices available
            </Typography>
          )}
        </List>
      </Paper>
    </Box>
  );
};

export default Notice;
