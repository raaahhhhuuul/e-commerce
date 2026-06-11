import axios from 'axios';
import { SalesData, AnalyticsMetrics, HadoopJobStatus, FilterOptions } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const analyticsAPI = {
  // Get real-time analytics
  getRealTimeAnalytics: async (period: string = '30d'): Promise<any> => {
    const response = await api.get(`/analytics/realtime?period=${period}`);
    return response.data;
  },

  // Get analytics notifications
  getNotifications: async (limit: number = 20): Promise<any> => {
    const response = await api.get(`/analytics/notifications?limit=${limit}`);
    return response.data;
  },

  // Get sales data with filters
  getSalesData: async (filters?: FilterOptions): Promise<SalesData[]> => {
    const response = await api.post('/sales/data', filters);
    return response.data;
  },

  // Get analytics metrics
  getMetrics: async (filters?: FilterOptions): Promise<AnalyticsMetrics> => {
    const response = await api.post('/analytics/metrics', filters);
    return response.data;
  },

  // Get revenue trends
  getRevenueTrends: async (period: string = '30d'): Promise<any> => {
    const response = await api.get(`/analytics/trends/revenue?period=${period}`);
    return response.data;
  },

  // Get category performance
  getCategoryPerformance: async (): Promise<any> => {
    const response = await api.get('/analytics/categories');
    return response.data;
  },

  // Get regional analysis
  getRegionalAnalysis: async (): Promise<any> => {
    const response = await api.get('/analytics/regions');
    return response.data;
  },

  // Trigger Hadoop MapReduce job
  triggerHadoopJob: async (jobType: string, params?: any): Promise<HadoopJobStatus> => {
    const response = await api.post('/hadoop/jobs', { jobType, params });
    return response.data;
  },

  // Trigger Hadoop analysis via analytics service
  triggerHadoopAnalysis: async (analysisType: string, parameters?: any): Promise<any> => {
    const response = await api.post('/analytics/hadoop', { analysisType, parameters });
    return response.data;
  },

  // Get Hadoop job status
  getJobStatus: async (jobId: string): Promise<HadoopJobStatus> => {
    const response = await api.get(`/hadoop/jobs/${jobId}`);
    return response.data;
  },

  // Get Hadoop job status via analytics service
  getHadoopJobStatus: async (jobId: string): Promise<any> => {
    const response = await api.get(`/analytics/hadoop/${jobId}`);
    return response.data;
  },

  // Get Hadoop job results via analytics service
  getHadoopJobResults: async (jobId: string): Promise<any> => {
    const response = await api.get(`/analytics/hadoop/${jobId}/results`);
    return response.data;
  },

  // Get processed big data results
  getBigDataResults: async (jobId: string): Promise<any> => {
    const response = await api.get(`/hadoop/results/${jobId}`);
    return response.data;
  },

  // Run Hadoop analysis
  runHadoopAnalysis: async (period: string = '30d'): Promise<any> => {
    const response = await api.post(`/analytics/hadoop?period=${period}`);
    return response.data;
  },
};

export default api;
