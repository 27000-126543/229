import React, { useState } from 'react';
import {
  MapPin,
  BarChart3,
  Settings,
  Zap,
  AlertTriangle,
  DollarSign,
  TrendingUp,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import {
  formatNumber,
  formatCurrency,
} from '../../utils';
import { SystemSettings } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Management: React.FC = () => {
  const { stations, systemSettings, updateSystemSettings, dailyReport } = useAppStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'heatmap' | 'settings'>('overview');
  const [settings, setSettings] = useState<SystemSettings>(systemSettings);

  const handleSettingsSave = () => {
    updateSystemSettings(settings);
  };

  const efficiencyData = stations.map(s => ({
    name: s.name,
    efficiency: s.efficiency,
    capacity: s.capacity,
  }));

  const faultRateData = stations.map(s => ({
    name: s.name,
    faultRate: s.faultRate,
  }));

  const costData = stations.map(s => ({
    name: s.name,
    cost: s.maintenanceCost,
  }));

  const getHeatColor = (value: number, type: 'efficiency' | 'fault' | 'cost') => {
    if (type === 'efficiency') {
      if (value >= 95) return 'bg-green-500';
      if (value >= 85) return 'bg-green-400';
      if (value >= 75) return 'bg-yellow-400';
      return 'bg-red-400';
    }
    if (type === 'fault') {
      if (value <= 2) return 'bg-green-500';
      if (value <= 5) return 'bg-yellow-400';
      if (value <= 8) return 'bg-orange-400';
      return 'bg-red-500';
    }
    if (value <= 10000) return 'bg-green-500';
    if (value <= 20000) return 'bg-yellow-400';
    if (value <= 30000) return 'bg-orange-400';
    return 'bg-red-500';
  };

  return (
    <div className="animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">管理层驾驶舱</h1>
          <p className="text-gray-500 mt-1">全局数据视图，系统参数配置</p>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        {(['overview', 'heatmap', 'settings'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab === 'overview' ? '全局概览' : tab === 'heatmap' ? '区域热力图' : '系统设置'}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <Zap size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/80">总装机容量</p>
                  <p className="text-2xl font-bold">{formatNumber(stations.reduce((s, st) => s + st.capacity, 0))} MW</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/80">今日发电量</p>
                  <p className="text-2xl font-bold">{formatNumber(dailyReport.totalGeneration)} MWh</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/80">今日故障数</p>
                  <p className="text-2xl font-bold">{dailyReport.faultCount} 次</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <DollarSign size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/80">平均发电效率</p>
                  <p className="text-2xl font-bold">
                    {(stations.reduce((s, st) => s + st.efficiency, 0) / stations.length).toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">发电效率对比</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={efficiencyData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} stroke="#9CA3AF" width={80} />
                    <Tooltip />
                    <Bar dataKey="efficiency" radius={[0, 4, 4, 0]}>
                      {efficiencyData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.efficiency >= 90 ? '#0D5D4D' : entry.efficiency >= 80 ? '#FF8A3D' : '#EF4444'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">故障率对比</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={faultRateData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} stroke="#9CA3AF" width={80} />
                    <Tooltip />
                    <Bar dataKey="faultRate" radius={[0, 4, 4, 0]}>
                      {faultRateData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.faultRate <= 3 ? '#0D5D4D' : entry.faultRate <= 6 ? '#FF8A3D' : '#EF4444'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">运维成本对比</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={costData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} stroke="#9CA3AF" width={80} />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Bar dataKey="cost" radius={[0, 4, 4, 0]} fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'heatmap' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">区域电站分布热力图</h3>
            <p className="text-sm text-gray-500 mb-6">颜色越深表示指标越高</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
                  <Zap size={16} className="text-primary-600" />
                  发电效率 (%)
                </h4>
                <div className="space-y-3">
                  {stations.map(station => (
                    <div key={`eff-${station.id}`} className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded ${getHeatColor(station.efficiency, 'efficiency')}`} />
                      <span className="text-sm text-gray-600 flex-1">{station.name}</span>
                      <span className="text-sm font-semibold text-gray-900">{station.efficiency}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
                  <AlertTriangle size={16} className="text-orange-500" />
                  故障率 (%)
                </h4>
                <div className="space-y-3">
                  {stations.map(station => (
                    <div key={`fault-${station.id}`} className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded ${getHeatColor(station.faultRate, 'fault')}`} />
                      <span className="text-sm text-gray-600 flex-1">{station.name}</span>
                      <span className="text-sm font-semibold text-gray-900">{station.faultRate}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
                  <DollarSign size={16} className="text-blue-500" />
                  运维成本 (元)
                </h4>
                <div className="space-y-3">
                  {stations.map(station => (
                    <div key={`cost-${station.id}`} className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded ${getHeatColor(station.maintenanceCost, 'cost')}`} />
                      <span className="text-sm text-gray-600 flex-1">{station.name}</span>
                      <span className="text-sm font-semibold text-gray-900">{station.maintenanceCost.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stations.map(station => (
              <div key={station.id} className="bg-white rounded-2xl p-4 shadow-sm card-hover">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={16} className="text-primary-600" />
                  <span className="text-sm font-medium text-gray-900 truncate">{station.name}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">效率</span>
                    <span className="font-medium text-gray-900">{station.efficiency}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${getHeatColor(station.efficiency, 'efficiency')}`}
                      style={{ width: `${station.efficiency}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">故障</span>
                    <span className="font-medium text-gray-900">{station.faultRate}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${getHeatColor(station.faultRate, 'fault')}`}
                      style={{ width: `${station.faultRate * 10}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="max-w-3xl">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center">
                <Settings size={20} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">系统参数配置</h3>
                <p className="text-sm text-gray-500">调整运维优先级和电价浮动系数</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  运维优先级权重
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(settings.maintenancePriority).map(([key, value]) => (
                    <div key={key}>
                      <label className="text-xs text-gray-500 mb-1 block">
                        {key === 'faultRate' ? '故障率权重' : key === 'criticality' ? '重要性权重' : '时间权重'}
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="1"
                        step="0.1"
                        value={value}
                        onChange={(e) => setSettings({
                          ...settings,
                          maintenancePriority: {
                            ...settings.maintenancePriority,
                            [key]: parseFloat(e.target.value),
                          }
                        })}
                        className="input-field"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-2">三项权重之和建议为 1.0</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  电价浮动系数
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">高峰时段系数</label>
                    <input
                      type="number"
                      min="0.5"
                      max="3"
                      step="0.1"
                      value={settings.priceFloating.peak}
                      onChange={(e) => setSettings({
                        ...settings,
                        priceFloating: {
                          ...settings.priceFloating,
                          peak: parseFloat(e.target.value),
                        }
                      })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">谷段时段系数</label>
                    <input
                      type="number"
                      min="0.1"
                      max="1"
                      step="0.1"
                      value={settings.priceFloating.valley}
                      onChange={(e) => setSettings({
                        ...settings,
                        priceFloating: {
                          ...settings.priceFloating,
                          valley: parseFloat(e.target.value),
                        }
                      })}
                      className="input-field"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  消息通知设置
                </label>
                <div className="space-y-3">
                  {Object.entries(settings.notificationEnabled).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <span className="text-sm text-gray-700">
                        {key === 'alert' ? '故障预警通知' : 
                         key === 'workOrder' ? '工单分配通知' :
                         key === 'trade' ? '交易确认通知' : '财务结算通知'}
                      </span>
                      <button
                        onClick={() => setSettings({
                          ...settings,
                          notificationEnabled: {
                            ...settings.notificationEnabled,
                            [key]: !value,
                          }
                        })}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          value ? 'bg-primary-600' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                          value ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button className="btn-secondary">取消</button>
                <button onClick={handleSettingsSave} className="btn-primary">保存设置</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Management;
