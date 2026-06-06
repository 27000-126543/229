export type UserRole = 'operator' | 'dispatcher' | 'trader' | 'finance' | 'executive' | 'admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  username: string;
  avatar: string;
  phone?: string;
  email?: string;
  stationIds?: string[];
}

export type DeviceType = 'wind_turbine' | 'pv_panel' | 'inverter' | 'transformer';
export type DeviceStatus = 'running' | 'warning' | 'fault' | 'offline';

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  stationId: string;
  stationName: string;
  status: DeviceStatus;
  power: number;
  temperature: number;
  lastMaintenance: string;
  installDate?: string;
  ratedPower?: number;
  model?: string;
  capacity?: number;
}

export type AlertLevel = 'low' | 'medium' | 'high' | 'critical';

export interface Alert {
  id: string;
  deviceId: string;
  deviceName: string;
  stationId: string;
  stationName: string;
  level: AlertLevel;
  type: string;
  description: string;
  value: number;
  threshold: number;
  timestamp: string;
  createdAt: string;
  resolved: boolean;
  suggestion?: string;
}

export interface MaintenanceSuggestion {
  id: string;
  deviceId: string;
  deviceName: string;
  stationId: string;
  stationName: string;
  priority: AlertLevel;
  type: 'predictive' | 'preventive' | 'corrective';
  description: string;
  estimatedTime: number;
  parts: string[];
  createdAt: string;
  suggestedDate: string;
}

export type InspectionPlanStatus = 'draft' | 'active' | 'completed' | 'cancelled';

export type InspectionTaskStatus = 'pending' | 'in_progress' | 'completed' | 'skipped';

export interface InspectionPlan {
  id: string;
  name: string;
  stationId: string;
  stationName: string;
  status: InspectionPlanStatus;
  startDate: string;
  endDate: string;
  deviceIds: string[];
  creatorId: string;
  creatorName: string;
  estimatedDuration: number;
  optimizedRoute?: string[];
  createdAt: string;
}

export interface InspectionTask {
  id: string;
  planId: string;
  planName: string;
  deviceId: string;
  deviceName: string;
  stationId: string;
  stationName: string;
  inspectorId: string;
  inspectorName: string;
  status: InspectionTaskStatus;
  scheduledTime: string;
  completedTime?: string;
  notes?: string;
  points?: string[];
}

export type WorkOrderStatus = 'created' | 'assigned' | 'in_progress' | 'completed' | 'closed';

export interface PartReplacement {
  partName: string;
  quantity: number;
  cost?: number;
}

export interface MaintenanceReport {
  description: string;
  partsReplaced: PartReplacement[];
}

export interface WorkOrder {
  id: string;
  deviceId: string;
  deviceName: string;
  stationId: string;
  stationName: string;
  faultCode: string;
  faultDescription: string;
  level: AlertLevel;
  status: WorkOrderStatus;
  assigneeId?: string;
  assigneeName?: string;
  distance?: number;
  report?: MaintenanceReport;
  cost?: number;
  createdAt: string;
  completedAt?: string;
}

export interface PricePrediction {
  id: string;
  timestamp: string;
  price: number;
  predicted: boolean;
}

export interface TradingSlot {
  id: string;
  startTime: string;
  endTime: string;
  power: number;
  price: number;
}

export type StrategyStatus = 'draft' | 'submitted' | 'executed';

export interface TradingStrategy {
  id: string;
  name: string;
  stationId: string;
  stationName: string;
  date: string;
  expectedRevenue: number;
  timeSlots: TradingSlot[];
  status: StrategyStatus;
  createdAt: string;
}

export type TradeStatus = 'pending' | 'confirmed' | 'settled';

export interface TradeRecord {
  id: string;
  strategyId?: string;
  stationId: string;
  stationName: string;
  date: string;
  power: number;
  price: number;
  revenue: number;
  status: TradeStatus;
  createdAt: string;
}

export interface MonthlyReport {
  id: string;
  stationId: string;
  stationName: string;
  year: number;
  month: number;
  totalGeneration: number;
  totalRevenue: number;
  maintenanceCost: number;
  netProfit: number;
  utilizationHours: number;
  faultCount: number;
  availabilityRate: number;
}

export type CostType = 'maintenance' | 'part' | 'labor' | 'other';

export interface CostDetail {
  id: string;
  date: string;
  type: CostType;
  description: string;
  amount: number;
  stationId?: string;
  stationName: string;
  workOrderId?: string;
}

export interface Station {
  id: string;
  name: string;
  type: 'wind' | 'solar';
  region: string;
  capacity: number;
  efficiency: number;
  faultRate: number;
  dailyGeneration: number;
  maintenanceCost: number;
  status: DeviceStatus;
  address?: string;
}

export type MessageType = 'alert' | 'workOrder' | 'trade' | 'finance' | 'system';

export interface Message {
  id: string;
  type: MessageType;
  title: string;
  content: string;
  isRead: boolean;
  createdAt: string;
  attachmentName?: string;
}

export interface SystemSettings {
  maintenancePriority: {
    faultRate: number;
    criticality: number;
    time: number;
  };
  priceFloating: {
    peak: number;
    valley: number;
  };
  notificationEnabled: {
    alert: boolean;
    workOrder: boolean;
    trade: boolean;
    finance: boolean;
  };
}

export interface StationDailyReport {
  stationId: string;
  stationName: string;
  generation: number;
  utilizationHours: number;
  faultCount: number;
}

export interface DailyReport {
  date: string;
  totalGeneration: number;
  utilizationHours: number;
  faultCount: number;
  stationReports: StationDailyReport[];
}
