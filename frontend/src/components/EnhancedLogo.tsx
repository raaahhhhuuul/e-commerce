import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { ShoppingCart, TrendingUp } from '@mui/icons-material';

interface EnhancedLogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
  animated?: boolean;
}

const EnhancedLogo: React.FC<EnhancedLogoProps> = ({ 
  size = 'medium', 
  showText = true,
  animated = true 
}) => {
  const sizes = {
    small: { icon: 24, text: '1.2rem', container: 40 },
    medium: { icon: 36, text: '1.8rem', container: 60 },
    large: { icon: 48, text: '2.5rem', container: 80 }
  };

  const currentSize = sizes[size];

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      {/* Logo Icon */}
      <motion.div
        animate={animated ? { 
          rotate: [0, 5, -5, 0],
          scale: [1, 1.05, 1]
        } : {}}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Box
          sx={{
            width: currentSize.container,
            height: currentSize.container,
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #0d9488 0%, #14b8a6 50%, #f97316 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 8px 32px rgba(13, 148, 136, 0.4)',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)',
              animation: animated ? 'shine 3s infinite' : 'none',
            },
            '@keyframes shine': {
              '0%': { transform: 'translateX(-100%)' },
              '100%': { transform: 'translateX(100%)' }
            }
          }}
        >
          {/* Shopping Cart Icon */}
          <ShoppingCart 
            sx={{ 
              fontSize: currentSize.icon * 0.6,
              color: 'white',
              position: 'absolute',
              left: '25%',
              top: '35%',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
            }} 
          />
          {/* Trending Up Icon */}
          <TrendingUp 
            sx={{ 
              fontSize: currentSize.icon * 0.7,
              color: 'white',
              position: 'absolute',
              right: '20%',
              bottom: '30%',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
            }} 
          />
          
          {/* Center Dot */}
          <Box
            sx={{
              width: currentSize.icon * 0.25,
              height: currentSize.icon * 0.25,
              borderRadius: '50%',
              background: 'white',
              boxShadow: '0 0 20px rgba(255,255,255,0.8)',
              animation: animated ? 'pulse 2s infinite' : 'none',
              '@keyframes pulse': {
                '0%, 100%': { transform: 'scale(1)', opacity: 1 },
                '50%': { transform: 'scale(1.2)', opacity: 0.8 }
              }
            }}
          />
        </Box>
      </motion.div>

      {/* Logo Text */}
      {showText && (
        <Typography
          sx={{
            fontWeight: 900,
            fontSize: currentSize.text,
            background: 'linear-gradient(135deg, #0d9488 0%, #f97316 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 10px rgba(13, 148, 136, 0.2)'
          }}
        >
          DataMart
        </Typography>
      )}
    </Box>
  );
};

export default EnhancedLogo;
