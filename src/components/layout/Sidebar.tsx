import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Cpu,
  Wrench,
  ClipboardList,
  FileText,
  Zap,
  DollarSign,
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import { roleNames } from '../../utils';
import { UserRole } from '../../types';

interface MenuItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const menuItems: MenuItem[] = [
  { path: '/dashboard', label: '工作台', icon: <LayoutDashboard size={20} />, roles: ['operator', 'dispatcher', 'trader', 'finance', 'executive', 'admin'] },
  { path: '/devices', label: '设备监控', icon: <Cpu size={20} />, roles: ['operator', 'executive', 'admin'] },
  { path: '/inspection', label: '巡检管理', icon: <ClipboardList size={20} />, roles: ['dispatcher', 'operator', 'admin'] },
  { path: '/workorders', label: '工单管理', icon: <FileText size={20} />, roles: ['operator', 'dispatcher', 'finance', 'admin'] },
  { path: '/trading', label: '电力交易', icon: <Zap size={20} />, roles: ['trader', 'executive', 'admin'] },
  { path: '/finance', label: '财务管理', icon: <DollarSign size={20} />, roles: ['finance', 'executive', 'admin'] },
  { path: '/management', label: '管理驾驶舱', icon: <BarChart3 size={20} />, roles: ['executive', 'admin'] },
  { path: '/messages', label: '消息中心', icon: <Bell size={20} />, roles: ['operator', 'dispatcher', 'trader', 'finance', 'executive', 'admin'] },
];

const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { currentUser, logout, getUnreadMessagesCount } = useAppStore();
  const navigate = useNavigate();
  const unreadCount = getUnreadMessagesCount();

  const filteredMenuItems = menuItems.filter((item) =>
    currentUser ? item.roles.includes(currentUser.role) : false
  );

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div
      className={`h-screen bg-white border-r border-gray-100 flex flex-col transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg text-primary-700">智电运维</span>
          </div>
        )}
        {collapsed && (
          <div className="w-full flex justify-center">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-400"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {currentUser && !collapsed && (
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-10 h-10 rounded-full bg-primary-100"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">{currentUser.name}</p>
              <p className="text-xs text-gray-500">{roleNames[currentUser.role]}</p>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 p-3 overflow-y-auto scrollbar-thin">
        <ul className="space-y-1">
          {filteredMenuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  } ${collapsed ? 'justify-center' : ''}`
                }
              >
                <span className="flex-shrink-0 relative">
                  {item.icon}
                  {item.path === '/messages' && unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </span>
                {!collapsed && <span className="text-sm">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-3 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg w-full text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <LogOut size={20} />
          {!collapsed && <span className="text-sm">退出登录</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
