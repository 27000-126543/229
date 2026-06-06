import React, { useState } from 'react';
import {
  Cpu,
  Wind,
  Sun,
  Thermometer,
  Gauge,
  Search,
  Filter,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import {
  deviceStatusNames,
  getStatusColorClass,
  getDeviceTypeIcon,
  formatDate,
} from '../../utils';
import { DeviceStatus, DeviceType } from '../../types';

const Devices: React.FC = () => {
  const { devices, alerts } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<DeviceStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<DeviceType | 'all'>('all');

  const filteredDevices = devices.filter(device => {
    const matchesSearch = device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.stationName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || device.status === statusFilter;
    const matchesType = typeFilter === 'all' || device.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">设备监控</h1>
          <p className="text-gray-500 mt-1">实时监控所有电站设备运行状态</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索设备名称、电站..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="input-field w-40"
          >
            <option value="all">全部状态</option>
            <option value="running">运行中</option>
            <option value="warning">预警</option>
            <option value="fault">故障</option>
            <option value="offline">离线</option>
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
            className="input-field w-40"
          >
            <option value="all">全部类型</option>
            <option value="wind">风力发电</option>
            <option value="solar">光伏发电</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {(['running', 'warning', 'fault', 'offline'] as const).map(status => (
          <div key={status} className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getStatusColorClass(status)}`}>
                <Cpu size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {devices.filter(d => d.status === status).length}
                </p>
                <p className="text-sm text-gray-500">{deviceStatusNames[status]}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">设备信息</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">所属电站</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">运行状态</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">当前功率</th>
                <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">温度</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">上次维护</th>
              </tr>
            </thead>
            <tbody>
              {filteredDevices.map(device => (
                <tr key={device.id} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        device.type === 'wind_turbine' ? 'bg-blue-50 text-blue-600' : 'bg-yellow-50 text-yellow-600'
                      }`}>
                        {device.type === 'wind_turbine' ? <Wind size={20} /> : <Sun size={20} />}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{device.name}</p>
                        <p className="text-xs text-gray-400">
                          额定功率 {device.ratedPower} MW
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{device.stationName}</td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${getStatusColorClass(device.status)}`}>
                      <span className={`w-2 h-2 rounded-full ${
                        device.status === 'running' ? 'bg-green-500 animate-pulse' :
                        device.status === 'warning' ? 'bg-yellow-500 animate-pulse' :
                        device.status === 'fault' ? 'bg-red-500' : 'bg-gray-400'
                      }`} />
                      {deviceStatusNames[device.status]}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Gauge size={16} className="text-primary-600" />
                      <span className="font-medium text-gray-900">{device.power} MW</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Thermometer size={16} className={device.temperature > 60 ? 'text-red-500' : 'text-gray-400'} />
                      <span className={`font-medium ${device.temperature > 60 ? 'text-red-600' : 'text-gray-900'}`}>
                        {device.temperature}°C
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{formatDate(device.lastMaintenance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {alerts.filter(a => !a.resolved).length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">故障预警列表</h2>
          <div className="grid gap-4">
            {alerts.filter(a => !a.resolved).map(alert => (
              <div key={alert.id} className="bg-white rounded-2xl p-5 shadow-sm border-l-4 border-accent-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColorClass(alert.level)}`}>
                        {alert.level === 'critical' ? '紧急' : alert.level === 'high' ? '高' : alert.level === 'medium' ? '中' : '低'}
                      </span>
                      <span className="text-sm font-medium text-gray-900">{alert.deviceName}</span>
                      <span className="text-sm text-gray-400">-</span>
                      <span className="text-sm text-gray-600">{alert.type}</span>
                    </div>
                    <p className="text-sm text-gray-600">{alert.description}</p>
                    <p className="text-xs text-primary-600 mt-2">💡 建议：{alert.suggestion}</p>
                  </div>
                  <button className="btn-primary text-sm">处理</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Devices;
