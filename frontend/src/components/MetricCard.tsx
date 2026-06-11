import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';
import { motion } from 'framer-motion';

interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
  color: string;
  index?: number;
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  change, 
  icon, 
  color,
  index = 0 
}) => {
  const isPositive = change >= 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card 
        sx={{ 
          background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
          borderRadius: 3,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 40px rgba(30, 58, 138, 0.25)',
          }
        }}
      >
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Avatar 
              sx={{ 
                bgcolor: '#ffffff',
                width: 48,
                height: 48,
                color: '#1e3a8a'
              }}
            >
              {icon}
            </Avatar>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {isPositive ? (
                <TrendingUp sx={{ color: '#4caf50', fontSize: 20 }} />
              ) : (
                <TrendingDown sx={{ color: '#f44336', fontSize: 20 }} />
              )}
              <Typography 
                variant="body2" 
                sx={{ 
                  color: isPositive ? '#4caf50' : '#f44336',
                  fontWeight: 600
                }}
              >
                {isPositive ? '+' : ''}{change}%
              </Typography>
            </Box>
          </Box>
          
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700,
              color: '#ffffff',
              mb: 1
            }}
          >
            {typeof value === 'number' ? value.toLocaleString() : value}
          </Typography>
          
          <Typography 
            variant="body2" 
            sx={{ 
              color: '#ffffff',
              fontWeight: 500
            }}
          >
            {title}
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default MetricCard;
