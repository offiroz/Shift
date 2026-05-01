import { useState } from 'react';
import {
  Home, Bot, Calendar, BookOpen, DollarSign, FileText, Settings,
  Bell, LogOut, Menu, X, ChevronLeft, Activity
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'בית', icon: Home },
  { id: 'ai', label: 'עוזר AI', icon: Bot },
  { id: 'shifts', label: 'משמרות', icon: Calendar },
  { id: 'directory', label: 'ספרייה', icon: BookOpen },
  { id: 'payroll', label: 'שכר & HR', icon: DollarSign },
  { id: 'protocols', label: 'פרוטוקולים', icon: FileText },
  { id: 'settings', label: 'הגדרות', icon: Settings },
];

const NOTIFICATIONS = [
  { id: 1, text: 'בקשת החלפת משמרת ממירב', time: 'לפני 5 דק\'', unread: true },
  { id: 2, text: 'עדכון פרוטוקול ACS', time: 'לפני שעה', unread: true },
  { id: 3, text: 'תלוש שכר אפריל זמין', time: 'אתמול', unread: false },
];

export default function Layout({ user, currentPage, onNavigate, onLogout, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'בוקר טוב';
    if (hour < 17) return 'צהריים טובים';
    if (hour < 21) return 'ערב טוב';
    return 'לילה טוב';
  };

  return (
    <div className="min-h-screen flex bg-slate-950">

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-60' : 'w-16'} flex-shrink-0 transition-all duration-300
        flex flex-col border-l border-white/5`}
        style={{ background: 'rgba(15,23,42,0.9)', backdropFilter: 'blur(20px)' }}>

        {/* Sidebar Header */}
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <span className="text-white font-black text-sm">S</span>
              </div>
              <span className="text-white font-bold text-lg">Shift</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            {sidebarOpen ? <ChevronLeft size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
                  ${isActive
                    ? 'bg-sky-500/20 text-sky-400'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }
                  ${!sidebarOpen ? 'justify-center' : 'justify-start'}
                `}
                title={!sidebarOpen ? item.label : undefined}
              >
                <Icon size={18} className={isActive ? 'text-sky-400' : ''} />
                {sidebarOpen && (
                  <span className={`text-sm font-medium ${isActive ? 'text-sky-400' : ''}`}>
                    {item.label}
                  </span>
                )}
                {isActive && sidebarOpen && (
                  <div className="mr-auto w-1.5 h-1.5 rounded-full bg-sky-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-white/5">
          <div className={`flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 cursor-pointer
            ${!sidebarOpen ? 'justify-center' : ''}`}>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ background: user.color }}
            >
              {user.initials}
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <div className="text-white text-xs font-semibold truncate">{user.name}</div>
                <div className="text-slate-500 text-xs truncate">{user.roleLabel}</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 flex-shrink-0"
          style={{ background: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(20px)' }}>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-sky-400" />
              <span className="text-slate-300 text-sm">
                <span className="text-slate-500">{getGreeting()}, </span>
                <span className="text-white font-semibold">{user.firstName || user.name}</span>
              </span>
            </div>
            <div className="h-4 w-px bg-white/10" />
            <div className="badge badge-blue text-xs">{user.roleLabel}</div>
            <div className="badge badge-blue text-xs">{user.department}</div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative w-9 h-9 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute left-0 top-12 w-72 glass rounded-2xl shadow-2xl z-50 overflow-hidden animate-[slideUp_0.2s_ease-out]">
                  <div className="p-4 border-b border-white/10 flex items-center justify-between">
                    <span className="text-white font-semibold text-sm">התראות</span>
                    <button onClick={() => setNotifOpen(false)} className="text-slate-400 hover:text-white">
                      <X size={14} />
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {NOTIFICATIONS.map((n) => (
                      <div key={n.id} className={`p-4 border-b border-white/5 hover:bg-white/5 cursor-pointer
                        ${n.unread ? 'bg-sky-500/5' : ''}`}>
                        <div className="flex items-start gap-3">
                          {n.unread && <div className="w-2 h-2 rounded-full bg-sky-400 mt-1 flex-shrink-0" />}
                          <div className={n.unread ? '' : 'mr-5'}>
                            <div className="text-white text-xs">{n.text}</div>
                            <div className="text-slate-500 text-xs mt-1">{n.time}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Logout */}
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all text-sm"
            >
              <LogOut size={16} />
              <span className="hidden sm:block">יציאה</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
