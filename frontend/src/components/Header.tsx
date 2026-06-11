import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Box,
  Popover,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Button
} from '@mui/material';
import {
  Notifications,
  AccountCircle,
  Info,
  CheckCircle,
  Warning,
  Error,
  Dashboard,
  Person
} from '@mui/icons-material';
import { useNotifications } from '../contexts/NotificationContext';
import ProfileMenu from './ProfileMenu';

interface HeaderProps {
  onLogout: () => void;
  onViewProfile?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout, onViewProfile }) => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleNotificationClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationItemClick = (id: string) => {
    markAsRead(id);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle sx={{ color: '#4caf50' }} />;
      case 'warning': return <Warning sx={{ color: '#ff9800' }} />;
      case 'error': return <Error sx={{ color: '#f44336' }} />;
      default: return <Info sx={{ color: '#2196f3' }} />;
    }
  };

  const open = Boolean(anchorEl);
  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{ 
        background: 'linear-gradient(135deg, #1e293b 0%, #374151 100%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        color: '#ffffff'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Dashboard sx={{ color: '#ffffff', fontSize: 32 }} />
          <Typography 
            variant="h5" 
            component="div" 
            sx={{ 
              fontWeight: 700,
              color: '#ffffff'
            }}
          >
            Big Data Analytics
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton color="inherit" onClick={handleNotificationClick}>
            <Badge badgeContent={unreadCount} color="error">
              <Notifications />
            </Badge>
          </IconButton>
          
          {onViewProfile && (
            <IconButton 
              color="inherit" 
              onClick={onViewProfile}
              sx={{ mr: 1 }}
            >
              <Person />
            </IconButton>
          )}
          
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
                width: 350,
                maxHeight: 400,
                mt: 1,
                borderRadius: 2,
                boxShadow: '0 8px 32px rgba(52, 232, 158, 0.12)'
              }
            }}
          >
            <Box sx={{ p: 2, borderBottom: '1px solid rgba(0, 0, 0, 0.1)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Notifications
                </Typography>
                {unreadCount > 0 && (
                  <Button
                    size="small"
                    onClick={markAllAsRead}
                    sx={{ textTransform: 'none' }}
                  >
                    Mark all read
                  </Button>
                )}
              </Box>
            </Box>
            
            <List sx={{ p: 0, maxHeight: 300, overflowY: 'auto' }}>
              {notifications.length === 0 ? (
                <ListItem>
                  <ListItemText 
                    primary="No notifications" 
                    secondary="You're all caught up!"
                  />
                </ListItem>
              ) : (
                notifications.slice(0, 10).map((notification, index) => (
                  <React.Fragment key={notification.id}>
                    <ListItem
                      button
                      onClick={() => handleNotificationItemClick(notification.id)}
                      sx={{
                        backgroundColor: notification.read ? 'transparent' : 'rgba(52, 232, 158, 0.05)',
                        '&:hover': {
                          backgroundColor: 'rgba(52, 232, 158, 0.1)'
                        }
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        {getNotificationIcon(notification.type)}
                      </ListItemIcon>
                      <ListItemText
                        primary={notification.message}
                        secondary={notification.timestamp.toLocaleTimeString()}
                        primaryTypographyProps={{
                          fontSize: 14,
                          fontWeight: notification.read ? 400 : 600
                        }}
                        secondaryTypographyProps={{
                          fontSize: 12
                        }}
                      />
                    </ListItem>
                    {index < notifications.length - 1 && <Divider />}
                  </React.Fragment>
                ))
              )}
            </List>
          </Popover>
          <ProfileMenu onLogout={onLogout} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
