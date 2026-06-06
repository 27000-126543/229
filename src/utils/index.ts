import { UserRole, AlertLevel, DeviceStatus, WorkOrderStatus, TradeStatus, InspectionPlanStatus, InspectionTaskStatus, MessageType } from '../types';

export const roleNames: Record<UserRole, string> = {
  operator: '运维人员',
  dispatcher: '调度员',
  trader: '电力交易员',
  finance: '财务',
  executive: '管理层',
  admin: '系统管理员',
};

export const alertLevelNames: Record<AlertLevel, string> = {
  low: '低',
  medium: '中',
  high: '高',
  critical: '紧急',
};

export const deviceStatusNames: Record<DeviceStatus, string> = {
  running: '运行中',
  warning: '预警',
  fault: '故障',
  offline: '离线',
};

export const workOrderStatusNames: Record<WorkOrderStatus, string> = {
  created: '待分配',
  assigned: '已分配',
  in_progress: '处理中',
  completed: '已完成',
  closed: '已关闭',
};

export const tradeStatusNames: Record<TradeStatus, string> = {
  pending: '待确认',
  confirmed: '已确认',
  settled: '已结算',
};

export const formatNumber = (num: number, decimals: number = 2): string => {
  return num.toLocaleString('zh-CN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

export const formatCurrency = (amount: number): string => {
  return '¥' + formatNumber(amount, 2);
};

export const formatDateTime = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

export const formatTime = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDuration = (minutes: number): string => {
  if (minutes < 60) return `${minutes}分钟`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}小时${mins}分钟` : `${hours}小时`;
};

export const getStatusColorClass = (status: DeviceStatus | AlertLevel | WorkOrderStatus | TradeStatus | InspectionPlanStatus | InspectionTaskStatus): string => {
  const colorMap: Record<string, string> = {
    running: 'status-running',
    warning: 'status-warning',
    fault: 'status-fault',
    offline: 'status-offline',
    low: 'level-low',
    medium: 'level-medium',
    high: 'level-high',
    critical: 'level-critical',
    created: 'bg-gray-100 text-gray-700',
    assigned: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-yellow-100 text-yellow-700',
    completed: 'bg-green-100 text-green-700',
    closed: 'bg-gray-100 text-gray-500',
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    settled: 'bg-green-100 text-green-700',
    draft: 'bg-gray-100 text-gray-700',
    active: 'bg-primary-100 text-primary-700',
    cancelled: 'bg-red-100 text-red-700',
    skipped: 'bg-orange-100 text-orange-700',
  };
  return colorMap[status] || 'bg-gray-100 text-gray-700';
};

export const getDeviceTypeIcon = (type: 'wind' | 'solar'): string => {
  return type === 'wind' ? '🌬️' : '☀️';
};

export const getDeviceTypeName = (type: 'wind' | 'solar'): string => {
  return type === 'wind' ? '风力发电' : '光伏发电';
};

export const getMessageTypeIcon = (type: string): string => {
  const iconMap: Record<string, string> = {
    alert: '⚠️',
    workorder: '🔧',
    inspection: '📋',
    trading: '⚡',
    finance: '💰',
    daily: '📊',
  };
  return iconMap[type] || '📢';
};

export const getMessageTypeName = (type: string): string => {
  const nameMap: Record<string, string> = {
    alert: '故障预警',
    workorder: '工单通知',
    inspection: '巡检通知',
    trading: '交易通知',
    finance: '财务通知',
    daily: '运行日报',
  };
  return nameMap[type] || '系统通知';
};

export const inspectionStatusNames: Record<InspectionPlanStatus, string> = {
  draft: '草稿',
  active: '进行中',
  completed: '已完成',
  cancelled: '已取消',
};

export const taskStatusNames: Record<InspectionTaskStatus, string> = {
  pending: '待执行',
  in_progress: '执行中',
  completed: '已完成',
  skipped: '已跳过',
};

export const messageTypeNames: Record<MessageType, string> = {
  alert: '故障预警',
  workOrder: '工单通知',
  trade: '交易通知',
  finance: '财务通知',
  system: '系统通知',
};
