import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Divider,
  Typography,
  Avatar,
  Stack,
  Chip,
  alpha
} from '@mui/material';
import {
  Dashboard,
  TrendingUp,
  BarChart,
  PieChart,
  Map,
  Storage,
  Help,
  FlashOn,
  Settings,
  Notifications
} from '@mui/icons-material';

interface SidebarProps {
  selectedPage: string;
  onPageChange: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Dashboard, badge: null },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp, badge: null },
  { id: 'sales', label: 'Sales Report', icon: BarChart, badge: null },
  { id: 'products', label: 'Product Analysis', icon: PieChart, badge: 'New' },
  { id: 'regions', label: 'Regional Data', icon: Map, badge: null },
  { id: 'hadoop', label: 'Big Data Jobs', icon: Storage, badge: null },
  { id: 'spark', label: 'Spark Analytics', icon: FlashOn, badge: 'AI' },
];

const SidebarPro: React.FC<SidebarProps> = ({ selectedPage, onPageChange }) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 280,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
          background: '#ffffff',
          borderRight: '1px solid #e5e7eb',
          boxShadow: '2px 0 8px rgba(0, 0, 0, 0.04)',
        },
      }}
    >
      {/* Logo Section */}
      <Box sx={{ p: 3, borderBottom: '1px solid #e5e7eb' }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            sx={{
              width: 48,
              height: 48,
              background: 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)',
              fontWeight: 700,
              fontSize: '1.25rem'
            }}
          >
            DM
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', lineHeight: 1.2 }}>
              DataMart
            </Typography>
            <Typography variant="caption" sx={{ color: '#6b7280' }}>
              Analytics Platform
            </Typography>
          </Box>
        </Stack>
      </Box>

      {/* Navigation */}
      <Box sx={{ p: 2, flex: 1, overflowY: 'auto' }}>
        <Typography
          variant="caption"
          sx={{
            px: 2,
            py: 1,
            display: 'block',
            fontWeight: 700,
            color: '#6b7280',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontSize: '0.7rem'
          }}
        >
          Main Menu
        </Typography>

        <List sx={{ px: 1 }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedPage === item.id;

            return (
              <ListItem
                key={item.id}
                onClick={() => onPageChange(item.id)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  cursor: 'pointer',
                  px: 2,
                  py: 1.5,
                  background: isSelected
                    ? 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)'
                    : 'transparent',
                  color: isSelected ? 'white' : '#374151',
                  boxShadow: isSelected ? '0 4px 12px rgba(37, 99, 235, 0.3)' : 'none',
                  '&:hover': {
                    background: isSelected
                      ? 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)'
                      : alpha('#2563eb', 0.08),
                    transform: 'translateX(4px)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <ListItemIcon
                  sx={{
                    color: 'inherit',
                    minWidth: 40,
                    '& svg': {
                      fontSize: '1.4rem'
                    }
                  }}
                >
                  <Icon />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: isSelected ? 600 : 500,
                    fontSize: '0.9rem'
                  }}
                />
                {item.badge && (
                  <Chip
                    label={item.badge}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      bgcolor: isSelected ? 'rgba(255,255,255,0.2)' : '#dbeafe',
                      color: isSelected ? 'white' : '#2563eb',
                      '& .MuiChip-label': { px: 1 }
                    }}
                  />
                )}
              </ListItem>
            );
          })}
        </List>

        <Divider sx={{ my: 2, mx: 2 }} />

        {/* Help Section */}
        <Typography
          variant="caption"
          sx={{
            px: 2,
            py: 1,
            display: 'block',
            fontWeight: 700,
            color: '#6b7280',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontSize: '0.7rem'
          }}
        >
          Support
        </Typography>

        <List sx={{ px: 1 }}>
          <ListItem
            onClick={() => onPageChange('help')}
            sx={{
              borderRadius: 2,
              cursor: 'pointer',
              px: 2,
              py: 1.5,
              color: '#374151',
              '&:hover': {
                background: alpha('#2563eb', 0.08),
                transform: 'translateX(4px)',
              },
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
              <Help />
            </ListItemIcon>
            <ListItemText
              primary="Help & Support"
              primaryTypographyProps={{
                fontWeight: 500,
                fontSize: '0.9rem'
              }}
            />
          </ListItem>
        </List>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          p: 2,
          borderTop: '1px solid #e5e7eb',
          background: alpha('#2563eb', 0.03)
        }}
      >
        <Stack direction="row" spacing={1}>
          <Box
            sx={{
              flex: 1,
              p: 1.5,
              borderRadius: 2,
              background: 'white',
              border: '1px solid #e5e7eb',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              '&:hover': {
                background: alpha('#2563eb', 0.05),
                borderColor: '#2563eb'
              },
              transition: 'all 0.2s'
            }}
          >
            <Settings sx={{ fontSize: '1.2rem', color: '#6b7280' }} />
          </Box>
          <Box
            sx={{
              flex: 1,
              p: 1.5,
              borderRadius: 2,
              background: 'white',
              border: '1px solid #e5e7eb',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              '&:hover': {
                background: alpha('#2563eb', 0.05),
                borderColor: '#2563eb'
              },
              transition: 'all 0.2s'
            }}
          >
            <Notifications sx={{ fontSize: '1.2rem', color: '#6b7280' }} />
            <Box
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#ef4444',
                border: '2px solid white'
              }}
            />
          </Box>
        </Stack>
      </Box>
    </Drawer>
  );
};

export default SidebarPro;
