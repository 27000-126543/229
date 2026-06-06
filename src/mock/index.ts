import {
  User,
  Device,
  Alert,
  MaintenanceSuggestion,
  InspectionPlan,
  InspectionTask,
  WorkOrder,
  PricePrediction,
  TradingStrategy,
  TradeRecord,
  MonthlyReport,
  CostDetail,
  Station,
  Message,
  SystemSettings,
  DailyReport,
} from '../types';

export const mockUsers: User[] = [
  { id: '1', username: 'admin', name: '系统管理员', role: 'admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin', phone: '13800138000', email: 'admin@greenpower.com' },
  { id: '2', username: 'ops_zhang', name: '张运维', role: 'operator', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhang', phone: '13800138001', email: 'zhang@greenpower.com', stationIds: ['1', '2'] },
  { id: '3', username: 'dispatch_li', name: '李调度', role: 'dispatcher', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=li', phone: '13800138002', email: 'li@greenpower.com' },
  { id: '4', username: 'trader_wang', name: '王交易', role: 'trader', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang', phone: '13800138003', email: 'wang@greenpower.com' },
  { id: '5', username: 'finance_chen', name: '陈财务', role: 'finance', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chen', phone: '13800138004', email: 'chen@greenpower.com' },
  { id: '6', username: 'exec_lin', name: '林总', role: 'executive', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lin', phone: '13800138005', email: 'lin@greenpower.com' },
];

export const mockStations: Station[] = [
  { id: '1', name: '内蒙古风电场', type: 'wind', region: '华北', capacity: 200, efficiency: 92.5, faultRate: 3.2, dailyGeneration: 4500, maintenanceCost: 25000, status: 'running', address: '内蒙古自治区赤峰市' },
  { id: '2', name: '新疆光伏电站', type: 'solar', region: '西北', capacity: 150, efficiency: 88.3, faultRate: 2.8, dailyGeneration: 3200, maintenanceCost: 18000, status: 'running', address: '新疆维吾尔自治区乌鲁木齐市' },
  { id: '3', name: '甘肃风电基地', type: 'wind', region: '西北', capacity: 300, efficiency: 95.1, faultRate: 1.9, dailyGeneration: 6800, maintenanceCost: 32000, status: 'running', address: '甘肃省酒泉市' },
  { id: '4', name: '青海光伏电站', type: 'solar', region: '西北', capacity: 250, efficiency: 91.8, faultRate: 2.5, dailyGeneration: 5200, maintenanceCost: 22000, status: 'running', address: '青海省西宁市' },
  { id: '5', name: '河北风电场', type: 'wind', region: '华北', capacity: 180, efficiency: 87.6, faultRate: 4.1, dailyGeneration: 3800, maintenanceCost: 28000, status: 'warning', address: '河北省张家口市' },
  { id: '6', name: '江苏光伏电站', type: 'solar', region: '华东', capacity: 100, efficiency: 85.2, faultRate: 3.8, dailyGeneration: 2100, maintenanceCost: 15000, status: 'running', address: '江苏省徐州市' },
];

export const mockDevices: Device[] = [
  { id: '1', name: 'WTG-001号风机', type: 'wind_turbine', stationId: '1', stationName: '内蒙古风电场', status: 'running', power: 2.5, temperature: 45.2, lastMaintenance: '2024-01-15', installDate: '2020-06-01', ratedPower: 3.0, model: 'GW121-3.0MW' },
  { id: '2', name: 'WTG-002号风机', type: 'wind_turbine', stationId: '1', stationName: '内蒙古风电场', status: 'running', power: 2.8, temperature: 42.8, lastMaintenance: '2024-01-20', installDate: '2020-06-01', ratedPower: 3.0, model: 'GW121-3.0MW' },
  { id: '3', name: 'WTG-003号风机', type: 'wind_turbine', stationId: '1', stationName: '内蒙古风电场', status: 'warning', power: 1.2, temperature: 68.5, lastMaintenance: '2023-12-10', installDate: '2020-06-15', ratedPower: 3.0, model: 'GW121-3.0MW' },
  { id: '4', name: 'PV-001号光伏阵列', type: 'pv_panel', stationId: '2', stationName: '新疆光伏电站', status: 'running', power: 1.8, temperature: 38.2, lastMaintenance: '2024-01-18', installDate: '2021-03-01', ratedPower: 2.0, model: 'JKM395M-72HL4' },
  { id: '5', name: 'PV-002号光伏阵列', type: 'pv_panel', stationId: '2', stationName: '新疆光伏电站', status: 'fault', power: 0, temperature: 42.1, lastMaintenance: '2023-11-25', installDate: '2021-03-01', ratedPower: 2.0, model: 'JKM395M-72HL4' },
  { id: '6', name: 'WTG-101号风机', type: 'wind_turbine', stationId: '3', stationName: '甘肃风电基地', status: 'running', power: 2.9, temperature: 40.5, lastMaintenance: '2024-01-22', installDate: '2019-09-01', ratedPower: 3.2, model: 'GW130-3.2MW' },
  { id: '7', name: 'WTG-102号风机', type: 'wind_turbine', stationId: '3', stationName: '甘肃风电基地', status: 'running', power: 3.0, temperature: 39.8, lastMaintenance: '2024-01-25', installDate: '2019-09-01', ratedPower: 3.2, model: 'GW130-3.2MW' },
  { id: '8', name: 'PV-201号光伏阵列', type: 'pv_panel', stationId: '4', stationName: '青海光伏电站', status: 'running', power: 2.2, temperature: 36.5, lastMaintenance: '2024-01-12', installDate: '2021-06-01', ratedPower: 2.5, model: 'JKM410M-72HL4' },
  { id: '9', name: 'WTG-201号风机', type: 'wind_turbine', stationId: '5', stationName: '河北风电场', status: 'running', power: 2.1, temperature: 44.2, lastMaintenance: '2023-12-20', installDate: '2020-12-01', ratedPower: 2.5, model: 'GW115-2.5MW' },
  { id: '10', name: 'WTG-202号风机', type: 'wind_turbine', stationId: '5', stationName: '河北风电场', status: 'offline', power: 0, temperature: 25.0, lastMaintenance: '2023-10-15', installDate: '2020-12-01', ratedPower: 2.5, model: 'GW115-2.5MW' },
  { id: '11', name: 'PV-301号光伏阵列', type: 'pv_panel', stationId: '6', stationName: '江苏光伏电站', status: 'running', power: 1.5, temperature: 40.0, lastMaintenance: '2024-01-08', installDate: '2022-01-01', ratedPower: 1.75, model: 'JKM380M-72HL4' },
  { id: '12', name: 'PV-302号光伏阵列', type: 'pv_panel', stationId: '6', stationName: '江苏光伏电站', status: 'warning', power: 1.0, temperature: 52.3, lastMaintenance: '2023-11-30', installDate: '2022-01-01', ratedPower: 1.75, model: 'JKM380M-72HL4' },
];

export const mockAlerts: Alert[] = [
  { id: '1', deviceId: '3', deviceName: 'WTG-003号风机', stationId: '1', stationName: '内蒙古风电场', level: 'high', type: 'temperature', description: '齿轮箱温度异常升高', value: 68.5, threshold: 65, timestamp: new Date(Date.now() - 3600000).toISOString(), createdAt: new Date(Date.now() - 3600000).toISOString(), resolved: false, suggestion: '立即检查齿轮箱润滑油，必要时更换' },
  { id: '2', deviceId: '10', deviceName: 'WTG-202号风机', stationId: '5', stationName: '河北风电场', level: 'critical', type: 'offline', description: '设备离线超过2小时', value: 0, threshold: 0, timestamp: new Date(Date.now() - 7200000).toISOString(), createdAt: new Date(Date.now() - 7200000).toISOString(), resolved: false, suggestion: '立即前往现场检查通信模块和供电系统' },
  { id: '3', deviceId: '5', deviceName: 'PV-002号光伏阵列', stationId: '2', stationName: '新疆光伏电站', level: 'high', type: 'inverter', description: '逆变器故障', value: 0, threshold: 0, timestamp: new Date(Date.now() - 1800000).toISOString(), createdAt: new Date(Date.now() - 1800000).toISOString(), resolved: false, suggestion: '建议更换IGBT模块' },
  { id: '4', deviceId: '12', deviceName: 'PV-302号光伏阵列', stationId: '6', stationName: '江苏光伏电站', level: 'medium', type: 'performance', description: '发电效率低于预期', value: 82, threshold: 85, timestamp: new Date(Date.now() - 5400000).toISOString(), createdAt: new Date(Date.now() - 5400000).toISOString(), resolved: false, suggestion: '建议清洁光伏板表面' },
  { id: '5', deviceId: '9', deviceName: 'WTG-201号风机', stationId: '5', stationName: '河北风电场', level: 'low', type: 'vibration', description: '轻微振动异常', value: 4.2, threshold: 4.0, timestamp: new Date(Date.now() - 10800000).toISOString(), createdAt: new Date(Date.now() - 10800000).toISOString(), resolved: true, suggestion: '下次巡检时重点检查轴承' },
];

export const mockMaintenanceSuggestions: MaintenanceSuggestion[] = [
  { id: '1', deviceId: '3', deviceName: 'WTG-003号风机', stationId: '1', stationName: '内蒙古风电场', priority: 'high', type: 'predictive', description: '基于温度趋势分析，建议近期检查齿轮箱润滑油', estimatedTime: 120, parts: ['齿轮箱润滑油 5L'], createdAt: new Date(Date.now() - 86400000).toISOString(), suggestedDate: '2024-01-30' },
  { id: '2', deviceId: '10', deviceName: 'WTG-202号风机', stationId: '5', stationName: '河北风电场', priority: 'critical', type: 'corrective', description: '设备离线，需现场排查通信模块和供电系统', estimatedTime: 180, parts: ['通信模块', '电源控制器'], createdAt: new Date(Date.now() - 7200000).toISOString(), suggestedDate: '2024-01-29' },
  { id: '3', deviceId: '5', deviceName: 'PV-002号光伏阵列', stationId: '2', stationName: '新疆光伏电站', priority: 'high', type: 'corrective', description: '逆变器故障，建议更换IGBT模块', estimatedTime: 240, parts: ['IGBT模块', '散热风扇'], createdAt: new Date(Date.now() - 3600000).toISOString(), suggestedDate: '2024-01-29' },
  { id: '4', deviceId: '12', deviceName: 'PV-302号光伏阵列', stationId: '6', stationName: '江苏光伏电站', priority: 'medium', type: 'preventive', description: '建议清洁光伏板表面，提升发电效率', estimatedTime: 60, parts: [], createdAt: new Date(Date.now() - 172800000).toISOString(), suggestedDate: '2024-02-01' },
];

export const mockInspectionPlans: InspectionPlan[] = [
  { id: '1', name: '内蒙古风电场周巡检', stationId: '1', stationName: '内蒙古风电场', status: 'active', startDate: '2024-01-29', endDate: '2024-01-29', deviceIds: ['1', '2', '3'], creatorId: '3', creatorName: '李调度', estimatedDuration: 180, optimizedRoute: ['WTG-001号风机', 'WTG-002号风机', 'WTG-003号风机'], createdAt: new Date(Date.now() - 86400000).toISOString() },
  { id: '2', name: '新疆光伏电站月度巡检', stationId: '2', stationName: '新疆光伏电站', status: 'draft', startDate: '2024-02-01', endDate: '2024-02-02', deviceIds: ['4', '5'], creatorId: '3', creatorName: '李调度', estimatedDuration: 240, createdAt: new Date(Date.now() - 43200000).toISOString() },
];

export const mockInspectionTasks: InspectionTask[] = [
  { id: '1', planId: '1', planName: '内蒙古风电场周巡检', deviceId: '1', deviceName: 'WTG-001号风机', stationId: '1', stationName: '内蒙古风电场', inspectorId: '2', inspectorName: '张运维', status: 'completed', scheduledTime: new Date(Date.now() - 86400000).toISOString(), completedTime: new Date(Date.now() - 82800000).toISOString(), notes: '设备运行正常', points: ['外观检查', '温度检测', '振动检测', '油位检查'] },
  { id: '2', planId: '1', planName: '内蒙古风电场周巡检', deviceId: '2', deviceName: 'WTG-002号风机', stationId: '1', stationName: '内蒙古风电场', inspectorId: '2', inspectorName: '张运维', status: 'in_progress', scheduledTime: new Date(Date.now() - 3600000).toISOString(), notes: '', points: ['外观检查', '温度检测', '振动检测', '油位检查'] },
  { id: '3', planId: '1', planName: '内蒙古风电场周巡检', deviceId: '3', deviceName: 'WTG-003号风机', stationId: '1', stationName: '内蒙古风电场', inspectorId: '2', inspectorName: '张运维', status: 'pending', scheduledTime: new Date(Date.now() + 3600000).toISOString(), notes: '', points: ['外观检查', '温度检测', '振动检测', '油位检查'] },
];

export const mockWorkOrders: WorkOrder[] = [
  { id: '1', deviceId: '5', deviceName: 'PV-002号光伏阵列', stationId: '2', stationName: '新疆光伏电站', faultCode: 'INV-001', faultDescription: '逆变器过压保护', level: 'high', status: 'completed', assigneeId: '2', assigneeName: '张运维', distance: 15.5, createdAt: new Date(Date.now() - 172800000).toISOString(), completedAt: new Date(Date.now() - 86400000).toISOString(), cost: 12500, report: { description: '更换了IGBT模块和驱动板，设备已恢复正常运行', partsReplaced: [{ partName: 'IGBT模块', quantity: 1, cost: 8000 }, { partName: '驱动板', quantity: 1, cost: 3500 }, { partName: '导热硅脂', quantity: 1, cost: 1000 }] } },
  { id: '2', deviceId: '10', deviceName: 'WTG-202号风机', stationId: '5', stationName: '河北风电场', faultCode: 'COM-003', faultDescription: '通信模块故障', level: 'critical', status: 'in_progress', assigneeId: '2', assigneeName: '张运维', distance: 8.2, createdAt: new Date(Date.now() - 7200000).toISOString() },
  { id: '3', deviceId: '3', deviceName: 'WTG-003号风机', stationId: '1', stationName: '内蒙古风电场', faultCode: 'TEMP-001', faultDescription: '齿轮箱温度过高', level: 'high', status: 'assigned', assigneeId: '2', assigneeName: '张运维', distance: 5.5, createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: '4', deviceId: '12', deviceName: 'PV-302号光伏阵列', stationId: '6', stationName: '江苏光伏电站', faultCode: 'PERF-002', faultDescription: '发电效率偏低', level: 'medium', status: 'created', createdAt: new Date(Date.now() - 1800000).toISOString() },
];

const now = new Date();
export const mockPricePredictions: PricePrediction[] = Array.from({ length: 48 }, (_, i) => {
  const hour = i % 24;
  const basePrice = hour >= 8 && hour <= 22 ? 0.45 : 0.32;
  return {
    id: `price-${i}`,
    timestamp: new Date(now.getTime() + i * 3600000).toISOString(),
    price: basePrice + Math.random() * 0.1 - 0.05,
    predicted: true,
  };
});

export const mockTradingStrategies: TradingStrategy[] = [
  { id: '1', name: '内蒙古风电场01月29日售电策略', stationId: '1', stationName: '内蒙古风电场', date: '2024-01-29', status: 'executed', expectedRevenue: 185000, timeSlots: [{ id: 's1', startTime: '08:00', endTime: '12:00', power: 15, price: 0.42 }, { id: 's2', startTime: '14:00', endTime: '18:00', power: 18, price: 0.45 }, { id: 's3', startTime: '19:00', endTime: '22:00', power: 12, price: 0.48 }], createdAt: new Date(Date.now() - 259200000).toISOString() },
  { id: '2', name: '新疆光伏电站01月29日售电策略', stationId: '2', stationName: '新疆光伏电站', date: '2024-01-29', status: 'submitted', expectedRevenue: 128000, timeSlots: [{ id: 's1', startTime: '10:00', endTime: '16:00', power: 20, price: 0.43 }], createdAt: new Date(Date.now() - 86400000).toISOString() },
  { id: '3', name: '甘肃风电基地01月30日售电策略', stationId: '3', stationName: '甘肃风电基地', date: '2024-01-30', status: 'draft', expectedRevenue: 256000, timeSlots: [{ id: 's1', startTime: '00:00', endTime: '08:00', power: 25, price: 0.35 }, { id: 's2', startTime: '09:00', endTime: '23:00', power: 30, price: 0.44 }], createdAt: new Date(Date.now() - 43200000).toISOString() },
];

export const mockTradeRecords: TradeRecord[] = [
  { id: '1', stationId: '1', stationName: '内蒙古风电场', date: '2024-01-28', power: 42, price: 0.42, revenue: 176400, status: 'settled', strategyId: '1', createdAt: new Date(Date.now() - 172800000).toISOString() },
  { id: '2', stationId: '2', stationName: '新疆光伏电站', date: '2024-01-28', power: 30, price: 0.43, revenue: 129000, status: 'confirmed', strategyId: '1', createdAt: new Date(Date.now() - 172800000).toISOString() },
  { id: '3', stationId: '3', stationName: '甘肃风电基地', date: '2024-01-28', power: 65, price: 0.41, revenue: 266500, status: 'settled', createdAt: new Date(Date.now() - 172800000).toISOString() },
  { id: '4', stationId: '4', stationName: '青海光伏电站', date: '2024-01-28', power: 48, price: 0.42, revenue: 201600, status: 'pending', createdAt: new Date(Date.now() - 172800000).toISOString() },
  { id: '5', stationId: '5', stationName: '河北风电场', date: '2024-01-28', power: 35, price: 0.40, revenue: 140000, status: 'settled', createdAt: new Date(Date.now() - 172800000).toISOString() },
];

export const mockMonthlyReports: MonthlyReport[] = [
  { id: '1', stationId: '1', stationName: '内蒙古风电场', year: 2024, month: 1, totalGeneration: 126000, totalRevenue: 5292000, maintenanceCost: 250000, netProfit: 5042000, utilizationHours: 210, availabilityRate: 97.5, faultCount: 8 },
  { id: '2', stationId: '2', stationName: '新疆光伏电站', year: 2024, month: 1, totalGeneration: 89600, totalRevenue: 3852800, maintenanceCost: 180000, netProfit: 3672800, utilizationHours: 186, availabilityRate: 98.2, faultCount: 5 },
  { id: '3', stationId: '3', stationName: '甘肃风电基地', year: 2024, month: 1, totalGeneration: 190400, totalRevenue: 7806400, maintenanceCost: 320000, netProfit: 7486400, utilizationHours: 238, availabilityRate: 98.8, faultCount: 6 },
  { id: '4', stationId: '4', stationName: '青海光伏电站', year: 2024, month: 1, totalGeneration: 145600, totalRevenue: 6115200, maintenanceCost: 220000, netProfit: 5895200, utilizationHours: 194, availabilityRate: 97.9, faultCount: 7 },
];

export const mockCostDetails: CostDetail[] = [
  { id: '1', date: '2024-01-28', type: 'part', description: 'IGBT模块更换', amount: 8000, stationId: '2', stationName: '新疆光伏电站', workOrderId: '1' },
  { id: '2', date: '2024-01-28', type: 'labor', description: '维修人工费', amount: 2000, stationId: '2', stationName: '新疆光伏电站', workOrderId: '1' },
  { id: '3', date: '2024-01-27', type: 'maintenance', description: '齿轮箱润滑油', amount: 3500, stationId: '1', stationName: '内蒙古风电场', workOrderId: '3' },
  { id: '4', date: '2024-01-26', type: 'part', description: '通信模块', amount: 4200, stationId: '5', stationName: '河北风电场', workOrderId: '2' },
  { id: '5', date: '2024-01-25', type: 'other', description: '设备检测费', amount: 1500, stationId: '6', stationName: '江苏光伏电站' },
  { id: '6', date: '2024-01-24', type: 'maintenance', description: '光伏板清洁服务', amount: 5000, stationId: '6', stationName: '江苏光伏电站' },
  { id: '7', date: '2024-01-23', type: 'part', description: '散热风扇', amount: 800, stationId: '2', stationName: '新疆光伏电站', workOrderId: '1' },
];

export const mockMessages: Message[] = [
  { id: '1', type: 'alert', title: '故障预警：WTG-003号风机温度异常', content: '内蒙古风电场WTG-003号风机齿轮箱温度达到68.5°C，超过阈值65°C，请及时处理。', isRead: false, createdAt: new Date(Date.now() - 3600000).toISOString(), attachmentName: '温度趋势报告.pdf' },
  { id: '2', type: 'workOrder', title: '新工单分配：WTG-202号风机维修', content: '河北风电场WTG-202号风机通信故障，已分配给张运维，请尽快前往处理。', isRead: false, createdAt: new Date(Date.now() - 7200000).toISOString(), attachmentName: '工单详情.pdf' },
  { id: '3', type: 'trade', title: '交易确认：01月28日售电交易', content: '内蒙古风电场01月28日售电交易已确认，交易电量42MWh，收入176,400元。', isRead: true, createdAt: new Date(Date.now() - 86400000).toISOString(), attachmentName: '交易确认单.pdf' },
  { id: '4', type: 'finance', title: '财务结算：01月月度报表已生成', content: '各电站01月财务报表已生成，请及时查看并下载相关凭证。', isRead: false, createdAt: new Date(Date.now() - 172800000).toISOString(), attachmentName: '01月财务报表.zip' },
  { id: '5', type: 'system', title: '运行日报：2024年01月28日', content: '昨日总发电量265MWh，等效利用小时数4.2h，故障次数3次。详情请查看附件。', isRead: true, createdAt: new Date(Date.now() - 259200000).toISOString(), attachmentName: '运行日报.pdf' },
  { id: '6', type: 'workOrder', title: '工单完成：PV-002号逆变器维修', content: '新疆光伏电站PV-002号光伏阵列逆变器故障已修复，成本12,500元。', isRead: true, createdAt: new Date(Date.now() - 345600000).toISOString() },
];

export const mockSystemSettings: SystemSettings = {
  maintenancePriority: {
    faultRate: 0.4,
    criticality: 0.35,
    time: 0.25,
  },
  priceFloating: {
    peak: 1.5,
    valley: 0.6,
  },
  notificationEnabled: {
    alert: true,
    workOrder: true,
    trade: true,
    finance: true,
  },
};

export const mockDailyReport: DailyReport = {
  date: '2024-01-29',
  totalGeneration: 2650,
  utilizationHours: 4.2,
  faultCount: 3,
  stationReports: [
    { stationId: '1', stationName: '内蒙古风电场', generation: 4500, utilizationHours: 5.6, faultCount: 1 },
    { stationId: '2', stationName: '新疆光伏电站', generation: 3200, utilizationHours: 4.8, faultCount: 1 },
    { stationId: '3', stationName: '甘肃风电基地', generation: 6800, utilizationHours: 5.1, faultCount: 0 },
    { stationId: '4', stationName: '青海光伏电站', generation: 5200, utilizationHours: 4.6, faultCount: 0 },
    { stationId: '5', stationName: '河北风电场', generation: 3800, utilizationHours: 4.7, faultCount: 1 },
    { stationId: '6', stationName: '江苏光伏电站', generation: 2100, utilizationHours: 3.8, faultCount: 0 },
  ],
};

export const generateMockGenerationData = (stationId: string, days: number = 7) => {
  const data: { timestamp: string; power: number }[] = [];
  const now = new Date();
  for (let i = days * 24 - 1; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 3600000);
    const hour = date.getHours();
    const isDay = hour >= 6 && hour <= 20;
    data.push({
      timestamp: date.toISOString(),
      power: isDay ? Math.floor(Math.random() * 2 + 1.5) : Math.floor(Math.random() * 1 + 0.5),
    });
  }
  return data;
};
