import React, { useState } from 'react';
import {
  Zap,
  TrendingUp,
  FileText,
  DollarSign,
  Search,
  Plus,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import {
  formatNumber,
  formatCurrency,
  formatDate,
  getStatusColorClass,
  tradeStatusNames,
} from '../../utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, BarChart, Bar } from 'recharts';

const Trading: React.FC = () => {
  const { stations, pricePredictions, tradingStrategies, tradeRecords, dailyReport } = useAppStore();
  const [selectedStation, setSelectedStation] = useState('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'strategy' | 'records'>('overview');

  const priceData = pricePredictions.slice(0, 24).map(p => ({
    time: new Date(p.timestamp).getHours() + ':00',
    price: p.price,
    predicted: p.predicted,
  }));

  const stationStats = stations.map(s => ({
    name: s.name,
    generation: s.dailyGeneration,
    capacity: s.capacity,
  }));

  return (
    <div className="animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">电力交易中心</h1>
          <p className="text-gray-500 mt-1">查看实时发电量，制定最优售电策略</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          新建售电策略
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        {(['overview', 'strategy', 'records'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab === 'overview' ? '交易概览' : tab === 'strategy' ? '售电策略' : '交易记录'}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                  <Zap size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">今日发电量</p>
                  <p className="text-2xl font-bold text-gray-900">{formatNumber(dailyReport.totalGeneration)} MWh</p>
                </div>
              </div>
              <p className="text-xs text-green-600">↑ 较昨日 +8.5%</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">当前电价</p>
                  <p className="text-2xl font-bold text-gray-900">0.42 元/kWh</p>
                </div>
              </div>
              <p className="text-xs text-green-600">↑ 较昨日 +12%</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <FileText size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">待提交策略</p>
                  <p className="text-2xl font-bold text-gray-900">{tradingStrategies.filter(s => s.status === 'draft').length}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500">需要审核</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                  <DollarSign size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">本月交易收入</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(tradeRecords.reduce((sum, t) => sum + t.revenue, 0))}</p>
                </div>
              </div>
              <p className="text-xs text-green-600">↑ 较上月 +6.8%</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">电价预测曲线</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={priceData}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF8A3D" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#FF8A3D" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="time" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                    <Tooltip />
                    <Area type="monotone" dataKey="price" stroke="#FF8A3D" fillOpacity={1} fill="url(#colorPrice)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">各电站发电量对比</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stationStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#9CA3AF" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                    <Tooltip />
                    <Bar dataKey="generation" fill="#0D5D4D" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'strategy' && (
        <div className="space-y-4">
          {tradingStrategies.map(strategy => (
            <div key={strategy.id} className="bg-white rounded-2xl p-6 shadow-sm card-hover">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{strategy.name}</h3>
                    <p className="text-sm text-gray-500">
                      {strategy.stationName} · {formatDate(strategy.date)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-500">预期收益</p>
                    <p className="text-lg font-bold text-primary-600">{formatCurrency(strategy.expectedRevenue)}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    strategy.status === 'draft' ? 'bg-yellow-100 text-yellow-700' :
                    strategy.status === 'submitted' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {strategy.status === 'draft' ? '草稿' : strategy.status === 'submitted' ? '已提交' : '已执行'}
                  </span>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-4">
                {strategy.timeSlots.map(slot => (
                  <div key={slot.id} className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-sm font-medium text-gray-900">{slot.startTime} - {slot.endTime}</p>
                    <p className="text-xs text-gray-500 mt-1">{slot.power} MWh × {slot.price} 元</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'records' && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">电站名称</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">交易日期</th>
                  <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">交易电量</th>
                  <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">成交电价</th>
                  <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">交易收入</th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">状态</th>
                </tr>
              </thead>
              <tbody>
                {tradeRecords.map(record => (
                  <tr key={record.id} className="border-t border-gray-50 hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-900">{record.stationName}</td>
                    <td className="py-4 px-6 text-gray-600">{formatDate(record.date)}</td>
                    <td className="py-4 px-6 text-right text-gray-900">{record.power} MWh</td>
                    <td className="py-4 px-6 text-right text-gray-900">{record.price} 元/kWh</td>
                    <td className="py-4 px-6 text-right font-semibold text-primary-600">{formatCurrency(record.revenue)}</td>
                    <td className="py-4 px-6 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColorClass(record.status)}`}>
                        {tradeStatusNames[record.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Trading;
