import React from 'react';
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#34e89e',
      dark: '#0f3443',
    },
    secondary: {
      main: '#0f3443',
    },
    background: {
      default: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        contained: {
          background: 'linear-gradient(135deg, #34e89e 0%, #0f3443 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #2dd284 0%, #0d2f3a 100%)',
            boxShadow: '0 4px 15px rgba(52, 232, 158, 0.4)',
          },
        },
      },
    },
  },
});

interface ThemeProviderProps {
  children: React.ReactNode;
}

const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};

export default ThemeProvider;
