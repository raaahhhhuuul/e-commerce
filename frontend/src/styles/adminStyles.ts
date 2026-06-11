// Professional Admin Styles - Reusable across all pages
import { alpha } from '@mui/material';

export const adminColors = {
  primary: '#2563eb',
  secondary: '#0891b2',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  dark: '#0f172a',
  text: {
    primary: '#0f172a',
    secondary: '#475569',
    light: '#64748b',
  },
  background: {
    main: '#f8fafc',
    paper: '#ffffff',
    light: '#f1f5f9',
  },
  border: '#e2e8f0',
  gradients: {
    primary: 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)',
    success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  }
};

export const cardStyles = {
  default: {
    borderRadius: 4,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06)',
    border: `1px solid ${adminColors.border}`,
    background: adminColors.background.paper,
    transition: 'all 0.3s ease',
    '&:hover': {
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
      transform: 'translateY(-2px)',
    }
  },
  elevated: {
    borderRadius: 4,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.05)',
    border: `1px solid ${adminColors.border}`,
    background: adminColors.background.paper,
  },
  gradient: {
    borderRadius: 4,
    background: adminColors.gradients.primary,
    color: 'white',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
  }
};

export const headingStyles = {
  h1: {
    fontWeight: 800,
    color: adminColors.dark,
    fontSize: { xs: '2rem', md: '2.5rem' },
    mb: 1,
  },
  h2: {
    fontWeight: 800,
    color: adminColors.dark,
    fontSize: { xs: '1.75rem', md: '2rem' },
    mb: 1,
  },
  h3: {
    fontWeight: 700,
    color: adminColors.dark,
    fontSize: { xs: '1.5rem', md: '1.75rem' },
    mb: 1,
  },
  h4: {
    fontWeight: 700,
    color: adminColors.text.primary,
    fontSize: { xs: '1.25rem', md: '1.5rem' },
    mb: 0.5,
  },
  h5: {
    fontWeight: 600,
    color: adminColors.text.primary,
    fontSize: { xs: '1.1rem', md: '1.25rem' },
    mb: 0.5,
  },
  h6: {
    fontWeight: 600,
    color: adminColors.text.primary,
    fontSize: { xs: '1rem', md: '1.1rem' },
    mb: 0.5,
  },
  subtitle: {
    color: adminColors.text.secondary,
    fontSize: '0.95rem',
    fontWeight: 500,
  }
};

export const chartStyles = {
  tooltip: {
    background: 'white',
    border: 'none',
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
    padding: '12px 16px',
  },
  axis: {
    stroke: '#94a3b8',
    fontSize: '12px',
    fontWeight: 500,
  },
  grid: {
    stroke: '#e2e8f0',
    strokeDasharray: '3 3',
  },
  colors: [
    '#2563eb',
    '#0891b2',
    '#10b981',
    '#f59e0b',
    '#ef4444',
    '#8b5cf6',
    '#ec4899',
    '#06b6d4',
  ]
};

export const metricCardStyles = {
  container: {
    ...cardStyles.default,
    p: 3,
    height: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  title: {
    fontSize: '0.875rem',
    fontWeight: 600,
    color: adminColors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    mb: 1,
  },
  value: {
    fontSize: { xs: '1.75rem', md: '2.25rem' },
    fontWeight: 800,
    color: adminColors.dark,
    mb: 1,
  },
  change: {
    fontSize: '0.875rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: 0.5,
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 3,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};

export const tableStyles = {
  container: {
    ...cardStyles.default,
    overflow: 'hidden',
  },
  header: {
    background: alpha(adminColors.primary, 0.05),
    '& th': {
      fontWeight: 700,
      color: adminColors.dark,
      fontSize: '0.875rem',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      borderBottom: `2px solid ${adminColors.border}`,
    }
  },
  row: {
    '&:hover': {
      background: alpha(adminColors.primary, 0.03),
    },
    '& td': {
      color: adminColors.text.primary,
      fontSize: '0.9rem',
      fontWeight: 500,
      borderBottom: `1px solid ${adminColors.border}`,
    }
  }
};

export const buttonStyles = {
  primary: {
    background: adminColors.gradients.primary,
    color: 'white',
    fontWeight: 600,
    px: 3,
    py: 1.5,
    borderRadius: 3,
    textTransform: 'none',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
    '&:hover': {
      background: 'linear-gradient(135deg, #1e40af 0%, #0e7490 100%)',
      boxShadow: '0 6px 20px rgba(37, 99, 235, 0.35)',
      transform: 'translateY(-2px)',
    },
    transition: 'all 0.3s ease',
  },
  secondary: {
    background: 'white',
    color: adminColors.primary,
    fontWeight: 600,
    px: 3,
    py: 1.5,
    borderRadius: 3,
    textTransform: 'none',
    border: `2px solid ${adminColors.primary}`,
    '&:hover': {
      background: alpha(adminColors.primary, 0.05),
      transform: 'translateY(-2px)',
    },
    transition: 'all 0.3s ease',
  }
};

export const pageHeaderStyles = {
  container: {
    mb: 4,
    p: 4,
    ...cardStyles.gradient,
  },
  title: {
    fontSize: { xs: '2rem', md: '2.5rem' },
    fontWeight: 800,
    color: 'white',
    mb: 1,
  },
  subtitle: {
    fontSize: '1rem',
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: 500,
  }
};
