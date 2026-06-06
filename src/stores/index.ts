import { create } from 'zustand';
import {
  User,
  UserRole,
  Device,
  Alert,
  MaintenanceSuggestion,
  InspectionPlan,
  InspectionTask,
  WorkOrder,
  TradingStrategy,
  TradeRecord,
  MonthlyReport,
  CostDetail,
  Station,
  Message,
  SystemSettings,
  PricePrediction,
  DailyReport,
} from '../types';
import {
  mockUsers,
  mockDevices,
  mockAlerts,
  mockMaintenanceSuggestions,
  mockInspectionPlans,
  mockInspectionTasks,
  mockWorkOrders,
  mockTradingStrategies,
  mockTradeRecords,
  mockMonthlyReports,
  mockCostDetails,
  mockStations,
  mockMessages,
  mockSystemSettings,
  mockPricePredictions,
  mockDailyReport,
  generateMockGenerationData,
} from '../mock';
import { authAPI } from '../api';

interface AppState {
  currentUser: User | null;
  isLoggedIn: boolean;
  devices: Device[];
  alerts: Alert[];
  maintenanceSuggestions: MaintenanceSuggestion[];
  inspectionPlans: InspectionPlan[];
  inspectionTasks: InspectionTask[];
  workOrders: WorkOrder[];
  tradingStrategies: TradingStrategy[];
  tradeRecords: TradeRecord[];
  monthlyReports: MonthlyReport[];
  costDetails: CostDetail[];
  stations: Station[];
  messages: Message[];
  systemSettings: SystemSettings;
  pricePredictions: PricePrediction[];
  dailyReport: DailyReport;
  selectedStation: string;

  login: (username: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  setSelectedStation: (stationId: string) => void;
  markMessageRead: (messageId: string) => void;
  updateWorkOrderStatus: (workOrderId: string, status: string) => void;
  updateAlertStatus: (alertId: string, status: string) => void;
  updateSystemSettings: (settings: Partial<SystemSettings>) => void;
  getGenerationData: (stationId: string, days?: number) => any[];
  getUnreadMessagesCount: () => number;
}

export const useAppStore = create<AppState>((set, get) => ({
  currentUser: null,
  isLoggedIn: false,
  devices: mockDevices,
  alerts: mockAlerts,
  maintenanceSuggestions: mockMaintenanceSuggestions,
  inspectionPlans: mockInspectionPlans,
  inspectionTasks: mockInspectionTasks,
  workOrders: mockWorkOrders,
  tradingStrategies: mockTradingStrategies,
  tradeRecords: mockTradeRecords,
  monthlyReports: mockMonthlyReports,
  costDetails: mockCostDetails,
  stations: mockStations,
  messages: mockMessages,
  systemSettings: mockSystemSettings,
  pricePredictions: mockPricePredictions,
  dailyReport: mockDailyReport,
  selectedStation: 'all',

  login: async (username: string, password: string, role: UserRole) => {
    try {
      const response = await authAPI.login({ username, password, role });
      if (response.success && response.data && response.token) {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.data));
        set({ currentUser: response.data, isLoggedIn: true });
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      const fallbackUser = mockUsers.find(
        (u) => u.username === username && u.role === role
      ) || mockUsers.find((u) => u.role === role);
      if (fallbackUser) {
        const mockToken = `mock-token-${fallbackUser.id}-${Date.now()}`;
        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(fallbackUser));
        set({ currentUser: fallbackUser, isLoggedIn: true });
        return true;
      }
      return false;
    }
  },

  logout: () => {
    authAPI.logout().catch(() => {});
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ currentUser: null, isLoggedIn: false });
  },

  setSelectedStation: (stationId: string) => {
    set({ selectedStation: stationId });
  },

  markMessageRead: (messageId: string) => {
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === messageId ? { ...m, isRead: true } : m
      ),
    }));
  },

  updateWorkOrderStatus: (workOrderId: string, status: string) => {
    set((state) => ({
      workOrders: state.workOrders.map((wo) =>
        wo.id === workOrderId ? { ...wo, status: status as any } : wo
      ),
    }));
  },

  updateAlertStatus: (alertId: string, status: string) => {
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === alertId ? { ...a, status: status as any } : a
      ),
    }));
  },

  updateSystemSettings: (settings: Partial<SystemSettings>) => {
    set((state) => ({
      systemSettings: { ...state.systemSettings, ...settings },
    }));
  },

  getGenerationData: (stationId: string, days: number = 7) => {
    return generateMockGenerationData(stationId, days);
  },

  getUnreadMessagesCount: () => {
    const state = get();
    return state.messages.filter((m) => !m.isRead).length;
  },
}));
