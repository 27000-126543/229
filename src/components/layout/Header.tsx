import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Search,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import { formatDate } from '../../utils';

const Header: React.FC = () => {
  const { currentUser, stations, selectedStation, setSelectedStation, getUnreadMessagesCount, messages } = useAppStore();
  const navigate = useNavigate();
  const [showStationDropdown, setShowStationDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = getUnreadMessagesCount();

  const currentStation = selectedStation === 'all' 
    ? { name: '全部电站' } 
    : stations.find(s => s.id === selectedStation) || { name: '全部电站' };

  const userMessages = messages.slice(0, 5);

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6">
      <div className="flex items-center gap-6">
        <div className="relative">
          <button
            onClick={() => setShowStationDropdown(!showStationDropdown)}
            className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <MapPin size={16} className="text-primary-600" />
            <span className="text-sm font-medium text-gray-700">{currentStation.name}</span>
            <ChevronDown size={16} className="text-gray-400" />
          </button>
          {showStationDropdown && (
            <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
              <button
                onClick={() => { setSelectedStation('all'); setShowStationDropdown(false); }}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
              >
                全部电站
              </button>
              {stations.map(station => (
                <button
                  key={station.id}
                  onClick={() => { setSelectedStation(station.id); setShowStationDropdown(false); }}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                >
                  {station.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="搜索设备、工单、电站..."
            className="w-64 pl-10 pr-4 py-2 bg-gray-50 border-0 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-500">
          {formatDate(new Date().toISOString())}
        </div>

        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Bell size={20} className="text-gray-600" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-accent-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 z-50">
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900">消息通知</h3>
              </div>
              <div className="max-h-80 overflow-y-auto scrollbar-thin">
                {userMessages.length > 0 ? (
                  userMessages.map(msg => (
                    <div
                      key={msg.id}
                      onClick={() => {
                        navigate('/messages');
                        setShowNotifications(false);
                      }}
                      className={`p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${
                        !msg.isRead ? 'bg-primary-50/30' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-lg">
                          {msg.type === 'alert' && '⚠️'}
                          {msg.type === 'workOrder' && '🔧'}
                          {msg.type === 'trade' && '⚡'}
                          {msg.type === 'finance' && '💰'}
                          {msg.type === 'system' && '📊'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{msg.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{msg.content}</p>
                          <p className="text-xs text-gray-400 mt-1">{formatDate(msg.createdAt)}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-gray-500 text-sm">
                    暂无消息
                  </div>
                )}
              </div>
              <div className="p-3 border-t border-gray-100">
                <button
                  onClick={() => {
                    navigate('/messages');
                    setShowNotifications(false);
                  }}
                  className="w-full text-center text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  查看全部消息
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name}
            className="w-9 h-9 rounded-full bg-primary-100"
          />
          <div>
            <p className="text-sm font-medium text-gray-900">{currentUser?.name}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
