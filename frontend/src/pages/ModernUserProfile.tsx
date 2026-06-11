import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Switch,
  FormControlLabel,
  LinearProgress,
  Badge,
  AppBar,
  Toolbar
} from '@mui/material';
import {
  ArrowBack,
  ShoppingBag,
  Security,
  Diamond,
  LocationOn,
  Payment,
  Favorite,
  Person,
  Verified,
  Star,
  LocalShipping,
  CreditCard,
  Shield,
  Notifications,
  Lock,
  Home,
  Work,
  Add,
  Edit,
  Delete,
  Logout,
  TrendingUp,
  CardGiftcard,
  AccountBalance,
  Phone,
  Email
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';

interface ModernUserProfileProps {
  onBack: () => void;
  onLogout: () => void;
}

const ModernUserProfile: React.FC<ModernUserProfileProps> = ({ onBack, onLogout }) => {
  const { currentUser, getOrderHistory } = useUser();
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true
  });

  if (!currentUser) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5">Please log in to view your profile</Typography>
        <Button onClick={onBack} sx={{ mt: 2 }}>Go Back</Button>
      </Box>
    );
  }

  const orders = getOrderHistory(currentUser.id);
  const recentOrders = orders.slice(0, 3);

  const profileSections = [
    {
      title: 'Your Orders',
      icon: ShoppingBag,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      count: orders.length,
      description: 'Track your purchases'
    },
    {
      title: 'Login & Security',
      icon: Security,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      count: 3,
      description: 'Manage account security'
    },
    {
      title: 'Premium Member',
      icon: Diamond,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      count: 'Gold',
      description: 'Membership benefits'
    },
    {
      title: 'Your Addresses',
      icon: LocationOn,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      count: currentUser.addresses.length,
      description: 'Manage delivery addresses'
    },
    {
      title: 'Payment Options',
      icon: Payment,
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      count: 2,
      description: 'Cards and payment methods'
    },
    {
      title: 'Your Wishlist',
      icon: Favorite,
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      count: 12,
      description: 'Saved items you love'
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Header */}
      <AppBar 
        position="sticky" 
        sx={{ 
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          color: '#0f3443'
        }}
      >
        <Toolbar>
          <IconButton onClick={onBack} sx={{ mr: 2, color: '#34e89e' }}>
            <ArrowBack />
          </IconButton>
          
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Your Account
          </Typography>

          <Button
            onClick={onLogout}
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

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card
            sx={{
              mb: 4,
              p: 4,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: 4,
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
                  fontSize: '2rem',
                  fontWeight: 600
                }}
              >
                {currentUser.name.charAt(0).toUpperCase()}
              </Avatar>
              
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#0f3443' }}>
                    {currentUser.name}
                  </Typography>
                  <Verified sx={{ color: '#34e89e', fontSize: 28 }} />
                </Box>
                
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
                  Member since January 2024 • Premium Customer
                </Typography>
                
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Chip 
                    icon={<Star />}
                    label="Gold Member"
                    sx={{ 
                      background: 'linear-gradient(135deg, #ffd700 0%, #ffb347 100%)',
                      color: 'white',
                      fontWeight: 600
                    }} 
                  />
                  <Chip 
                    icon={<Shield />}
                    label="Verified Account"
                    sx={{ 
                      background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
                      color: 'white',
                      fontWeight: 600
                    }} 
                  />
                </Box>
              </Box>
              
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#34e89e' }}>
                  ₹{orders.reduce((sum, order) => sum + order.totalAmount, 0).toFixed(2)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Spent
                </Typography>
              </Box>
            </Box>
          </Card>
        </motion.div>

        {/* Main Sections Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {profileSections.map((section, index) => (
            <Grid item xs={12} sm={6} md={4} key={section.title}>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: 3,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 30px 60px rgba(0,0,0,0.2)',
                      transform: 'translateY(-5px)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 3, textAlign: 'center' }}>
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: section.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 2,
                        boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
                      }}
                    >
                      <section.icon sx={{ color: 'white', fontSize: 28 }} />
                    </Box>
                    
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: '#0f3443' }}>
                      {section.title}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {section.description}
                    </Typography>
                    
                    <Chip 
                      label={section.count}
                      sx={{ 
                        background: section.gradient,
                        color: 'white',
                        fontWeight: 600
                      }} 
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Recent Orders Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Card
            sx={{
              mb: 4,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: 3,
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2
                  }}
                >
                  <ShoppingBag sx={{ color: 'white', fontSize: 20 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#0f3443' }}>
                  Recent Orders ({orders.length})
                </Typography>
              </Box>

              {recentOrders.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <ShoppingBag sx={{ fontSize: 60, color: 'rgba(52, 232, 158, 0.3)', mb: 2 }} />
                  <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    No orders yet. Start shopping to see your order history!
                  </Typography>
                </Box>
              ) : (
                <List sx={{ p: 0 }}>
                  {recentOrders.map((order, index) => (
                    <ListItem
                      key={order.id}
                      sx={{
                        border: '1px solid rgba(52, 232, 158, 0.2)',
                        borderRadius: 2,
                        mb: 2,
                        background: 'rgba(52, 232, 158, 0.05)',
                        '&:hover': {
                          background: 'rgba(52, 232, 158, 0.1)'
                        }
                      }}
                    >
                      <ListItemIcon>
                        <LocalShipping sx={{ color: '#34e89e' }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                              Order #{order.id}
                            </Typography>
                            <Chip 
                              label={order.status.toUpperCase()}
                              color={order.status === 'delivered' ? 'success' : 'primary'}
                              size="small"
                            />
                          </Box>
                        }
                        secondary={
                          <Box sx={{ mt: 1 }}>
                            <Typography variant="body2" color="text.secondary">
                              {new Date(order.date).toLocaleDateString()} • {order.items.length} items
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#34e89e' }}>
                              Total: ₹{order.totalAmount.toFixed(2)}
                            </Typography>
                          </Box>
                        }
                      />
                      <Button variant="outlined" size="small" sx={{ borderColor: '#34e89e', color: '#34e89e' }}>
                        View Details
                      </Button>
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <Card
            sx={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: 3,
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2
                  }}
                >
                  <Notifications sx={{ color: 'white', fontSize: 20 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#0f3443' }}>
                  Quick Settings
                </Typography>
              </Box>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={4}>
                  <FormControlLabel
                    control={
                      <Switch 
                        checked={notifications.email}
                        onChange={(e) => setNotifications(prev => ({ ...prev, email: e.target.checked }))}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': {
                            color: '#34e89e'
                          },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: '#34e89e'
                          }
                        }}
                      />
                    }
                    label="Email Notifications"
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <FormControlLabel
                    control={
                      <Switch 
                        checked={notifications.sms}
                        onChange={(e) => setNotifications(prev => ({ ...prev, sms: e.target.checked }))}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': {
                            color: '#34e89e'
                          },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: '#34e89e'
                          }
                        }}
                      />
                    }
                    label="SMS Alerts"
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <FormControlLabel
                    control={
                      <Switch 
                        checked={notifications.push}
                        onChange={(e) => setNotifications(prev => ({ ...prev, push: e.target.checked }))}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': {
                            color: '#34e89e'
                          },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: '#34e89e'
                          }
                        }}
                      />
                    }
                    label="Push Notifications"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
};

export default ModernUserProfile;
