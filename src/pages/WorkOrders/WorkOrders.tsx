import React, { useState } from 'react';
import {
  FileText,
  Wrench,
  User,
  MapPin,
  Clock,
  Search,
  Plus,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import {
  workOrderStatusNames,
  alertLevelNames,
  getStatusColorClass,
  formatDateTime,
  formatCurrency,
} from '../../utils';
import { WorkOrderStatus, AlertLevel } from '../../types';

const WorkOrders: React.FC = () => {
  const { workOrders, updateWorkOrderStatus } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<WorkOrderStatus | 'all'>('all');
  const [levelFilter, setLevelFilter] = useState<AlertLevel | 'all'>('all');

  const filteredOrders = workOrders.filter(wo => {
    const matchesSearch = wo.deviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      wo.faultDescription.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || wo.status === statusFilter;
    const matchesLevel = levelFilter === 'all' || wo.level === levelFilter;
    return matchesSearch && matchesStatus && matchesLevel;
  });

  return (
    <div className="animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">工单管理</h1>
          <p className="text-gray-500 mt-1">管理设备维修工单，跟踪处理进度</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          创建工单
        </button>
      </div>

      <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索工单、设备..."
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
            <option value="created">待分配</option>
            <option value="assigned">已分配</option>
            <option value="in_progress">处理中</option>
            <option value="completed">已完成</option>
            <option value="closed">已关闭</option>
          </select>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as any)}
            className="input-field w-40"
          >
            <option value="all">全部等级</option>
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
            <option value="critical">紧急</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {(['created', 'assigned', 'in_progress', 'completed', 'closed'] as const).map(status => (
          <div key={status} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getStatusColorClass(status)}`}>
                <FileText size={16} />
              </div>
              <span className="text-sm text-gray-600">{workOrderStatusNames[status]}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {workOrders.filter(wo => wo.status === status).length}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {filteredOrders.map(wo => (
          <div key={wo.id} className="bg-white rounded-2xl p-6 shadow-sm card-hover">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  wo.level === 'critical' ? 'bg-red-100 text-red-600' :
                  wo.level === 'high' ? 'bg-orange-100 text-orange-600' :
                  wo.level === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  <Wrench size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{wo.deviceName}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColorClass(wo.level)}`}>
                      {alertLevelNames[wo.level]}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColorClass(wo.status)}`}>
                      {workOrderStatusNames[wo.status]}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">
                    故障代码: {wo.faultCode} - {wo.faultDescription}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin size={16} className="text-gray-400" />
                {wo.stationName}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock size={16} className="text-gray-400" />
                创建于 {formatDateTime(wo.createdAt)}
              </div>
              {wo.assigneeName && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User size={16} className="text-gray-400" />
                  {wo.assigneeName}
                </div>
              )}
              {wo.distance !== undefined && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={16} className="text-gray-400" />
                  距离 {wo.distance} km
                </div>
              )}
            </div>

            {wo.report && (
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">维修报告</p>
                <p className="text-sm text-gray-600">{wo.report.description}</p>
                {wo.report.partsReplaced.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs text-gray-500 mb-1">更换配件:</p>
                    <div className="flex flex-wrap gap-2">
                      {wo.report.partsReplaced.map((part, i) => (
                        <span key={i} className="px-2 py-1 bg-white rounded text-xs text-gray-600">
                          {part.partName} × {part.quantity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-between">
              {wo.cost !== undefined && (
                <span className="text-sm font-medium text-primary-600">
                  维修成本: {formatCurrency(wo.cost)}
                </span>
              )}
              <div className="flex gap-2">
                {wo.status === 'created' && (
                  <button
                    onClick={() => updateWorkOrderStatus(wo.id, 'assigned')}
                    className="btn-primary text-sm"
                  >
                    智能派单
                  </button>
                )}
                {wo.status === 'assigned' && (
                  <button
                    onClick={() => updateWorkOrderStatus(wo.id, 'in_progress')}
                    className="btn-primary text-sm"
                  >
                    开始维修
                  </button>
                )}
                {wo.status === 'in_progress' && (
                  <button
                    onClick={() => updateWorkOrderStatus(wo.id, 'completed')}
                    className="btn-primary text-sm"
                  >
                    完成维修
                  </button>
                )}
                {wo.status === 'completed' && (
                  <button
                    onClick={() => updateWorkOrderStatus(wo.id, 'closed')}
                    className="btn-secondary text-sm"
                  >
                    关闭工单
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkOrders;
