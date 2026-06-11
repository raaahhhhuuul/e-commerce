import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Grid, 
  Typography, 
  Paper, 
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  Card,
  CardContent,
  IconButton
} from '@mui/material';
import { 
  Storage, 
  PlayArrow, 
  Stop,
  Refresh,
  CloudUpload,
  Analytics,
  Memory
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { HadoopJobStatus } from '../types';

const HadoopJobs: React.FC = () => {
  const [jobs, setJobs] = useState<HadoopJobStatus[]>([]);
  const [loading, setLoading] = useState(false);

  // Sample Hadoop jobs data
  const sampleJobs: HadoopJobStatus[] = [
    {
      jobId: 'job_202408201234_0001',
      status: 'COMPLETED',
      progress: 100,
      startTime: '2024-08-20T08:30:00Z',
      endTime: '2024-08-20T08:45:00Z',
      inputRecords: 1000000,
      outputRecords: 850000
    },
    {
      jobId: 'job_202408201234_0002',
      status: 'RUNNING',
      progress: 65,
      startTime: '2024-08-20T09:00:00Z',
      inputRecords: 2500000,
      outputRecords: 0
    },
    {
      jobId: 'job_202408201234_0003',
      status: 'PENDING',
      progress: 0,
      startTime: '2024-08-20T09:15:00Z',
      inputRecords: 500000,
      outputRecords: 0
    }
  ];

  useEffect(() => {
    setJobs(sampleJobs);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'RUNNING': return 'primary';
      case 'FAILED': return 'error';
      case 'PENDING': return 'warning';
      default: return 'default';
    }
  };

  const handleStartJob = (jobType: string) => {
    setLoading(true);
    // Simulate job creation
    setTimeout(() => {
      const newJob: HadoopJobStatus = {
        jobId: `job_${Date.now()}`,
        status: 'RUNNING',
        progress: 0,
        startTime: new Date().toISOString(),
        inputRecords: Math.floor(Math.random() * 1000000) + 100000,
        outputRecords: 0
      };
      setJobs(prev => [newJob, ...prev]);
      setLoading(false);
    }, 1000);
  };

  return (
    <Box sx={{ p: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700,
            mb: 3,
            color: '#ffffff',
            fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif'
          }}
        >
          Hadoop Big Data Jobs
        </Typography>
      </motion.div>

      {/* Job Control Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card sx={{ 
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              borderRadius: 3,
              border: '1px solid rgba(255, 255, 255, 0.2)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 40px rgba(255, 255, 255, 0.2)',
              }
            }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <CloudUpload sx={{ fontSize: 48, color: '#7c3aed', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: '#ffffff' }}>
                  Sales Data Processing
                </Typography>
                <Typography variant="body2" sx={{ mb: 2, color: '#e2e8f0' }}>
                  MapReduce job for sales analytics
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<PlayArrow />}
                  onClick={() => handleStartJob('sales-processing')}
                  disabled={loading}
                  sx={{
                    background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
                  }}
                >
                  Start Job
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card sx={{ 
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              borderRadius: 3,
              border: '1px solid rgba(255, 255, 255, 0.2)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 40px rgba(255, 255, 255, 0.2)',
              }
            }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Analytics sx={{ fontSize: 48, color: '#1e3a8a', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: '#ffffff' }}>
                  Customer Analytics
                </Typography>
                <Typography variant="body2" sx={{ mb: 2, color: '#e2e8f0' }}>
                  Customer behavior analysis job
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<PlayArrow />}
                  onClick={() => handleStartJob('customer-analytics')}
                  disabled={loading}
                  sx={{
                    background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
                  }}
                >
                  Start Job
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card sx={{ 
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              borderRadius: 3,
              border: '1px solid rgba(255, 255, 255, 0.2)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 40px rgba(255, 255, 255, 0.2)',
              }
            }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Memory sx={{ fontSize: 48, color: '#3b82f6', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: '#ffffff' }}>
                  Inventory Optimization
                </Typography>
                <Typography variant="body2" sx={{ mb: 2, color: '#e2e8f0' }}>
                  Product inventory analysis
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<PlayArrow />}
                  onClick={() => handleStartJob('inventory-optimization')}
                  disabled={loading}
                  sx={{
                    background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
                  }}
                >
                  Start Job
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Jobs Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Paper sx={{ 
          background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
          borderRadius: 3,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
        }}>
          <Box sx={{ p: 3, borderBottom: '1px solid rgba(0, 0, 0, 0.1)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#ffffff' }}>
                Job Status Monitor
              </Typography>
              <IconButton onClick={() => window.location.reload()} sx={{ color: '#ffffff' }}>
                <Refresh />
              </IconButton>
            </Box>
          </Box>
          
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                      <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Job ID</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Progress</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Start Time</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Input Records</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Output Records</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#ffffff' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {jobs.map((job, index) => (
                  <TableRow key={job.jobId}>
                    <TableCell sx={{ fontFamily: 'monospace', color: '#ffffff' }}>
                      {job.jobId}
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={job.status} 
                        color={getStatusColor(job.status) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LinearProgress 
                          variant="determinate" 
                          value={job.progress} 
                          sx={{ width: 100, height: 8, borderRadius: 4 }}
                        />
                        <Typography variant="body2" sx={{ color: '#ffffff' }}>
                          {job.progress}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: '#ffffff' }}>
                      {new Date(job.startTime).toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: '#ffffff' }}>
                      {job.inputRecords.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: '#ffffff' }}>
                      {job.outputRecords.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <IconButton 
                        size="small" 
                        sx={{ color: '#ffffff' }}
                        disabled={job.status === 'COMPLETED' || job.status === 'FAILED'}
                      >
                        <Stop />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </motion.div>
    </Box>
  );
};

export default HadoopJobs;
