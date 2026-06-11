import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import HeaderPro from './components/HeaderPro';
import SidebarPro from './components/SidebarPro';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import SalesReport from './pages/SalesReport';
import ProductAnalysis from './pages/ProductAnalysis';
import RegionalData from './pages/RegionalData';
import HadoopJobs from './pages/HadoopJobs';
import Help from './pages/Help';
import SparkAnalytics from './pages/SparkAnalytics';
import LandingPage from './pages/LandingPage';
import AdminProfilePage from './pages/AdminProfilePage';
import SellerDashboard from './pages/SellerDashboard';
import Ecommerce from './pages/Ecommerce';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserProvider } from './contexts/UserContext';
import './styles/globals.css';
import './styles/adminGlobal.css';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2563eb', // Professional blue
      dark: '#1e40af',
      light: '#3b82f6',
    },
    secondary: {
      main: '#0891b2', // Cyan
      dark: '#0e7490',
      light: '#06b6d4',
    },
    success: {
      main: '#10b981',
    },
    warning: {
      main: '#f59e0b',
    },
    error: {
      main: '#ef4444',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569',
    },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
    h1: { fontWeight: 800, color: '#0f172a' },
    h2: { fontWeight: 800, color: '#0f172a' },
    h3: { fontWeight: 700, color: '#0f172a' },
    h4: { fontWeight: 700, color: '#1e293b' },
    h5: { fontWeight: 600, color: '#1e293b' },
    h6: { fontWeight: 600, color: '#334155' },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06)',
          border: '1px solid #e2e8f0',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #1e40af 0%, #0e7490 100%)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

const App: React.FC = () => {
  const [selectedPage, setSelectedPage] = useState('landing');
  const [showAnalyticsProfile, setShowAnalyticsProfile] = useState(false);

  const handleLogout = () => {
    setSelectedPage('landing');
    setShowAnalyticsProfile(false);
  };

  const handleViewAnalyticsProfile = () => {
    setShowAnalyticsProfile(true);
  };

  const handleBackFromProfile = () => {
    setShowAnalyticsProfile(false);
  };

  const renderPage = () => {
    if (showAnalyticsProfile) {
      return <AdminProfilePage onBack={handleBackFromProfile} onLogout={handleLogout} />;
    }
    
    switch (selectedPage) {
      case 'landing':
        return <LandingPage onNavigate={setSelectedPage} />;
      case 'seller-dashboard':
        return <SellerDashboard onLogout={handleLogout} />;
      case 'dashboard':
        return <Dashboard />;
      case 'ecommerce':
        return <Ecommerce onNavigate={setSelectedPage} />;
      case 'analytics':
        return <Analytics />;
      case 'sales':
        return <SalesReport />;
      case 'products':
        return <ProductAnalysis />;
      case 'regions':
        return <RegionalData />;
      case 'hadoop':
        return <HadoopJobs />;
      case 'spark':
        return <SparkAnalytics />;
      case 'help':
        return <Help />;
      default:
        return <LandingPage onNavigate={setSelectedPage} />;
    }
  };

  const showNavigation = !['landing', 'seller-dashboard', 'ecommerce'].includes(selectedPage) && !showAnalyticsProfile;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UserProvider>
        <NotificationProvider>
          {showNavigation ? (
            <Box sx={{ display: 'flex', minHeight: '100vh', background: '#f9fafb' }}>
              <SidebarPro selectedPage={selectedPage} onPageChange={setSelectedPage} />
              <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <HeaderPro onLogout={handleLogout} onViewProfile={handleViewAnalyticsProfile} />
                <Box 
                  className="bg-slate-50 min-h-screen"
                  sx={{ 
                    flexGrow: 1, 
                    overflow: 'auto', 
                    p: 4,
                    '& h1, & h2, & h3, & h4, & h5, & h6': {
                      color: '#0f172a !important',
                      fontWeight: '700 !important',
                    },
                    '& .MuiCard-root': {
                      background: 'white !important',
                      borderRadius: '16px !important',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06) !important',
                      border: '1px solid #e2e8f0 !important',
                      transition: 'all 0.3s ease !important',
                      '&:hover': {
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1) !important',
                        transform: 'translateY(-2px)',
                      }
                    },
                    '& .MuiPaper-root': {
                      background: 'white !important',
                      borderRadius: '16px !important',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08) !important',
                      border: '1px solid #e2e8f0 !important',
                    },
                    '& .MuiButton-contained': {
                      background: 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%) !important',
                      boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25) !important',
                      '&:hover': {
                        boxShadow: '0 6px 20px rgba(37, 99, 235, 0.35) !important',
                      }
                    }
                  }}
                >
                  {renderPage()}
                </Box>
              </Box>
            </Box>
          ) : (
            <Box sx={{ minHeight: '100vh' }}>
              {renderPage()}
            </Box>
          )}
        </NotificationProvider>
      </UserProvider>
    </ThemeProvider>
  );
};

export default App;
