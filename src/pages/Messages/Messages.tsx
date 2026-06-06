import React, { useState } from 'react';
import {
  Bell,
  AlertTriangle,
  FileText,
  DollarSign,
  Wrench,
  Check,
  Download,
  Search,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import { formatDateTime, messageTypeNames } from '../../utils';
import { MessageType } from '../../types';

const Messages: React.FC = () => {
  const { messages, markMessageRead } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<MessageType | 'all'>('all');
  const [readFilter, setReadFilter] = useState<'all' | 'unread' | 'read'>('all');

  const filteredMessages = messages.filter(msg => {
    const matchesSearch = msg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || msg.type === typeFilter;
    const matchesRead = readFilter === 'all' || 
      (readFilter === 'unread' && !msg.isRead) ||
      (readFilter === 'read' && msg.isRead);
    return matchesSearch && matchesType && matchesRead;
  });

  const getTypeIcon = (type: MessageType) => {
    switch (type) {
      case 'alert': return <AlertTriangle size={20} />;
      case 'workOrder': return <Wrench size={20} />;
      case 'trade': return <FileText size={20} />;
      case 'finance': return <DollarSign size={20} />;
      default: return <Bell size={20} />;
    }
  };

  const getTypeColor = (type: MessageType) => {
    switch (type) {
      case 'alert': return 'bg-orange-100 text-orange-600';
      case 'workOrder': return 'bg-blue-100 text-blue-600';
      case 'trade': return 'bg-green-100 text-green-600';
      case 'finance': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const unreadCount = messages.filter(m => !m.isRead).length;

  return (
    <div className="animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">消息中心</h1>
          <p className="text-gray-500 mt-1">
            共 {messages.length} 条消息，{unreadCount} 条未读
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索消息..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
            className="input-field w-40"
          >
            <option value="all">全部类型</option>
            <option value="alert">故障预警</option>
            <option value="workOrder">工单通知</option>
            <option value="trade">交易通知</option>
            <option value="finance">财务通知</option>
            <option value="system">系统通知</option>
          </select>
          <select
            value={readFilter}
            onChange={(e) => setReadFilter(e.target.value as any)}
            className="input-field w-40"
          >
            <option value="all">全部状态</option>
            <option value="unread">未读</option>
            <option value="read">已读</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {(['alert', 'workOrder', 'trade', 'finance', 'system'] as const).map(type => (
          <div key={type} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getTypeColor(type)}`}>
                {getTypeIcon(type)}
              </div>
              <span className="text-sm text-gray-600">{messageTypeNames[type]}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {messages.filter(m => m.type === type && !m.isRead).length}
            </p>
            <p className="text-xs text-gray-400">未读</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {filteredMessages.map(msg => (
          <div
            key={msg.id}
            className={`bg-white rounded-2xl p-5 shadow-sm card-hover transition-all ${
              !msg.isRead ? 'border-l-4 border-l-primary-500 bg-primary-50/30' : ''
            }`}
            onClick={() => !msg.isRead && markMessageRead(msg.id)}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${getTypeColor(msg.type)}`}>
                {getTypeIcon(msg.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <h3 className={`font-semibold ${!msg.isRead ? 'text-gray-900' : 'text-gray-600'}`}>
                      {msg.title}
                    </h3>
                    {!msg.isRead && (
                      <span className="w-2 h-2 bg-primary-500 rounded-full" />
                    )}
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">
                    {formatDateTime(msg.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-3">{msg.content}</p>
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                    {messageTypeNames[msg.type]}
                  </span>
                  {msg.attachmentName && (
                    <button className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-700 font-medium">
                      <Download size={14} />
                      {msg.attachmentName}
                    </button>
                  )}
                  {!msg.isRead && (
                    <button className="flex items-center gap-1 text-xs text-green-600 hover:text-green-700 font-medium ml-auto">
                      <Check size={14} />
                      标记已读
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredMessages.length === 0 && (
          <div className="bg-white rounded-2xl p-12 shadow-sm text-center">
            <Bell size={48} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">暂无消息</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
