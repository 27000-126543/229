import axios from 'axios';

const API_BASE_URL = 'http://localhost:3003/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export interface LoginRequest {
  username: string;
  password: string;
  role: string;
}

export interface LoginResponse {
  success: boolean;
  data?: any;
  token?: string;
  error?: string;
}

export const authAPI = {
  login: (data: LoginRequest): Promise<LoginResponse> =>
    api.post('/auth/login', data),
  logout: (): Promise<any> => api.post('/auth/logout'),
  getCurrentUser: (): Promise<any> => api.get('/auth/current'),
};

export const dataAPI = {
  getStations: (): Promise<any> => api.get('/stations'),
  getDevices: (): Promise<any> => api.get('/devices'),
  getAlerts: (): Promise<any> => api.get('/alerts'),
  getInspectionPlans: (): Promise<any> => api.get('/inspection/plans'),
  getInspectionTasks: (): Promise<any> => api.get('/inspection/tasks'),
  getWorkOrders: (): Promise<any> => api.get('/workorders'),
  getTradingStrategies: (): Promise<any> => api.get('/trading/strategies'),
  getTradeRecords: (): Promise<any> => api.get('/trading/records'),
  getMonthlyReports: (): Promise<any> => api.get('/finance/monthly'),
  getCostDetails: (): Promise<any> => api.get('/finance/costs'),
  getMessages: (): Promise<any> => api.get('/messages'),
  getSystemSettings: (): Promise<any> => api.get('/settings'),
  getDailyReport: (): Promise<any> => api.get('/daily-report'),
};

export default api;
