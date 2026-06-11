import React, { useState } from 'react';
import { Box, Button, Typography, Card, CardContent } from '@mui/material';

const QuickTest: React.FC = () => {
  const [currentView, setCurrentView] = useState('products');
  
  const testNavigation = () => {
    console.log('Navigation test clicked!');
    setCurrentView(currentView === 'products' ? 'detail' : 'products');
  };

  return (
    <Box sx={{ 
      p: 3, 
      background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
      minHeight: '100vh'
    }}>
      <Card sx={{ 
        maxWidth: 400, 
        mx: 'auto', 
        mt: 5,
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(20px)'
      }}>
        <CardContent>
          <Typography variant="h4" sx={{ 
            mb: 3,
            background: 'linear-gradient(45deg, #0f3443 30%, #34e89e 90%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 900,
            textAlign: 'center'
          }}>
            Navigation Test
          </Typography>
          
          <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
            Current View: {currentView}
          </Typography>
          
          <Button
            fullWidth
            variant="contained"
            onClick={testNavigation}
            sx={{
              background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
              color: 'white',
              py: 2,
              fontSize: '1.2rem',
              fontWeight: 600,
              '&:hover': {
                background: 'linear-gradient(135deg, #2dd284 0%, #0d2f3a 100%)',
                boxShadow: '0 6px 20px rgba(52, 232, 158, 0.4)'
              }
            }}
          >
            Test Navigation Click
          </Button>
          
          <Typography variant="body2" sx={{ mt: 2, textAlign: 'center', color: '#666' }}>
            Check browser console for logs
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default QuickTest;
