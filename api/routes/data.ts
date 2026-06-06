import { Router, type Request, type Response } from 'express';
import {
  mockStations,
  mockDevices,
  mockAlerts,
  mockMaintenanceSuggestions,
  mockInspectionPlans,
  mockInspectionTasks,
  mockWorkOrders,
  mockPricePredictions,
  mockTradingStrategies,
  mockTradeRecords,
  mockMonthlyReports,
  mockCostDetails,
  mockMessages,
  mockSystemSettings,
  mockDailyReport,
  generateMockGenerationData,
} from '../data/index.js';

const router = Router();

router.get('/stations', (req: Request, res: Response) => {
  res.json({ success: true, data: mockStations });
});

router.get('/devices', (req: Request, res: Response) => {
  const { stationId, status, type } = req.query;
  let devices = [...mockDevices];
  if (stationId) devices = devices.filter(d => d.stationId === stationId);
  if (status) devices = devices.filter(d => d.status === status);
  if (type) devices = devices.filter(d => d.type === type);
  res.json({ success: true, data: devices });
});

router.get('/devices/:id', (req: Request, res: Response) => {
  const device = mockDevices.find(d => d.id === req.params.id);
  if (device) {
    res.json({ success: true, data: device });
  } else {
    res.status(404).json({ success: false, error: '设备不存在' });
  }
});

router.get('/alerts', (req: Request, res: Response) => {
  const { resolved, level } = req.query;
  let alerts = [...mockAlerts];
  if (resolved !== undefined) alerts = alerts.filter(a => a.resolved === (resolved === 'true'));
  if (level) alerts = alerts.filter(a => a.level === level);
  res.json({ success: true, data: alerts });
});

router.get('/maintenance-suggestions', (req: Request, res: Response) => {
  res.json({ success: true, data: mockMaintenanceSuggestions });
});

router.get('/inspection/plans', (req: Request, res: Response) => {
  res.json({ success: true, data: mockInspectionPlans });
});

router.get('/inspection/tasks', (req: Request, res: Response) => {
  res.json({ success: true, data: mockInspectionTasks });
});

router.get('/workorders', (req: Request, res: Response) => {
  const { status, level } = req.query;
  let orders = [...mockWorkOrders];
  if (status) orders = orders.filter(o => o.status === status);
  if (level) orders = orders.filter(o => o.level === level);
  res.json({ success: true, data: orders });
});

router.put('/workorders/:id/status', (req: Request, res: Response) => {
  const { status } = req.body;
  const order = mockWorkOrders.find(o => o.id === req.params.id);
  if (order) {
    (order as any).status = status;
    res.json({ success: true, data: order });
  } else {
    res.status(404).json({ success: false, error: '工单不存在' });
  }
});

router.get('/trading/price-predictions', (req: Request, res: Response) => {
  res.json({ success: true, data: mockPricePredictions });
});

router.get('/trading/strategies', (req: Request, res: Response) => {
  res.json({ success: true, data: mockTradingStrategies });
});

router.get('/trading/records', (req: Request, res: Response) => {
  res.json({ success: true, data: mockTradeRecords });
});

router.get('/finance/monthly-reports', (req: Request, res: Response) => {
  res.json({ success: true, data: mockMonthlyReports });
});

router.get('/finance/costs', (req: Request, res: Response) => {
  res.json({ success: true, data: mockCostDetails });
});

router.get('/messages', (req: Request, res: Response) => {
  const { type, isRead } = req.query;
  let messages = [...mockMessages];
  if (type) messages = messages.filter(m => m.type === type);
  if (isRead !== undefined) messages = messages.filter(m => m.isRead === (isRead === 'true'));
  res.json({ success: true, data: messages });
});

router.put('/messages/:id/read', (req: Request, res: Response) => {
  const message = mockMessages.find(m => m.id === req.params.id);
  if (message) {
    (message as any).isRead = true;
    res.json({ success: true, data: message });
  } else {
    res.status(404).json({ success: false, error: '消息不存在' });
  }
});

router.get('/settings', (req: Request, res: Response) => {
  res.json({ success: true, data: mockSystemSettings });
});

router.put('/settings', (req: Request, res: Response) => {
  Object.assign(mockSystemSettings, req.body);
  res.json({ success: true, data: mockSystemSettings });
});

router.get('/daily-report', (req: Request, res: Response) => {
  res.json({ success: true, data: mockDailyReport });
});

router.get('/generation-data', (req: Request, res: Response) => {
  const { stationId, days } = req.query;
  const data = generateMockGenerationData(stationId as string || 'all', parseInt(days as string) || 7);
  res.json({ success: true, data });
});

export default router;
