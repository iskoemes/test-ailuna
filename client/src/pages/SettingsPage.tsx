import React from 'react';
import { User, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

const SettingsPage = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Настройки аккаунта</h1>
        <p className="text-slate-500 text-sm">Управляйте своим профилем и настройками</p>
      </div>

      <div className="card space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold">
            {user?.name?.[0]?.toUpperCase() || <User size={32} />}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">{user?.name}</h2>
            <p className="text-slate-500">{user?.email}</p>
          </div>
        </div>

        <div className="h-px bg-slate-100 w-full"></div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-500 mb-1">Роль аккаунта</label>
            <p className="text-slate-800 font-medium capitalize">{user?.role?.toLowerCase() || 'Пользователь'}</p>
          </div>
        </div>
      </div>

      <div>
        <button 
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors font-medium"
        >
          <LogOut size={18} />
          Выйти из аккаунта
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
