import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';
import { motion } from 'framer-motion';

interface EnhancedMetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  color: string;
  subtitle?: string;
}

const EnhancedMetricCard: React.FC<EnhancedMetricCardProps> = ({
  title,
  value,
  change,
  icon,
  color,
  subtitle
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <Card className="card-admin h-full relative overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <Typography 
                className="metric-title"
                sx={{ 
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#64748b',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  mb: 1
                }}
              >
                {title}
              </Typography>
              <Typography 
                className="metric-value"
                sx={{ 
                  fontSize: { xs: '1.75rem', md: '2.25rem' },
                  fontWeight: 800,
                  color: '#0f172a',
                  mb: 0.5,
                  lineHeight: 1.2
                }}
              >
                {value}
              </Typography>
              {subtitle && (
                <Typography 
                  variant="caption" 
                  sx={{ color: '#64748b', fontSize: '0.75rem' }}
                >
                  {subtitle}
                </Typography>
              )}
            </div>
            <Avatar
              sx={{
                width: 56,
                height: 56,
                background: `${color}15`,
                color: color,
                borderRadius: 3
              }}
            >
              {icon}
            </Avatar>
          </div>
          
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-3">
              {change >= 0 ? (
                <TrendingUp sx={{ fontSize: 16, color: '#10b981' }} />
              ) : (
                <TrendingDown sx={{ fontSize: 16, color: '#ef4444' }} />
              )}
              <Typography
                sx={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: change >= 0 ? '#10b981' : '#ef4444'
                }}
              >
                {Math.abs(change)}%
              </Typography>
              <Typography
                sx={{
                  fontSize: '0.875rem',
                  color: '#64748b',
                  ml: 0.5
                }}
              >
                vs last period
              </Typography>
            </div>
          )}
        </CardContent>
        
        {/* Background decoration */}
        <Box
          sx={{
            position: 'absolute',
            top: -20,
            right: -20,
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${color}10 0%, transparent 70%)`,
            pointerEvents: 'none'
          }}
        />
      </Card>
    </motion.div>
  );
};

export default EnhancedMetricCard;
