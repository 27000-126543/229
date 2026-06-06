import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Zap,
  User,
  Lock,
  Eye,
  EyeOff,
  Wind,
  Sun,
  Cpu,
  ClipboardList,
  DollarSign,
  BarChart3,
} from 'lucide-react';
import { useAppStore } from '../../stores';
import { UserRole } from '../../types';
import { roleNames } from '../../utils';

interface RoleOption {
  value: UserRole;
  label: string;
  icon: React.ReactNode;
  description: string;
}

const roleOptions: RoleOption[] = [
  { value: 'operator', label: '运维人员', icon: <Cpu size={24} />, description: '设备监控、故障处理' },
  { value: 'dispatcher', label: '调度员', icon: <ClipboardList size={24} />, description: '巡检计划、任务调度' },
  { value: 'trader', label: '电力交易员', icon: <Zap size={24} />, description: '售电策略、交易管理' },
  { value: 'finance', label: '财务', icon: <DollarSign size={24} />, description: '成本核算、报表生成' },
  { value: 'executive', label: '管理层', icon: <BarChart3 size={24} />, description: '数据看板、决策支持' },
];

const Login: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('operator');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAppStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const success = await login(username || 'demo', password || 'demo', selectedRole);
    if (success) {
      navigate('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-dark-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 text-9xl">
            <Wind size={200} strokeWidth={1} className="text-white/30" />
          </div>
          <div className="absolute bottom-20 right-20 text-9xl">
            <Sun size={180} strokeWidth={1} className="text-yellow-300/30" />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Zap size={300} strokeWidth={0.5} className="text-white/10" />
          </div>
        </div>
        
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <Zap size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">智电运维</h1>
              <p className="text-white/70 text-sm">新能源电站全流程管理平台</p>
            </div>
          </div>
          
          <h2 className="text-4xl font-bold mb-4 leading-tight">
            智慧能源<br />
            <span className="text-primary-200">高效运维</span>
          </h2>
          <p className="text-white/80 text-lg mb-12 max-w-md">
            整合风电场与光伏电站的设备监控、故障预测、智能巡检、电力交易和财务管理，
            实现全流程数字化运营。
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-5">
              <div className="text-3xl font-bold mb-1">200+</div>
              <div className="text-white/70 text-sm">接入电站数量</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-5">
              <div className="text-3xl font-bold mb-1">5GW</div>
              <div className="text-white/70 text-sm">总装机容量</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-5">
              <div className="text-3xl font-bold mb-1">98.5%</div>
              <div className="text-white/70 text-sm">设备可用率</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-5">
              <div className="text-3xl font-bold mb-1">15%</div>
              <div className="text-white/70 text-sm">运维成本降低</div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
              <Zap size={24} className="text-white" />
            </div>
            <span className="text-xl font-bold text-primary-700">智电运维</span>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">欢迎登录</h2>
            <p className="text-gray-500 mb-6">请选择您的角色并登录系统</p>

            <div className="grid grid-cols-5 gap-2 mb-6">
              {roleOptions.map((role) => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setSelectedRole(role.value)}
                  className={`p-3 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-1 ${
                    selectedRole === role.value
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-500'
                  }`}
                  title={role.description}
                >
                  <div className={selectedRole === role.value ? 'text-primary-600' : 'text-gray-400'}>
                    {role.icon}
                  </div>
                  <span className="text-xs font-medium truncate w-full text-center">
                    {role.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="mb-6 p-4 bg-primary-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                  {roleOptions.find(r => r.value === selectedRole)?.icon}
                </div>
                <div>
                  <p className="font-medium text-primary-700">
                    {roleNames[selectedRole]}
                  </p>
                  <p className="text-xs text-primary-600">
                    {roleOptions.find(r => r.value === selectedRole)?.description}
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  用户名
                </label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="请输入用户名（可留空）"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  密码
                </label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="请输入密码（可留空）"
                    className="input-field pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                  <span className="text-gray-600">记住我</span>
                </label>
                <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
                  忘记密码？
                </a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-3 text-base flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  '登 录'
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-gray-400">
              登录即表示您同意我们的服务条款和隐私政策
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
