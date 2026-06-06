import React, { useState } from 'react';
import {
  ClipboardList,
  MapPin,
  User,
  Clock,
  Calendar,
  Search,
  Plus,
  Route,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import {
  formatDate,
  formatDateTime,
  getStatusColorClass,
  inspectionStatusNames,
  taskStatusNames,
} from '../../utils';
import { InspectionPlanStatus, InspectionTaskStatus } from '../../types';

const Inspection: React.FC = () => {
  const { inspectionPlans, inspectionTasks } = useAppStore();
  const [activeTab, setActiveTab] = useState<'plans' | 'tasks'>('plans');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPlans = inspectionPlans.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.stationName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTasks = inspectionTasks.filter(t =>
    t.deviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.inspectorName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">巡检管理</h1>
          <p className="text-gray-500 mt-1">制定巡检计划，管理巡检任务</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          创建巡检计划
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('plans')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'plans'
              ? 'bg-primary-600 text-white'
              : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          巡检计划
        </button>
        <button
          onClick={() => setActiveTab('tasks')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'tasks'
              ? 'bg-primary-600 text-white'
              : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          巡检任务
        </button>
      </div>

      <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={activeTab === 'plans' ? '搜索巡检计划...' : '搜索巡检任务...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10 w-full md:w-96"
          />
        </div>
      </div>

      {activeTab === 'plans' && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {(['draft', 'active', 'completed', 'cancelled'] as const).map(status => (
              <div key={status} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getStatusColorClass(status)}`}>
                    <ClipboardList size={16} />
                  </div>
                  <span className="text-sm text-gray-600">{inspectionStatusNames[status]}</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {inspectionPlans.filter(p => p.status === status).length}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            {filteredPlans.map(plan => (
              <div key={plan.id} className="bg-white rounded-2xl p-6 shadow-sm card-hover">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      plan.status === 'active' ? 'bg-primary-100 text-primary-600' :
                      plan.status === 'completed' ? 'bg-green-100 text-green-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      <ClipboardList size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColorClass(plan.status)}`}>
                          {inspectionStatusNames[plan.status]}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5">{plan.stationName}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={16} className="text-gray-400" />
                    {formatDate(plan.startDate)} - {formatDate(plan.endDate)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User size={16} className="text-gray-400" />
                    创建人: {plan.creatorName}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Route size={16} className="text-gray-400" />
                    {plan.deviceIds.length} 个设备
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={16} className="text-gray-400" />
                    预计 {plan.estimatedDuration} 分钟
                  </div>
                </div>

                {plan.optimizedRoute && plan.optimizedRoute.length > 0 && (
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <Route size={16} className="text-primary-600" />
                      最优巡检路线
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {plan.optimizedRoute.map((device, index) => (
                        <React.Fragment key={device}>
                          <span className="px-3 py-1 bg-white rounded-lg text-sm text-gray-700 shadow-sm">
                            {device}
                          </span>
                          {index < plan.optimizedRoute!.length - 1 && (
                            <MapPin size={14} className="text-gray-400" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  {plan.status === 'draft' && (
                    <>
                      <button className="btn-primary text-sm">发布计划</button>
                      <button className="btn-secondary text-sm">编辑</button>
                    </>
                  )}
                  {plan.status === 'active' && (
                    <button className="btn-primary text-sm">查看详情</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'tasks' && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {(['pending', 'in_progress', 'completed', 'skipped'] as const).map(status => (
              <div key={status} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getStatusColorClass(status)}`}>
                    {status === 'completed' ? <CheckCircle size={16} /> :
                     status === 'skipped' ? <AlertCircle size={16} /> :
                     <Clock size={16} />}
                  </div>
                  <span className="text-sm text-gray-600">{taskStatusNames[status]}</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {inspectionTasks.filter(t => t.status === status).length}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">设备名称</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">所属电站</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">巡检人员</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">计划时间</th>
                    <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">状态</th>
                    <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.map(task => (
                    <tr key={task.id} className="border-t border-gray-50 hover:bg-gray-50">
                      <td className="py-4 px-6 font-medium text-gray-900">{task.deviceName}</td>
                      <td className="py-4 px-6 text-gray-600">{task.stationName}</td>
                      <td className="py-4 px-6 text-gray-600">{task.inspectorName}</td>
                      <td className="py-4 px-6 text-gray-600">{formatDateTime(task.scheduledTime)}</td>
                      <td className="py-4 px-6 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColorClass(task.status)}`}>
                          {taskStatusNames[task.status]}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                          查看
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Inspection;
