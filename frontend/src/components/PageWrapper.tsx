import React from 'react';
import { Box, Typography, Card, Stack, Breadcrumbs, Link } from '@mui/material';
import { motion } from 'framer-motion';
import { adminColors, pageHeaderStyles } from '../styles/adminStyles';
import { Home, NavigateNext } from '@mui/icons-material';

interface PageWrapperProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  actions?: React.ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({
  children,
  title,
  subtitle,
  icon,
  breadcrumbs,
  actions
}) => {
  return (
    <Box>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card sx={{ ...pageHeaderStyles.container, mb: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
            <Stack direction="row" spacing={2} alignItems="center">
              {icon && (
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: 3,
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem'
                  }}
                >
                  {icon}
                </Box>
              )}
              <Box>
                {breadcrumbs && (
                  <Breadcrumbs
                    separator={<NavigateNext fontSize="small" />}
                    sx={{ mb: 1 }}
                  >
                    <Link
                      href="#"
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        color: 'rgba(255, 255, 255, 0.8)',
                        textDecoration: 'none',
                        '&:hover': { color: 'white' }
                      }}
                    >
                      <Home sx={{ mr: 0.5, fontSize: '1rem' }} />
                      Home
                    </Link>
                    {breadcrumbs.map((crumb, index) => (
                      <Typography
                        key={index}
                        sx={{
                          color: index === breadcrumbs.length - 1 ? 'white' : 'rgba(255, 255, 255, 0.8)',
                          fontWeight: index === breadcrumbs.length - 1 ? 600 : 400,
                          fontSize: '0.9rem'
                        }}
                      >
                        {crumb.label}
                      </Typography>
                    ))}
                  </Breadcrumbs>
                )}
                <Typography sx={pageHeaderStyles.title}>
                  {title}
                </Typography>
                {subtitle && (
                  <Typography sx={pageHeaderStyles.subtitle}>
                    {subtitle}
                  </Typography>
                )}
              </Box>
            </Stack>
            {actions && (
              <Box>{actions}</Box>
            )}
          </Stack>
        </Card>
      </motion.div>

      {/* Page Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {children}
      </motion.div>
    </Box>
  );
};

export default PageWrapper;
