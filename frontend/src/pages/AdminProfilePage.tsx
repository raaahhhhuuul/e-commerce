import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Avatar,
  Chip,
  AppBar,
  Toolbar,
  IconButton
} from '@mui/material';
import {
  ArrowBack,
  AdminPanelSettings,
  Logout
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';

interface AdminProfilePageProps {
  onBack: () => void;
  onLogout: () => void;
}

const AdminProfilePage: React.FC<AdminProfilePageProps> = ({ onBack, onLogout }) => {
  const { currentUser } = useUser();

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
    <Box sx={{ minHeight: '100vh', background: '#ffffff' }}>
      {/* Header */}
      <AppBar 
        position="sticky" 
        sx={{ 
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(52, 232, 158, 0.1)',
          color: '#0f3443'
        }}
      >
        <Toolbar>
          <IconButton onClick={onBack} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Administrator Profile
          </Typography>

          <Button
            onClick={handleLogout}
            startIcon={<Logout />}
            sx={{
              color: '#34e89e',
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box
            sx={{
              p: 6,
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
                background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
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
              label="System Administrator"
              sx={{ 
                mb: 6,
                background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
                color: 'white',
                fontWeight: 600,
                fontSize: '1rem',
                px: 2,
                py: 1
              }} 
            />

            <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
              You are logged in as an administrator with full system access.
            </Typography>

            <Button
              variant="contained"
              size="large"
              startIcon={<Logout />}
              onClick={handleLogout}
              sx={{
                background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: 2,
                px: 6,
                py: 2,
                fontSize: '1.1rem'
              }}
            >
              Logout
            </Button>
          </Box>
        </motion.div>
      </Container>

    </Box>
  );
};

export default AdminProfilePage;
