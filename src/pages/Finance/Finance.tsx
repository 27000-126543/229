import React, { useState } from 'react';
import {
  DollarSign,
  TrendingUp,
  FileText,
  Download,
  Search,
  Calendar,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import {
  formatNumber,
  formatCurrency,
  formatDate,
} from '../../utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';

const Finance: React.FC = () => {
  const { monthlyReports, costDetails, tradeRecords } = useAppStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'income' | 'cost' | 'reports'>('overview');

  const totalRevenue = monthlyReports.reduce((sum, r) => sum + r.totalRevenue, 0);
  const totalCost = monthlyReports.reduce((sum, r) => sum + r.maintenanceCost, 0);
  const totalProfit = monthlyReports.reduce((sum, r) => sum + r.netProfit, 0);

  const revenueData = monthlyReports.map(r => ({
    month: `${r.month}月`,
    revenue: r.totalRevenue / 10000,
    cost: r.maintenanceCost / 10000,
    profit: r.netProfit / 10000,
  }));

  const costTypeData = [
    { name: '配件采购', value: costDetails.filter(c => c.type === 'part').reduce((s, c) => s + c.amount, 0), color: '#0D5D4D' },
    { name: '人工费用', value: costDetails.filter(c => c.type === 'labor').reduce((s, c) => s + c.amount, 0), color: '#FF8A3D' },
    { name: '维护材料', value: costDetails.filter(c => c.type === 'maintenance').reduce((s, c) => s + c.amount, 0), color: '#3B82F6' },
    { name: '其他费用', value: costDetails.filter(c => c.type === 'other').reduce((s, c) => s + c.amount, 0), color: '#8B5CF6' },
  ];

  return (
    <div className="animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">财务管理</h1>
          <p className="text-gray-500 mt-1">交易记录、成本核算、财务报表</p>
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Download size={18} />
          导出报表
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        {(['overview', 'income', 'cost', 'reports'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab === 'overview' ? '财务概览' : tab === 'income' ? '收入明细' : tab === 'cost' ? '成本明细' : '月度报表'}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">本月总收入</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
                </div>
              </div>
              <p className="text-xs text-green-600">↑ 较上月 +5.2%</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <FileText size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">本月运维成本</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalCost)}</p>
                </div>
              </div>
              <p className="text-xs text-green-600">↓ 较上月 -3.1%</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                  <DollarSign size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">本月净利润</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalProfit)}</p>
                </div>
              </div>
              <p className="text-xs text-green-600">↑ 较上月 +7.8%</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                  <Calendar size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">待结算交易</p>
                  <p className="text-2xl font-bold text-gray-900">{tradeRecords.filter(t => t.status !== 'settled').length} 笔</p>
                </div>
              </div>
              <p className="text-xs text-gray-500">待处理</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">收支趋势</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" name="收入(万)" stroke="#0D5D4D" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="cost" name="成本(万)" stroke="#FF8A3D" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="profit" name="利润(万)" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">成本构成</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={costTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {costTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {costTypeData.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-gray-600">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'income' && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索交易记录..."
                className="input-field pl-10 w-80"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">电站名称</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">交易日期</th>
                  <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">电量(MWh)</th>
                  <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">电价(元)</th>
                  <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">收入</th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">状态</th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-gray-600">操作</th>
                </tr>
              </thead>
              <tbody>
                {tradeRecords.map(record => (
                  <tr key={record.id} className="border-t border-gray-50 hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-900">{record.stationName}</td>
                    <td className="py-4 px-6 text-gray-600">{formatDate(record.date)}</td>
                    <td className="py-4 px-6 text-right text-gray-900">{record.power}</td>
                    <td className="py-4 px-6 text-right text-gray-900">{record.price}</td>
                    <td className="py-4 px-6 text-right font-semibold text-green-600">{formatCurrency(record.revenue)}</td>
                    <td className="py-4 px-6 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        record.status === 'settled' ? 'bg-green-100 text-green-700' :
                        record.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {record.status === 'settled' ? '已结算' : record.status === 'confirmed' ? '已确认' : '待确认'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      {record.status === 'settled' && (
                        <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1 mx-auto">
                          <Download size={14} />
                          凭证
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'cost' && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">日期</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">类型</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">描述</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">所属电站</th>
                  <th className="text-right py-4 px-6 text-sm font-semibold text-gray-600">金额</th>
                </tr>
              </thead>
              <tbody>
                {costDetails.map(cost => (
                  <tr key={cost.id} className="border-t border-gray-50 hover:bg-gray-50">
                    <td className="py-4 px-6 text-gray-600">{formatDate(cost.date)}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        cost.type === 'part' ? 'bg-blue-100 text-blue-700' :
                        cost.type === 'labor' ? 'bg-purple-100 text-purple-700' :
                        cost.type === 'maintenance' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {cost.type === 'part' ? '配件' : cost.type === 'labor' ? '人工' : cost.type === 'maintenance' ? '维护' : '其他'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-900">{cost.description}</td>
                    <td className="py-4 px-6 text-gray-600">{cost.stationName}</td>
                    <td className="py-4 px-6 text-right font-semibold text-red-600">-{formatCurrency(cost.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="space-y-4">
          {monthlyReports.map(report => (
            <div key={report.id} className="bg-white rounded-2xl p-6 shadow-sm card-hover">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{report.stationName}</h3>
                  <p className="text-sm text-gray-500">{report.year}年{report.month}月</p>
                </div>
                <button className="btn-secondary text-sm flex items-center gap-2">
                  <Download size={16} />
                  下载报表
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">总发电量</p>
                  <p className="text-lg font-bold text-gray-900">{formatNumber(report.totalGeneration)} MWh</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">总收入</p>
                  <p className="text-lg font-bold text-green-600">{formatCurrency(report.totalRevenue)}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">运维成本</p>
                  <p className="text-lg font-bold text-orange-600">{formatCurrency(report.maintenanceCost)}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">净利润</p>
                  <p className="text-lg font-bold text-blue-600">{formatCurrency(report.netProfit)}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">利用小时</p>
                  <p className="text-lg font-bold text-gray-900">{report.utilizationHours} h</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">可用率</p>
                  <p className="text-lg font-bold text-primary-600">{report.availabilityRate}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Finance;
