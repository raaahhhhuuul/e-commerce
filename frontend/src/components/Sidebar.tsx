import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Divider,
  Typography
} from '@mui/material';
import {
  Dashboard,
  TrendingUp,
  BarChart,
  PieChart,
  Map,
  Storage,
  Help,
  FlashOn
} from '@mui/icons-material';

interface SidebarProps {
  selectedPage: string;
  onPageChange: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Dashboard },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  { id: 'sales', label: 'Sales Report', icon: BarChart },
  { id: 'products', label: 'Product Analysis', icon: PieChart },
  { id: 'regions', label: 'Regional Data', icon: Map },
  { id: 'hadoop', label: 'Big Data Jobs', icon: Storage },
  { id: 'spark', label: '⚡ Spark Analytics', icon: FlashOn },
];

const Sidebar: React.FC<SidebarProps> = ({ selectedPage, onPageChange }) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 280,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
          background: 'linear-gradient(180deg, #1e293b 0%, #334155 100%)',
          border: 'none',
          boxShadow: '4px 0 20px rgba(0, 0, 0, 0.3), inset -1px 0 0 rgba(255, 255, 255, 0.1)',
        },
      }}
    >
      <Box sx={{ p: 3 }}>
        <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: 600,
            color: '#94a3b8',
            mb: 2
          }}
        >
          Navigation
        </Typography>
        
        <List>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedPage === item.id;
            
            return (
              <ListItem
                key={item.id}
                onClick={() => onPageChange(item.id)}
                sx={{
                  borderRadius: 2,
                  mb: 1,
                  cursor: 'pointer',
                  background: isSelected 
                    ? 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)' 
                    : 'transparent',
                  color: isSelected ? 'white' : '#e2e8f0',
                  '&:hover': {
                    background: isSelected 
                      ? 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)' 
                      : 'rgba(30, 58, 138, 0.2)',
                    backdropFilter: 'blur(10px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                  <Icon />
                </ListItemIcon>
                <ListItemText 
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: isSelected ? 600 : 500,
                  }}
                />
              </ListItem>
            );
          })}
        </List>
        
        <Divider sx={{ my: 3 }} />
        
        <List>
          <ListItem
            onClick={() => onPageChange('help')}
            sx={{
              borderRadius: 2,
              cursor: 'pointer',
              '&:hover': {
                background: 'rgba(30, 58, 138, 0.2)',
                backdropFilter: 'blur(10px)',
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <Help />
            </ListItemIcon>
            <ListItemText primary="Help" />
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
