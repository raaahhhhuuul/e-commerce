export interface SalesData {
  id: string;
  date: string;
  revenue: number;
  orders: number;
  customers: number;
  category: string;
  region: string;
  product: string;
}

export interface AnalyticsMetrics {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  averageOrderValue: number;
  conversionRate: number;
  growthRate: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string;
    borderWidth?: number;
  }[];
}

export interface HadoopJobStatus {
  jobId: string;
  status: 'RUNNING' | 'COMPLETED' | 'FAILED' | 'PENDING';
  progress: number;
  startTime: string;
  endTime?: string;
  inputRecords: number;
  outputRecords: number;
}

export interface FilterOptions {
  dateRange: {
    start: string;
    end: string;
  };
  category: string[];
  region: string[];
  minRevenue?: number;
  maxRevenue?: number;
}

export interface DashboardCard {
  title: string;
  value: string | number;
  change: number;
  icon: string;
  color: string;
}
