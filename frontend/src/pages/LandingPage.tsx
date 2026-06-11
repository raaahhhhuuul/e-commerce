import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Alert,
  Fade,
  Zoom,
  IconButton,
  InputAdornment,
  Chip,
  Paper
} from '@mui/material';
import {
  AdminPanelSettings,
  Person,
  ShoppingCart,
  Analytics,
  TrendingUp,
  Security,
  Visibility,
  VisibilityOff,
  Login,
  Store,
  Dashboard,
  Speed,
  Shield,
  Star,
  ArrowForward,
  Rocket,
  AutoAwesome,
  Bolt
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import EnhancedLogo from '../components/EnhancedLogo';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

interface User {
  name: string;
  email: string;
  type: 'user' | 'admin' | 'seller';
}

interface Credentials {
  email: string;
  password: string;
  type: 'user' | 'admin' | 'seller';
  name: string;
}

const PREDEFINED_USERS: Credentials[] = [
  {
    email: 'admin@datamart.com',
    password: 'admin123',
    type: 'admin',
    name: 'Admin'
  },
  {
    email: 'user@datamart.com',
    password: 'user123',
    type: 'user',
    name: 'John Doe'
  },
  {
    email: 'customer@gmail.com',
    password: 'customer123',
    type: 'user',
    name: 'Jane Smith'
  },
  {
    email: 'seller@datamart.com',
    password: 'seller123',
    type: 'seller',
    name: 'Sarah Wilson'
  }
];

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [welcomeUser, setWelcomeUser] = useState<User | null>(null);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = () => {
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate loading for better UX
    setTimeout(() => {
      // Find matching credentials
      const matchedUser = PREDEFINED_USERS.find(
        user => user.email === formData.email && user.password === formData.password
      );

      if (!matchedUser) {
        setError('Invalid email or password');
        setIsLoading(false);
        return;
      }

    const user: User = {
      name: matchedUser.name,
      email: matchedUser.email,
      type: matchedUser.type
    };

    // Set current user in context
    const userProfile = {
      id: matchedUser.email === 'admin@datamart.com' ? 'admin-1' : 
           matchedUser.email === 'user@datamart.com' ? 'user-1' : 'user-2',
      name: matchedUser.name,
      email: matchedUser.email,
      phone: matchedUser.email === 'admin@datamart.com' ? '+1-555-0100' : 
             matchedUser.email === 'user@datamart.com' ? '+1-555-0101' : '+1-555-0102',
      type: matchedUser.type,
      addresses: matchedUser.type === 'user' ? [
        {
          id: 'addr-default',
          type: 'home' as const,
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA',
          isDefault: true
        }
      ] : [],
      createdAt: new Date()
    };

    // This will be handled by UserContext when it's available
    if (typeof window !== 'undefined') {
      localStorage.setItem('currentUser', JSON.stringify(userProfile));
    }

      setWelcomeUser(user);
      setShowLoginDialog(false);
      setFormData({ email: '', password: '' });
      setError('');
      setIsLoading(false);

      // Redirect after welcome animation with page-specific transitions
      setTimeout(() => {
        // Add transition effects based on user type
        const body = document.body;
        if (user.type === 'admin') {
          body.style.background = 'linear-gradient(135deg, #0f3443 0%, #34e89e 100%)';
          body.style.transition = 'background 1.5s ease-in-out';
          setTimeout(() => onNavigate('dashboard'), 500);
        } else if (user.type === 'seller') {
          body.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)';
          body.style.transition = 'background 1.5s ease-in-out';
          setTimeout(() => onNavigate('seller-dashboard'), 500);
        } else {
          body.style.background = 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)';
          body.style.transition = 'background 1.5s ease-in-out';
          setTimeout(() => onNavigate('ecommerce'), 500);
        }
      }, 3000);
    }, 1500);
  };

  const handleDialogClose = () => {
    if (!isLoading) {
      setShowLoginDialog(false);
      setFormData({ email: '', password: '' });
      setError('');
      setShowPassword(false);
    }
  };

  const handleQuickLogin = (userType: 'admin' | 'user') => {
    const user = PREDEFINED_USERS.find(u => u.type === userType);
    if (user) {
      setFormData({ email: user.email, password: user.password });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleGetStarted = () => {
    setShowLoginDialog(true);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f0fdfa 0%, #ecfeff 50%, #fef3c7 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Enhanced Animated Background */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.15,
          zIndex: 1,
          overflow: 'hidden'
        }}
      >
        {/* Floating Particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              width: Math.random() * 120 + 30,
              height: Math.random() * 120 + 30,
              borderRadius: '50%',
              background: `linear-gradient(135deg, 
                rgba(20, 184, 166, ${Math.random() * 0.3 + 0.1}) 0%, 
                rgba(249, 115, 22, ${Math.random() * 0.2 + 0.1}) 50%,
                rgba(20, 184, 166, ${Math.random() * 0.2 + 0.1}) 100%)`,
              left: `${Math.random() * 120 - 10}%`,
              top: `${Math.random() * 120 - 10}%`,
              filter: 'blur(1px)'
            }}
            animate={{
              y: [0, -Math.random() * 100 - 50, 0],
              x: [0, Math.random() * 60 - 30, 0],
              scale: [1, Math.random() * 0.5 + 1.2, 1],
              rotate: [0, Math.random() * 360, 0],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          />
        ))}
        
        {/* Geometric Shapes */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`geo-${i}`}
            style={{
              position: 'absolute',
              width: Math.random() * 80 + 20,
              height: Math.random() * 80 + 20,
              background: `rgba(20, 184, 166, ${Math.random() * 0.1 + 0.05})`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              clipPath: i % 3 === 0 ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 
                       i % 3 === 1 ? 'polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)' : 
                       'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.6, 0.2]
            }}
            transition={{
              duration: Math.random() * 12 + 8,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 3
            }}
          />
        ))}
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, py: 8 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Box textAlign="center" mb={8}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
              <EnhancedLogo size="large" showText={false} animated={true} />
            </Box>
            <motion.div
              animate={{ 
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 900,
                  background: 'linear-gradient(135deg, #0d9488 0%, #14b8a6 30%, #f97316 70%, #fb923c 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 2,
                  textShadow: '0 4px 20px rgba(13,148,136,0.3)',
                  fontSize: { xs: '3rem', md: '5rem' },
                  letterSpacing: '-0.02em'
                }}
              >
                DataMart
              </Typography>
            </motion.div>
            <Typography
              variant="h4"
              sx={{
                color: '#0f3443',
                fontWeight: 400,
                mb: 2,
                fontSize: { xs: '1.5rem', md: '2rem' }
              }}
            >
              Next-Generation E-commerce & Analytics Platform
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Chip 
                icon={<Speed />} 
                label="Real-time Analytics" 
                sx={{ 
                  background: 'rgba(52,232,158,0.2)', 
                  color: '#0d9488',
                  fontWeight: 600
                }} 
              />
              <Chip 
                icon={<Shield />} 
                label="Enterprise Security" 
                sx={{ 
                  background: 'rgba(249,115,22,0.2)', 
                  color: '#0d9488',
                  fontWeight: 600
                }} 
              />
              <Chip 
                icon={<Star />} 
                label="AI-Powered Insights" 
                sx={{ 
                  background: 'rgba(52,232,158,0.2)', 
                  color: '#0d9488',
                  fontWeight: 600
                }} 
              />
            </Box>
          </Box>
        </motion.div>

        {/* Main Login Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotateY: [0, 5, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  maxWidth: 600,
                  mx: 'auto',
                  p: 6,
                  background: 'rgba(255, 255, 255, 0.98)',
                  backdropFilter: 'blur(25px)',
                  borderRadius: 4,
                  boxShadow: '0 40px 100px rgba(0,0,0,0.4)',
                  border: '2px solid rgba(255,255,255,0.4)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 50px 120px rgba(0,0,0,0.5)',
                    transition: 'all 0.4s ease'
                  }
                }}
              >
                {/* Dynamic Background Elements */}
                <motion.div
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{
                    position: 'absolute',
                    top: -50,
                    right: -50,
                    width: 200,
                    height: 200,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)',
                    zIndex: 0
                  }}
                />
                <motion.div
                  animate={{ 
                    rotate: [360, 0],
                    scale: [1, 1.3, 1],
                    opacity: [0.1, 0.3, 0.1]
                  }}
                  transition={{ 
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{
                    position: 'absolute',
                    bottom: -30,
                    left: -30,
                    width: 150,
                    height: 150,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.15) 0%, rgba(238, 90, 36, 0.15) 100%)',
                    zIndex: 0
                  }}
                />
                
                {/* Floating Sparkles */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={`sparkle-${i}`}
                    animate={{
                      y: [0, -20, 0],
                      x: [0, Math.random() * 40 - 20, 0],
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0]
                    }}
                    transition={{
                      duration: Math.random() * 3 + 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                      ease: "easeInOut"
                    }}
                    style={{
                      position: 'absolute',
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: 'rgba(255, 255, 255, 0.8)',
                      zIndex: 0
                    }}
                  />
                ))}

              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                  <EnhancedLogo size="large" showText={false} animated={true} />
                </Box>
                
                <motion.div
                  animate={{ 
                    scale: [1, 1.02, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Box sx={{ display: 'none' }}>
                    <motion.svg 
                      width="80" 
                      height="80" 
                      viewBox="0 0 32 32" 
                      fill="none"
                      animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <motion.path 
                        d="M8 24C8 24 12 20 16 16C20 12 24 8 24 8C24 8 20 12 16 16C12 20 8 24 8 24Z" 
                        fill="white"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut"
                        }}
                      />
                      <motion.path 
                        d="M16 16C16 16 20 12 24 8C24 8 20 12 16 16C12 20 8 24 8 24C8 24 12 20 16 16Z" 
                        fill="rgba(255,255,255,0.9)"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.9 }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut",
                          delay: 0.3
                        }}
                      />
                      <motion.ellipse 
                        cx="16" 
                        cy="16" 
                        rx="12" 
                        ry="8" 
                        fill="white" 
                        opacity="0.3"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                      <motion.circle 
                        cx="16" 
                        cy="16" 
                        r="14" 
                        stroke="white" 
                        strokeWidth="1.5" 
                        fill="none" 
                        opacity="0.4"
                        animate={{
                          scale: [1, 1.1, 1],
                          opacity: [0.4, 0.7, 0.4]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.5
                        }}
                      />
                    </motion.svg>
                    
                    {/* Orbiting elements */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                      style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%'
                      }}
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.8, 1, 0.8]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <Box
                          sx={{
                            position: 'absolute',
                            top: -10,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: 20,
                            height: 20,
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.9)',
                            boxShadow: '0 0 15px rgba(255,255,255,0.8)'
                          }}
                        />
                      </motion.div>
                    </motion.div>
                    
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%'
                      }}
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.6, 1, 0.6]
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1
                        }}
                      >
                        <Box
                          sx={{
                            position: 'absolute',
                            bottom: -10,
                            right: 10,
                            width: 15,
                            height: 15,
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.7)',
                            boxShadow: '0 0 10px rgba(255,255,255,0.6)'
                          }}
                        />
                      </motion.div>
                    </motion.div>
                    
                    {/* Pulsing ring effect */}
                    <motion.div
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0, 0.5, 0]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeOut"
                      }}
                      style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        border: '3px solid white'
                      }}
                    />
                  </Box>
                </motion.div>
                
                <Typography 
                  variant="h2" 
                  sx={{ 
                    fontWeight: 900, 
                    mb: 2, 
                    color: '#333',
                    background: 'linear-gradient(135deg, #0d9488 0%, #f97316 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Welcome to DataMart
                </Typography>
                
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: '#666', 
                    mb: 4, 
                    lineHeight: 1.6,
                    fontWeight: 400
                  }}
                >
                  Your unified platform for e-commerce and analytics.
                  <br />
                  Sign in to access your personalized experience.
                </Typography>

                <motion.div
                  whileHover={{ 
                    scale: 1.02,
                    y: -2
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    fullWidth
                    onClick={handleGetStarted}
                    startIcon={<Login />}
                    sx={{
                      background: 'linear-gradient(135deg, #14b8a6 0%, #f97316 100%)',
                      color: 'white',
                      borderRadius: 3,
                      py: 2.5,
                      fontSize: '1.3rem',
                      fontWeight: 700,
                      textTransform: 'none',
                      boxShadow: '0 15px 35px rgba(20, 184, 166, 0.4)',
                      mb: 3,
                      position: 'relative',
                      overflow: 'hidden',
                      '&:before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: '-100%',
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                        transition: 'left 0.6s ease'
                      },
                      '&:hover': {
                        boxShadow: '0 25px 60px rgba(20, 184, 166, 0.6)',
                        background: 'linear-gradient(135deg, #0d9488 0%, #ea580c 100%)',
                        '&:before': {
                          left: '100%'
                        }
                      }
                    }}
                  >
                    Sign In to DataMart
                  </Button>
                </motion.div>

                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  Demo Accounts Available:
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={4}>
                    <motion.div
                      whileHover={{ 
                        scale: 1.05,
                        y: -5,
                        rotateY: 5
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Box
                        sx={{
                          p: 2,
                          border: '2px solid rgba(20, 184, 166, 0.3)',
                          borderRadius: 3,
                          textAlign: 'center',
                          background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.08) 0%, rgba(249, 115, 22, 0.08) 100%)',
                          cursor: 'pointer',
                          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                          position: 'relative',
                          overflow: 'hidden',
                          '&:before': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'linear-gradient(45deg, transparent 30%, rgba(20, 184, 166, 0.1) 50%, transparent 70%)',
                            transform: 'translateX(-100%)',
                            transition: 'transform 0.6s ease'
                          },
                          '&:hover': {
                            borderColor: 'rgba(20, 184, 166, 0.6)',
                            background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.15) 0%, rgba(249, 115, 22, 0.15) 100%)',
                            boxShadow: '0 10px 30px rgba(20, 184, 166, 0.3)',
                            '&:before': {
                              transform: 'translateX(100%)'
                            }
                          }
                        }}
                        onClick={() => {
                          setFormData({ email: 'user@datamart.com', password: 'user123' });
                          setShowLoginDialog(true);
                        }}
                      >
                        <motion.div
                          animate={{ 
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ 
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <Person sx={{ color: '#14b8a6', mb: 1, fontSize: 32 }} />
                        </motion.div>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: '#14b8a6', mb: 0.5 }}>
                          Customer Portal
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          E-commerce Experience
                        </Typography>
                      </Box>
                    </motion.div>
                  </Grid>
                  
                  <Grid item xs={12} sm={4}>
                    <motion.div
                      whileHover={{ 
                        scale: 1.05,
                        y: -5,
                        rotateY: -5
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Box
                        sx={{
                          p: 2,
                          border: '2px solid rgba(13, 148, 136, 0.3)',
                          borderRadius: 3,
                          textAlign: 'center',
                          background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.08) 0%, rgba(20, 184, 166, 0.08) 100%)',
                          cursor: 'pointer',
                          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                          position: 'relative',
                          overflow: 'hidden',
                          '&:before': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'linear-gradient(45deg, transparent 30%, rgba(13, 148, 136, 0.1) 50%, transparent 70%)',
                            transform: 'translateX(-100%)',
                            transition: 'transform 0.6s ease'
                          },
                          '&:hover': {
                            borderColor: 'rgba(13, 148, 136, 0.6)',
                            background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.15) 0%, rgba(20, 184, 166, 0.15) 100%)',
                            boxShadow: '0 10px 30px rgba(13, 148, 136, 0.3)',
                            '&:before': {
                              transform: 'translateX(100%)'
                            }
                          }
                        }}
                        onClick={() => {
                          setFormData({ email: 'admin@datamart.com', password: 'admin123' });
                          setShowLoginDialog(true);
                        }}
                      >
                        <motion.div
                          animate={{ 
                            rotate: [0, -10, 10, 0],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ 
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 2
                          }}
                        >
                          <AdminPanelSettings sx={{ color: '#0d9488', mb: 1, fontSize: 32 }} />
                        </motion.div>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: '#0d9488', mb: 0.5 }}>
                          Admin Dashboard
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          Analytics & Management
                        </Typography>
                      </Box>
                    </motion.div>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <motion.div
                      whileHover={{ 
                        scale: 1.05,
                        y: -5,
                        rotateY: 5
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Box
                        sx={{
                          p: 2,
                          border: '2px solid rgba(255, 152, 0, 0.3)',
                          borderRadius: 3,
                          textAlign: 'center',
                          background: 'linear-gradient(135deg, rgba(255, 152, 0, 0.08) 0%, rgba(255, 193, 7, 0.08) 100%)',
                          cursor: 'pointer',
                          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                          position: 'relative',
                          overflow: 'hidden',
                          '&:before': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'linear-gradient(45deg, transparent 30%, rgba(255, 152, 0, 0.1) 50%, transparent 70%)',
                            transform: 'translateX(-100%)',
                            transition: 'transform 0.6s ease'
                          },
                          '&:hover': {
                            borderColor: 'rgba(255, 152, 0, 0.6)',
                            background: 'linear-gradient(135deg, rgba(255, 152, 0, 0.15) 0%, rgba(255, 193, 7, 0.15) 100%)',
                            boxShadow: '0 10px 30px rgba(255, 152, 0, 0.3)',
                            '&:before': {
                              transform: 'translateX(100%)'
                            }
                          }
                        }}
                        onClick={() => {
                          setFormData({ email: 'seller@datamart.com', password: 'seller123' });
                          setShowLoginDialog(true);
                        }}
                      >
                        <motion.div
                          animate={{ 
                            rotate: [0, 15, -15, 0],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ 
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1
                          }}
                        >
                          <Store sx={{ color: '#ff9800', mb: 1, fontSize: 32 }} />
                        </motion.div>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: '#ff9800', mb: 0.5 }}>
                          Seller Dashboard
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          Manage Products & Sales
                        </Typography>
                      </Box>
                    </motion.div>
                  </Grid>
                </Grid>
              </Box>
              </Paper>
            </motion.div>
          </Box>
        </motion.div>

        {/* Credentials Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h5"
              sx={{
                color: '#0f3443',
                fontWeight: 600,
                mb: 3
              }}
            >
              Demo Credentials
            </Typography>
            
            <Grid container spacing={3} justifyContent="center">
              <Grid item xs={12} sm={6} md={4}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Box
                    sx={{
                      p: 3,
                      background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.15) 0%, rgba(20, 184, 166, 0.25) 100%)',
                      borderRadius: 3,
                      backdropFilter: 'blur(20px)',
                      border: '2px solid rgba(20, 184, 166, 0.4)',
                      boxShadow: '0 8px 32px rgba(13, 148, 136, 0.2)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 12px 48px rgba(13, 148, 136, 0.4)',
                        border: '2px solid rgba(20, 184, 166, 0.6)'
                      }
                    }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <AdminPanelSettings sx={{ color: '#0d9488', mb: 2, fontSize: 48 }} />
                    </motion.div>
                  <Typography variant="h6" sx={{ color: '#0d9488', mb: 2, fontWeight: 600 }}>
                    Admin Access
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(13,148,136,0.8)', mb: 1 }}>
                    Email: admin@datamart.com
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(13,148,136,0.8)' }}>
                    Password: admin123
                  </Typography>
                </Box>
                </motion.div>
              </Grid>
              
              <Grid item xs={12} sm={6} md={4}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Box
                    sx={{
                      p: 3,
                      background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.15) 0%, rgba(52, 211, 153, 0.25) 100%)',
                      borderRadius: 3,
                      backdropFilter: 'blur(20px)',
                      border: '2px solid rgba(20, 184, 166, 0.4)',
                      boxShadow: '0 8px 32px rgba(20, 184, 166, 0.2)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 12px 48px rgba(20, 184, 166, 0.4)',
                        border: '2px solid rgba(52, 211, 153, 0.6)'
                      }
                    }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Person sx={{ color: '#14b8a6', mb: 2, fontSize: 48 }} />
                    </motion.div>
                  <Typography variant="h6" sx={{ color: '#0d9488', mb: 2, fontWeight: 600 }}>
                    User Access
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(13,148,136,0.8)', mb: 1 }}>
                    Email: user@datamart.com
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(13,148,136,0.8)' }}>
                    Password: user123
                  </Typography>
                </Box>
                </motion.div>
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Box
                    sx={{
                      p: 3,
                      background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.15) 0%, rgba(251, 146, 60, 0.25) 100%)',
                      borderRadius: 3,
                      backdropFilter: 'blur(20px)',
                      border: '2px solid rgba(249, 115, 22, 0.4)',
                      boxShadow: '0 8px 32px rgba(249, 115, 22, 0.2)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 12px 48px rgba(249, 115, 22, 0.4)',
                        border: '2px solid rgba(251, 146, 60, 0.6)'
                      }
                    }}
                  >
                    <motion.div
                      animate={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Store sx={{ color: '#f97316', mb: 2, fontSize: 48 }} />
                    </motion.div>
                  <Typography variant="h6" sx={{ color: '#0d9488', mb: 2, fontWeight: 600 }}>
                    Seller Access
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(13,148,136,0.8)', mb: 1 }}>
                    Email: seller@datamart.com
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(249,115,22,0.8)' }}>
                    Password: seller123
                  </Typography>
                </Box>
                </motion.div>
              </Grid>
            </Grid>
          </Box>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Box mt={8} textAlign="center">
            <Typography
              variant="h4"
              sx={{
                color: 'white',
                fontWeight: 600,
                mb: 4
              }}
            >
              Why Choose DataMart?
            </Typography>
            
            <Grid container spacing={3} justifyContent="center">
              {[
                { icon: <TrendingUp />, title: 'Real-time Analytics', desc: 'Live data processing and insights' },
                { icon: <ShoppingCart />, title: 'Complete E-commerce', desc: 'Full-featured online store' },
                { icon: <Security />, title: 'Secure Platform', desc: 'Enterprise-grade security' }
              ].map((feature, index) => (
                <Grid item xs={12} sm={4} key={index}>
                  <Box
                    sx={{
                      p: 3,
                      background: 'rgba(52, 232, 158, 0.1)',
                      borderRadius: 3,
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(52, 232, 158, 0.2)'
                    }}
                  >
                    <Box sx={{ color: '#34e89e', mb: 2 }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" sx={{ color: '#0f3443', mb: 1 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(15,52,67,0.8)' }}>
                      {feature.desc}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </motion.div>
      </Container>

      {/* Login Dialog */}
      <Dialog
        open={showLoginDialog}
        onClose={handleDialogClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)'
          }
        }}
      >
        <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
            <Security sx={{ fontSize: 40, color: '#667eea', mr: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Sign In to DataMart
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ pb: 1 }}>
          {error && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            </motion.div>
          )}

          <TextField
            fullWidth
            label="Email Address"
            type="email"
            variant="outlined"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            disabled={isLoading}
            sx={{ 
              mb: 3,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2
              }
            }}
            placeholder="Enter your email address"
          />

          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            variant="outlined"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            disabled={isLoading}
            sx={{ 
              mb: 3,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2
              }
            }}
            placeholder="Enter your password"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    disabled={isLoading}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />

        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Box sx={{ width: '100%' }}>
            <Button
              fullWidth
              variant="contained"
              onClick={handleSignIn}
              disabled={isLoading}
              sx={{
                background: isLoading ? 'rgba(0,0,0,0.12)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: 2,
                py: 2,
                mb: 2,
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '1.1rem',
                '&:hover': {
                  background: isLoading ? 'rgba(0,0,0,0.12)' : 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)'
                }
              }}
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Security sx={{ mr: 1 }} />
                </motion.div>
              ) : (
                'Sign In'
              )}
              {isLoading && ' Authenticating...'}
            </Button>
            
            <Button
              fullWidth
              variant="text"
              onClick={handleDialogClose}
              disabled={isLoading}
              sx={{
                textTransform: 'none',
                color: 'text.secondary'
              }}
            >
              Cancel
            </Button>
          </Box>
        </DialogActions>
      </Dialog>

      {/* Welcome Animation */}
      <AnimatePresence>
        {welcomeUser && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0, 0, 0, 0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 9999
            }}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: '3rem',
                borderRadius: '20px',
                textAlign: 'center',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
              }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, ease: "easeInOut" }}
              >
                {welcomeUser.type === 'admin' ? (
                  <AdminPanelSettings sx={{ fontSize: 80, color: 'white', mb: 2 }} />
                ) : welcomeUser.type === 'seller' ? (
                  <Store sx={{ fontSize: 80, color: 'white', mb: 2 }} />
                ) : (
                  <Person sx={{ fontSize: 80, color: 'white', mb: 2 }} />
                )}
              </motion.div>
              
              <Typography
                variant="h3"
                sx={{
                  color: 'white',
                  fontWeight: 700,
                  mb: 1
                }}
              >
                Welcome {welcomeUser.type === 'admin' ? 'Admin' : welcomeUser.type === 'seller' ? 'Seller' : welcomeUser.name}!
              </Typography>
              
              <Typography
                variant="h6"
                sx={{
                  color: 'rgba(255,255,255,0.9)',
                  fontWeight: 300
                }}
              >
                Redirecting to your {welcomeUser.type === 'admin' ? 'Analytics Dashboard' : welcomeUser.type === 'seller' ? 'Seller Dashboard' : 'Shopping Portal'}...
              </Typography>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
};

export default LandingPage;
