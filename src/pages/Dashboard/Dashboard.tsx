import React from 'react';
import {
  Zap,
  Cpu,
  AlertTriangle,
  Wrench,
  ClipboardCheck,
  DollarSign,
  TrendingUp,
  BarChart3,
  Clock,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import StatCard from '../../components/cards/StatCard';
import {
  formatNumber,
  formatCurrency,
  formatDateTime,
  getStatusColorClass,
  deviceStatusNames,
  workOrderStatusNames,
  alertLevelNames,
  formatDate,
} from '../../utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const Dashboard: React.FC = () => {
  const {
    currentUser,
    devices,
    alerts,
    workOrders,
    stations,
    dailyReport,
    tradingStrategies,
    tradeRecords,
    monthlyReports,
    maintenanceSuggestions,
    inspectionTasks,
    getGenerationData,
  } = useAppStore();

  const role = currentUser?.role;
  const today = new Date().toISOString().split('T')[0];

  const generationData = getGenerationData('s1', 1).filter((_, i) => i % 2 === 0).map(d => ({
    time: new Date(d.timestamp).getHours() + ':00',
    power: d.power,
  }));

  const renderOperatorDashboard = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="设备总数"
          value={devices.length}
          unit="台"
          icon={<Cpu size={24} />}
          color="blue"
          trendLabel="所有电站"
        />
        <StatCard
          title="运行中"
          value={devices.filter(d => d.status === 'running').length}
          unit="台"
          icon={<CheckCircle2 size={24} />}
          color="green"
          trend={2.1}
          trendLabel="较昨日"
        />
        <StatCard
          title="故障预警"
          value={alerts.filter(a => !a.resolved).length}
          unit="条"
          icon={<AlertTriangle size={24} />}
          color="orange"
          trend={-15}
          trendLabel="较昨日"
        />
        <StatCard
          title="待处理工单"
          value={workOrders.filter(wo => wo.status === 'assigned' || wo.status === 'in_progress').length}
          unit="个"
          icon={<Wrench size={24} />}
          color="red"
          trendLabel="待您处理"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">今日发电趋势</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={generationData}>
                <defs>
                  <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0D5D4D" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0D5D4D" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <Tooltip />
                <Area type="monotone" dataKey="power" stroke="#0D5D4D" fillOpacity={1} fill="url(#colorPower)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">待处理故障预警</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto scrollbar-thin">
            {alerts.filter(a => !a.resolved).slice(0, 5).map(alert => (
              <div key={alert.id} className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-start gap-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColorClass(alert.level)}`}>
                    {alertLevelNames[alert.level]}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{alert.deviceName}</p>
                    <p className="text-xs text-gray-500 mt-0.5 truncate">{alert.description}</p>
                    <p className="text-xs text-gray-400 mt-1">{formatDateTime(alert.createdAt)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">预防性维护建议</h3>
          <div className="space-y-3">
            {maintenanceSuggestions.slice(0, 4).map(suggestion => (
              <div key={suggestion.id} className="flex items-center gap-4 p-3 rounded-xl border border-gray-100 hover:border-primary-200 transition-colors">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
                  <Wrench size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{suggestion.deviceName}</p>
                  <p className="text-xs text-gray-500">{suggestion.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">建议日期</p>
                  <p className="text-sm font-medium text-primary-600">{formatDate(suggestion.suggestedDate)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">我的巡检任务</h3>
          <div className="space-y-3">
            {inspectionTasks.filter(t => t.status !== 'completed').slice(0, 4).map(task => (
              <div key={task.id} className="flex items-center gap-4 p-3 rounded-xl border border-gray-100 hover:border-primary-200 transition-colors">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                  <ClipboardCheck size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{task.planName}</p>
                  <p className="text-xs text-gray-500">{task.points.length} 个巡检点</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                  task.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {task.status === 'pending' ? '待执行' : '进行中'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderDispatcherDashboard = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="今日巡检计划"
          value={inspectionTasks.filter(t => t.status === 'pending').length}
          unit="个"
          icon={<ClipboardCheck size={24} />}
          color="blue"
          trendLabel="待分配"
        />
        <StatCard
          title="进行中任务"
          value={inspectionTasks.filter(t => t.status === 'in_progress').length}
          unit="个"
          icon={<Clock size={24} />}
          color="orange"
          trendLabel="执行中"
        />
        <StatCard
          title="今日工单"
          value={workOrders.filter(wo => wo.status === 'created' || wo.status === 'assigned').length}
          unit="个"
          icon={<FileText size={24} />}
          color="red"
          trendLabel="待处理"
        />
        <StatCard
          title="完成率"
          value="87"
          unit="%"
          icon={<CheckCircle2 size={24} />}
          color="green"
          trend={5.2}
          trendLabel="较上周"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">待分配工单</h3>
          <div className="space-y-3">
            {workOrders.filter(wo => wo.status === 'created').map(wo => (
              <div key={wo.id} className="p-4 rounded-xl border border-gray-100 hover:border-primary-200 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-gray-900">{wo.deviceName}</p>
                    <p className="text-sm text-gray-500">{wo.faultDescription}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColorClass(wo.level)}`}>
                    {alertLevelNames[wo.level]}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">{formatDateTime(wo.createdAt)}</span>
                  <button className="text-primary-600 font-medium hover:text-primary-700">立即派单</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">设备状态分布</h3>
          <div className="grid grid-cols-2 gap-4">
            {(['running', 'warning', 'fault', 'offline'] as const).map(status => (
              <div key={status} className="p-4 rounded-xl border border-gray-100">
                <div className={`w-10 h-10 rounded-lg mb-3 flex items-center justify-center ${getStatusColorClass(status)}`}>
                  <Cpu size={20} />
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {devices.filter(d => d.status === status).length}
                </p>
                <p className="text-sm text-gray-500">{deviceStatusNames[status]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderTraderDashboard = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="今日总发电量"
          value={formatNumber(dailyReport.totalGeneration)}
          unit="MWh"
          icon={<Zap size={24} />}
          color="green"
          trend={8.5}
          trendLabel="较昨日"
        />
        <StatCard
          title="当前电价"
          value="0.42"
          unit="元/kWh"
          icon={<TrendingUp size={24} />}
          color="blue"
          trend={12}
          trendLabel="较昨日"
        />
        <StatCard
          title="待提交策略"
          value={tradingStrategies.filter(s => s.status === 'draft').length}
          unit="个"
          icon={<FileText size={24} />}
          color="orange"
          trendLabel="待审核"
        />
        <StatCard
          title="本月交易收入"
          value={formatCurrency(tradeRecords.reduce((sum, t) => sum + t.revenue, 0))}
          icon={<DollarSign size={24} />}
          color="purple"
          trend={6.8}
          trendLabel="较上月"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">电价预测曲线</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={generationData.map((d, i) => ({
                ...d,
                price: (0.35 + Math.sin(i / 3) * 0.1).toFixed(3),
              }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <Tooltip />
                <Line type="monotone" dataKey="price" stroke="#FF8A3D" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">最近交易记录</h3>
          <div className="space-y-3">
            {tradeRecords.slice(0, 5).map(record => (
              <div key={record.id} className="p-3 rounded-xl bg-gray-50">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900">{record.stationName}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColorClass(record.status)}`}>
                    {record.status === 'settled' ? '已结算' : record.status === 'confirmed' ? '已确认' : '待确认'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{record.power} MWh × {record.price} 元</span>
                  <span className="font-medium text-primary-600">{formatCurrency(record.revenue)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderFinanceDashboard = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="本月总收入"
          value={formatCurrency(monthlyReports.reduce((sum, r) => sum + r.totalRevenue, 0))}
          icon={<DollarSign size={24} />}
          color="green"
          trend={5.2}
          trendLabel="较上月"
        />
        <StatCard
          title="本月运维成本"
          value={formatCurrency(monthlyReports.reduce((sum, r) => sum + r.maintenanceCost, 0))}
          icon={<Wrench size={24} />}
          color="orange"
          trend={-3.1}
          trendLabel="较上月"
        />
        <StatCard
          title="本月净利润"
          value={formatCurrency(monthlyReports.reduce((sum, r) => sum + r.netProfit, 0))}
          icon={<TrendingUp size={24} />}
          color="blue"
          trend={7.8}
          trendLabel="较上月"
        />
        <StatCard
          title="待结算交易"
          value={tradeRecords.filter(t => t.status !== 'settled').length}
          unit="笔"
          icon={<FileText size={24} />}
          color="purple"
          trendLabel="待处理"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">各电站收益对比</h3>
          <div className="space-y-4">
            {monthlyReports.map(report => (
              <div key={report.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900">{report.stationName}</span>
                  <span className="text-sm font-bold text-primary-600">{formatCurrency(report.netProfit)}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"
                    style={{ width: `${(report.netProfit / 5000000) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>收入: {formatCurrency(report.totalRevenue)}</span>
                  <span>成本: {formatCurrency(report.maintenanceCost)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">待结算交易</h3>
          <div className="space-y-3">
            {tradeRecords.filter(t => t.status !== 'settled').map(record => (
              <div key={record.id} className="p-4 rounded-xl border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{record.stationName}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColorClass(record.status)}`}>
                    {tradeRecords.find(t => t.id === record.id)?.status === 'confirmed' ? '已确认' : '待确认'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">{formatDate(record.date)}</span>
                  <span className="font-bold text-primary-600">{formatCurrency(record.revenue)}</span>
                </div>
                <button className="w-full mt-3 py-1.5 bg-primary-50 text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors">
                  生成结算凭证
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  const renderManagementDashboard = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="总装机容量"
          value={stations.reduce((sum, s) => sum + s.capacity, 0)}
          unit="MW"
          icon={<Zap size={24} />}
          color="green"
          trendLabel="6个电站"
        />
        <StatCard
          title="今日发电量"
          value={formatNumber(dailyReport.totalGeneration)}
          unit="MWh"
          icon={<BarChart3 size={24} />}
          color="blue"
          trend={5.2}
          trendLabel="较昨日"
        />
        <StatCard
          title="设备可用率"
          value="97.8"
          unit="%"
          icon={<CheckCircle2 size={24} />}
          color="purple"
          trend={1.2}
          trendLabel="较上月"
        />
        <StatCard
          title="今日故障数"
          value={dailyReport.faultCount}
          unit="次"
          icon={<AlertTriangle size={24} />}
          color="red"
          trend={-25}
          trendLabel="较昨日"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">各电站运行数据</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">电站名称</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">发电效率</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">故障率</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">运维成本</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">今日发电</th>
                </tr>
              </thead>
              <tbody>
                {stations.map(station => (
                  <tr key={station.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{station.type === 'wind' ? '🌬️' : '☀️'}</span>
                        <div>
                          <p className="font-medium text-gray-900">{station.name}</p>
                          <p className="text-xs text-gray-400">{station.region}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-right py-3 px-4">
                      <span className={`font-medium ${station.efficiency >= 92 ? 'text-green-600' : 'text-yellow-600'}`}>
                        {station.efficiency}%
                      </span>
                    </td>
                    <td className="text-right py-3 px-4">
                      <span className={`font-medium ${station.faultRate <= 3 ? 'text-green-600' : 'text-red-600'}`}>
                        {station.faultRate}%
                      </span>
                    </td>
                    <td className="text-right py-3 px-4 font-medium text-gray-900">
                      {station.maintenanceCost} 万/月
                    </td>
                    <td className="text-right py-3 px-4 font-medium text-primary-600">
                      {station.dailyGeneration} MWh
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">系统运行日报</h3>
          <div className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl mb-4">
            <p className="text-sm text-primary-600 mb-1">{dailyReport.date}</p>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-primary-700">总发电量</span>
                <span className="font-bold text-primary-900">{dailyReport.totalGeneration} MWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-primary-700">等效利用小时</span>
                <span className="font-bold text-primary-900">{dailyReport.utilizationHours} h</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-primary-700">故障次数</span>
                <span className="font-bold text-primary-900">{dailyReport.faultCount} 次</span>
              </div>
            </div>
          </div>
          <button className="w-full py-2.5 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors">
            查看详细报表
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className="animate-fade-in-up">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          欢迎回来，{currentUser?.name}
        </h1>
        <p className="text-gray-500 mt-1">
          今天是 {formatDate(today)}，祝您工作顺利！
        </p>
      </div>

      {role === 'operator' && renderOperatorDashboard()}
      {role === 'dispatcher' && renderDispatcherDashboard()}
      {role === 'trader' && renderTraderDashboard()}
      {role === 'finance' && renderFinanceDashboard()}
      {role === 'executive' && renderManagementDashboard()}
    </div>
  );
};

export default Dashboard;
