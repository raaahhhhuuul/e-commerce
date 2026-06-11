import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  AppBar,
  Toolbar,
  IconButton
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  Person,
  Email,
  Phone,
  AdminPanelSettings,
  Analytics,
  Logout
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';

interface AnalyticsProfilePageProps {
  onBack: () => void;
  onLogout: () => void;
}

const AnalyticsProfilePage: React.FC<AnalyticsProfilePageProps> = ({ onBack, onLogout }) => {
  const { currentUser, updateProfile } = useUser();
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || ''
  });

  useEffect(() => {
    if (currentUser) {
      setProfileForm({
        name: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone
      });
    }
  }, [currentUser]);

  const handleSaveProfile = () => {
    updateProfile(profileForm);
    setEditDialogOpen(false);
  };

  const handleLogout = () => {
    onLogout();
  };

  if (!currentUser) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5">Please log in to view your profile</Typography>
        <Button onClick={onBack} sx={{ mt: 2 }}>Go Back</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Header */}
      <AppBar 
        position="sticky" 
        sx={{ 
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          color: '#333'
        }}
      >
        <Toolbar>
          <IconButton onClick={onBack} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Admin Profile
          </Typography>

          <Button
            onClick={handleLogout}
            startIcon={<Logout />}
            sx={{
              color: '#667eea',
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4} justifyContent="center">
          {/* Profile Information */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card
                sx={{
                  p: 4,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                  textAlign: 'center'
                }}
              >
                <Avatar
                  sx={{
                    width: 120,
                    height: 120,
                    mx: 'auto',
                    mb: 3,
                    background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
                    fontSize: '3rem'
                  }}
                >
                  {currentUser.name.charAt(0).toUpperCase()}
                </Avatar>

                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                  {currentUser.name}
                </Typography>

                <Chip 
                  icon={<AdminPanelSettings />}
                  label="Administrator"
                  sx={{ 
                    mb: 4,
                    background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '1rem',
                    px: 2,
                    py: 1
                  }} 
                />

                <Button
                  variant="contained"
                  size="large"
                  startIcon={<Edit />}
                  onClick={() => setEditDialogOpen(true)}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 2,
                    px: 4,
                    py: 1.5
                  }}
                >
                  Edit Profile
                </Button>
              </Card>
            </motion.div>
          </Grid>

          {/* Profile Details */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Contact Information */}
              <Card
                sx={{
                  p: 3,
                  mb: 3,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              >
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                  <Person sx={{ mr: 1 }} />
                  Contact Information
                </Typography>

                <List>
                  <ListItem>
                    <ListItemIcon>
                      <Email sx={{ color: '#667eea' }} />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Email Address" 
                      secondary={currentUser.email}
                      secondaryTypographyProps={{ sx: { fontSize: '1.1rem', fontWeight: 500 } }}
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <Phone sx={{ color: '#667eea' }} />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Phone Number" 
                      secondary={currentUser.phone}
                      secondaryTypographyProps={{ sx: { fontSize: '1.1rem', fontWeight: 500 } }}
                    />
                  </ListItem>
                </List>
              </Card>

              {/* Admin Privileges */}
              <Card
                sx={{
                  p: 3,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              >
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                  <Analytics sx={{ mr: 1 }} />
                  Admin Privileges
                </Typography>

                <List>
                  <ListItem>
                    <ListItemText 
                      primary="Analytics Dashboard Access"
                      secondary="Full access to all analytics and reporting features"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Data Management"
                      secondary="View and manage all platform data and metrics"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="System Administration"
                      secondary="Configure system settings and user management"
                    />
                  </ListItem>
                </List>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Edit Profile Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600, fontSize: '1.5rem' }}>
          Edit Admin Profile
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Full Name"
            value={profileForm.name}
            onChange={(e) => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={profileForm.email}
            onChange={(e) => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Phone Number"
            value={profileForm.phone}
            onChange={(e) => setProfileForm(prev => ({ ...prev, phone: e.target.value }))}
            margin="normal"
            variant="outlined"
            placeholder="+1 (555) 123-4567"
          />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setEditDialogOpen(false)}
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSaveProfile} 
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AnalyticsProfilePage;
