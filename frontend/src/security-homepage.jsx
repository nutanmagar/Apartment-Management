import { useState } from 'react';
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
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Grid
} from '@mui/material';
import {
  People,
  Assignment,
  LocalPolice,
  ContactEmergency,
  Notifications,
  Search,
  Add,
  CheckCircle,
  Close
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const SecurityDashboard = () => {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [openNewEntry, setOpenNewEntry] = useState(false);
  const [visitorLogs, setVisitorLogs] = useState([
    { id: 1, name: 'Aman', contact: '7304277101', resident_id: 1, entryTime: '2025-04-24 15:03:12' },
    { id: 2, name: 'Rahul', contact: '2743659104', resident_id: 1, entryTime: '2025-04-24 15:16:29' },
    { id: 3, name: 'Miya', contact: '4563682048', resident_id: 1, entryTime: '2025-04-24 17:59:07' },
    { id: 4, name: 'Aarya', contact: '2366821904', resident_id: 1, entryTime: '2025-04-26 17:03:05' },
    { id: 5, name: 'Sam', contact: '2366823457', resident_id: 1, entryTime: '2025-04-26 19:00:08'},
    { id: 6, name: 'Nutan', contact: '4572580156', resident_id: 1, entryTime: '2025-04-26 19:54:40' },
    { id: 7, name: 'Aleena', contact: '2478589479', resident_id: 1, entryTime: '2025-04-28 08:20:13' },
    { id: 8, name: 'Raj', contact: '2346729847', resident_id: 1, entryTime: '2025-04-28 09:00:00' }
  ]);

  const [newVisitor, setNewVisitor] = useState({
    name: '',
    contact: '',
    visiting: '',
    entryTime: new Date().toISOString().slice(0, 16),
    exitTime: null
  });

  const residents = [
    { id: 1, name: 'Mr.Ajith Singh', apartment: '2-102', phone: '7634552107' },
    { id: 2, name: 'Mr.Shyam Bhosale', apartment: '1-102', phone: '8765432109' },
    { id: 3, name: 'Mr.Aditya Mahajan', apartment: '1-103', phone: '7312457729' },
    { id: 4, name: 'Mrs.Sangeeta Tiwari', apartment: '2-103', phone: '8765420331' },
    { id: 5, name: 'Mr.Thomas Jose', apartment: '2-104', phone: '8762481009' },
    { id: 6, name: 'Mr.Abhijeet Singh', apartment: '3-122', phone: '6542432109' },
    { id: 7, name: 'Mrs.Anjali Mehta', apartment: '6-402', phone: '1265412346' }
  ];

  const emergencyContacts = [
    { id: 1, name: 'Police Control Room', number: '100' },
    { id: 2, name: 'Ambulance', number: '108' },
    { id: 3, name: 'Building Manager', number: '9876543210' },
    { id: 4, name: 'Fire Station', number: '101' }
  ];

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const markExit = (id) => {
    const now = new Date();
    const formattedTime = now.toISOString().replace('T', ' ').substring(0, 16);
    setVisitorLogs(visitorLogs.map(log => 
      log.id === id 
        ? { ...log, exitTime: formattedTime, status: 'completed' } 
        : log
    ));
  };

  const handleLogout = () => {
    navigate('/security-login');
  };

  const handleNewEntryOpen = () => {
    setOpenNewEntry(true);
  };

  const handleNewEntryClose = () => {
    setOpenNewEntry(false);
    setNewVisitor({
      name: '',
      contact: '',
      visiting: '',
      entryTime: new Date().toISOString().slice(0, 16),
      exitTime: null
    });
  };

  const handleNewVisitorChange = (e) => {
    const { name, value } = e.target;
    setNewVisitor(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitNewVisitor = () => {
    const entryDate = new Date(newVisitor.entryTime);
    const formattedEntryTime = entryDate.toISOString().replace('T', ' ').substring(0, 16);
  
    const newEntry = {
      id: visitorLogs.length + 1,
      name: newVisitor.name,
      contact: newVisitor.contact,
      visiting: newVisitor.visiting,
      entryTime: formattedEntryTime,
      exitTime: '',
      status: 'active'
    };
  
    setVisitorLogs([...visitorLogs, newEntry]);
    handleNewEntryClose();
  };  

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return '';
    const date = new Date(dateTimeString);
    return date.toLocaleString();
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <Paper sx={{ 
        width: 240, 
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        bgcolor: 'white'
      }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar sx={{ 
              mr: 2, 
              background: 'linear-gradient(45deg, #dc3545 30%, #e4606d 90%)' 
            }}>
              <LocalPolice />
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>Security Portal</Typography>
          </Box>

          <Tabs
  orientation="vertical"
  value={tabValue}
  onChange={handleTabChange}
  sx={{ borderRight: 1, borderColor: 'divider' }}
  TabIndicatorProps={{
    sx: {
      backgroundColor: '#e4606d' // active tab line color
    }
  }}
>
  <Tab
    icon={<People />}
    iconPosition="start"
    label="Resident Details"
    sx={{
      '&.Mui-selected': {
        color: '#e4606d', // selected tab text color
      },
      '&:hover': {
        color: '#e4606d', // hover text color
      }
    }}
  />
  <Tab
    icon={<Assignment />}
    iconPosition="start"
    label="Visitor Logs"
    sx={{
      '&.Mui-selected': {
        color: '#e4606d',
      },
      '&:hover': {
        color: '#e4606d',
      }
    }}
  />
  <Tab
    icon={<ContactEmergency />}
    iconPosition="start"
    label="Emergency Contacts"
    sx={{
      '&.Mui-selected': {
        color: '#e4606d',
      },
      '&:hover': {
        color: '#e4606d',
      }
    }}
  />
</Tabs>


        </Box>

        <Button 
          variant="contained" 
          onClick={handleLogout}
          sx={{
            background: 'linear-gradient(45deg, #dc3545 30%, #e4606d 90%)',
            color: 'white',
            '&:hover': { background: 'linear-gradient(45deg, #c82333 30%, #bd2130 90%)' }
          }}
        >
          Logout
        </Button>
      </Paper>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mb: 3
        }}>
          <Typography variant="h4" fontWeight={600}>
  {['Resident Details', 'Visitor Logs', 'Emergency Contacts'][tabValue]}
</Typography>

          
          
        </Box>

        {/* Visitor Logs */}
        {tabValue === 1 && (
          <Box>
            <Box sx={{ display: 'flex', mb: 3 }}>
              
                
              
              
              <Button 
                variant="contained" 
                startIcon={<Add />}
                onClick={handleNewEntryOpen}
                sx={{
                  background: 'linear-gradient(45deg, #dc3545 30%, #e4606d 90%)',
                  color: 'white'
                }}
              >
                New Entry
              </Button>
            </Box>

            <TableContainer component={Paper}>
              <Table>
                <TableHead sx={{ bgcolor: '#f5f7fa' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Visitor Name</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Visiting</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Entry Time</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Exit Time</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {visitorLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>{log.name}</TableCell>
                      <TableCell>{log.contact}</TableCell>
                      <TableCell>{log.visiting}</TableCell>
                      <TableCell>{formatDateTime(log.entryTime)}</TableCell>
                      <TableCell>{log.exitTime ? formatDateTime(log.exitTime) : '-'}</TableCell>
                      <TableCell>
                        {log.status === 'active' ? (
                          <Chip label="Active" color="warning" size="small" />
                        ) : (
                          <Chip label="Completed" color="success" size="small" />
                        )}
                      </TableCell>
                      <TableCell>
                        {log.status === 'active' && (
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<CheckCircle />}
                            onClick={() => markExit(log.id)}
                          >
                            Mark Exit
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* Resident Details */}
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
                    sx={{
                      background: 'linear-gradient(45deg, #dc3545 30%, #e4606d 90%)',
                      color: 'white',
                      '&:hover': { background: 'linear-gradient(45deg, #c82333 30%, #bd2130 90%)' }
                    }}
                    onClick={() => resident.name === 'Mr.Ajith Singh' ? navigate('/security-user') : null}
                  >
                    View Details
                  </Button>
                </ListItem>
              ))}
            </List>
          </Paper>
        )}

        {/* Emergency Contacts */}
        {tabValue === 2 && (
          <Box>
            <List sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 2 }}>
              {emergencyContacts.map((contact) => (
                <Paper key={contact.id} elevation={2} sx={{ p: 2 }}>
                  <ListItem>
                    <ListItemText
                      primary={contact.name}
                      secondary={contact.number}
                    />
                    <Button 
                      variant="contained" 
                      size="small"
                      color="error"
                    >
                      Call Now
                    </Button>
                  </ListItem>
                </Paper>
              ))}
            </List>
          </Box>
        )}
      </Box>

      {/* New Visitor Modal */}
      <Dialog open={openNewEntry} onClose={handleNewEntryClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">New Visitor Entry</Typography>
            <IconButton onClick={handleNewEntryClose}>
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Visitor Name"
                name="name"
                value={newVisitor.name}
                onChange={handleNewVisitorChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Contact Number"
                name="contact"
                value={newVisitor.contact}
                onChange={handleNewVisitorChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Visiting Resident</InputLabel>
                <Select
                  label="Visiting Resident"
                  name="visiting"
                  value={newVisitor.visiting}
                  onChange={handleNewVisitorChange}
                  required
                >
                  {residents.map(resident => (
                    <MenuItem key={resident.id} value={`${resident.name}(${resident.apartment})`}>
                      {resident.name} ({resident.apartment})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Entry Time"
                type="datetime-local"
                InputLabelProps={{ shrink: true }}
                name="entryTime"
                value={newVisitor.entryTime}
                onChange={handleNewVisitorChange}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleNewEntryClose}>Cancel</Button>
          <Button 
            onClick={handleSubmitNewVisitor} 
            variant="contained"
            disabled={!newVisitor.name || !newVisitor.contact || !newVisitor.visiting}
            sx={{
              background: 'linear-gradient(45deg, #dc3545 30%, #e4606d 90%)',
              color: 'white'
            }}
          >
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SecurityDashboard;
