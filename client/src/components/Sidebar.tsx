import React from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { LayoutDashboard, Trash2, Clock, Settings, HardDrive } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const links = [
    { to: '/', icon: LayoutDashboard, label: 'Панель управления' },
    { to: '/recent', icon: Clock, label: 'Недавние' },
    { to: '/trash', icon: Trash2, label: 'Корзина' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col p-4">
      <div className="flex items-center gap-2 px-2 py-6 mb-4">
        <div className="bg-blue-600 p-2 rounded-lg">
          <HardDrive className="text-white" size={24} />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-800">CloudStorage</span>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            <link.icon size={20} />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-1">
        <Link 
          to="/settings"
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
            location.pathname === '/settings' 
              ? 'bg-blue-50 text-blue-600' 
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Settings size={20} />
          Настройки
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
