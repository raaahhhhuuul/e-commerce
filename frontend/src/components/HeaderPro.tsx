import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Avatar,
  Box,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Tooltip,
  InputBase,
  alpha,
  styled,
  TextField,
  InputAdornment,
  Stack,
  Chip,
  Popover,
  Button,
  List,
  ListItem
} from '@mui/material';
import {
  Notifications,
  AccountCircle,
  Settings,
  Logout,
  Search,
  Menu as MenuIcon,
  DarkMode,
  LightMode,
  Mail,
  CheckCircle,
  Warning,
  Error as ErrorIcon,
  Info,
  Person
} from '@mui/icons-material';
import { useNotifications } from '../contexts/NotificationContext';
import { motion } from 'framer-motion';
import EnhancedLogo from './EnhancedLogo';

interface HeaderProps {
  onLogout: () => void;
  onViewProfile?: () => void;
}

const HeaderPro: React.FC<HeaderProps> = ({ onLogout, onViewProfile }) => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [profileAnchor, setProfileAnchor] = useState<HTMLElement | null>(null);

  const handleNotificationClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setProfileAnchor(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleProfileClose = () => {
    setProfileAnchor(null);
  };

  const handleNotificationItemClick = (id: string) => {
    markAsRead(id);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle sx={{ color: '#10b981' }} />;
      case 'warning': return <Warning sx={{ color: '#f59e0b' }} />;
      case 'error': return <ErrorIcon sx={{ color: '#ef4444' }} />;
      default: return <Info sx={{ color: '#3b82f6' }} />;
    }
  };

  const open = Boolean(anchorEl);
  const profileOpen = Boolean(profileAnchor);

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
        color: '#111827'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        {/* Logo */}
        <Box sx={{ mr: 3 }}>
          <EnhancedLogo size="small" showText={true} animated={false} />
        </Box>
        
        {/* Search Bar */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, maxWidth: 600 }}>
          <TextField
            placeholder="Search analytics, reports..."
            size="small"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: '#9ca3af' }} />
                </InputAdornment>
              ),
              sx: {
                borderRadius: 3,
                background: '#f9fafb',
                '& fieldset': { border: 'none' },
                '&:hover': {
                  background: '#f3f4f6'
                },
                '&.Mui-focused': {
                  background: 'white',
                  boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
                }
              }
            }}
          />
        </Box>

        {/* Right Section */}
        <Stack direction="row" spacing={1} alignItems="center">
          {/* Quick Stats */}
          <Chip
            label="Live: 7,293 users"
            size="small"
            sx={{
              bgcolor: alpha('#10b981', 0.1),
              color: '#059669',
              fontWeight: 600,
              '& .MuiChip-label': { px: 1.5 }
            }}
          />

          {/* Notifications */}
          <IconButton
            onClick={handleNotificationClick}
            sx={{
              color: '#6b7280',
              '&:hover': {
                background: alpha('#667eea', 0.08)
              }
            }}
          >
            <Badge badgeContent={unreadCount} color="error">
              <Notifications />
            </Badge>
          </IconButton>

          {/* Settings */}
          <IconButton
            sx={{
              color: '#6b7280',
              '&:hover': {
                background: alpha('#667eea', 0.08)
              }
            }}
          >
            <Settings />
          </IconButton>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          {/* Profile */}
          <Box
            onClick={handleProfileClick}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              px: 1.5,
              py: 0.75,
              borderRadius: 3,
              cursor: 'pointer',
              '&:hover': {
                background: alpha('#2563eb', 0.08)
              },
              transition: 'all 0.2s'
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                background: 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}
            >
              AD
            </Avatar>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                Admin User
              </Typography>
              <Typography variant="caption" sx={{ color: '#6b7280' }}>
                Administrator
              </Typography>
            </Box>
          </Box>
        </Stack>
      </Toolbar>

      {/* Notifications Popover */}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          sx: {
            mt: 1,
            width: 380,
            maxHeight: 480,
            borderRadius: 3,
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb'
          }
        }}
      >
        <Box sx={{ p: 2, borderBottom: '1px solid #e5e7eb' }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Notifications
            </Typography>
            {unreadCount > 0 && (
              <Button
                size="small"
                onClick={markAllAsRead}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Mark all read
              </Button>
            )}
          </Stack>
        </Box>

        <List sx={{ p: 0 }}>
          {notifications.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                No notifications
              </Typography>
            </Box>
          ) : (
            notifications.map((notification) => (
              <ListItem
                key={notification.id}
                onClick={() => handleNotificationItemClick(notification.id)}
                sx={{
                  cursor: 'pointer',
                  borderBottom: '1px solid #f3f4f6',
                  bgcolor: notification.read ? 'transparent' : alpha('#2563eb', 0.05),
                  '&:hover': {
                    bgcolor: alpha('#2563eb', 0.08)
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  {getNotificationIcon(notification.type)}
                </ListItemIcon>
                <ListItemText
                  primary={notification.message}
                  secondary={new Date(notification.timestamp).toLocaleString()}
                  primaryTypographyProps={{
                    fontWeight: notification.read ? 400 : 600,
                    fontSize: '0.9rem'
                  }}
                  secondaryTypographyProps={{
                    fontSize: '0.75rem'
                  }}
                />
              </ListItem>
            ))
          )}
        </List>
      </Popover>

      {/* Profile Menu Popover */}
      <Popover
        open={profileOpen}
        anchorEl={profileAnchor}
        onClose={handleProfileClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          sx: {
            mt: 1,
            width: 240,
            borderRadius: 3,
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb'
          }
        }}
      >
        <Box sx={{ p: 2, borderBottom: '1px solid #e5e7eb' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            Admin User
          </Typography>
          <Typography variant="caption" sx={{ color: '#6b7280' }}>
            admin@datamart.com
          </Typography>
        </Box>

        <List sx={{ p: 1 }}>
          <ListItem
            onClick={() => {
              handleProfileClose();
              onViewProfile?.();
            }}
            sx={{
              borderRadius: 2,
              cursor: 'pointer',
              '&:hover': {
                bgcolor: alpha('#2563eb', 0.08)
              }
            }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <Person sx={{ fontSize: '1.2rem' }} />
            </ListItemIcon>
            <ListItemText
              primary="View Profile"
              primaryTypographyProps={{ fontSize: '0.9rem' }}
            />
          </ListItem>

          <ListItem
            sx={{
              borderRadius: 2,
              cursor: 'pointer',
              '&:hover': {
                bgcolor: alpha('#2563eb', 0.08)
              }
            }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <Settings sx={{ fontSize: '1.2rem' }} />
            </ListItemIcon>
            <ListItemText
              primary="Settings"
              primaryTypographyProps={{ fontSize: '0.9rem' }}
            />
          </ListItem>

          <Divider sx={{ my: 1 }} />

          <ListItem
            onClick={() => {
              handleProfileClose();
              onLogout();
            }}
            sx={{
              borderRadius: 2,
              cursor: 'pointer',
              color: '#ef4444',
              '&:hover': {
                bgcolor: alpha('#ef4444', 0.08)
              }
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>
              <Logout sx={{ fontSize: '1.2rem' }} />
            </ListItemIcon>
            <ListItemText
              primary="Logout"
              primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }}
            />
          </ListItem>
        </List>
      </Popover>
    </AppBar>
  );
};

export default HeaderPro;
