import { useState } from 'react';
import Login from './components/Login.jsx';
import Layout from './components/Layout.jsx';
import DoctorDashboard from './components/Dashboard/DoctorDashboard.jsx';
import NurseDashboard from './components/Dashboard/NurseDashboard.jsx';
import ManagerDashboard from './components/Dashboard/ManagerDashboard.jsx';
import HRDashboard from './components/Dashboard/HRDashboard.jsx';
import AIAssistant from './components/AI/AIAssistant.jsx';
import ShiftsPage from './components/Shifts/ShiftsPage.jsx';
import ProtocolsPage from './components/Protocols/ProtocolsPage.jsx';
import DirectoryPage from './components/Directory/DirectoryPage.jsx';
import EmailPage from './components/Email/EmailPage.jsx';
import PayrollPage from './components/Payroll/PayrollPage.jsx';

function getDashboard(user, onNavigate) {
  switch (user.role) {
    case 'doctor': return <DoctorDashboard user={user} onNavigate={onNavigate} />;
    case 'nurse': return <NurseDashboard user={user} onNavigate={onNavigate} />;
    case 'manager': return <ManagerDashboard user={user} onNavigate={onNavigate} />;
    case 'hr': return <HRDashboard user={user} onNavigate={onNavigate} />;
    default: return <DoctorDashboard user={user} onNavigate={onNavigate} />;
  }
}

function SettingsPage({ user }) {
  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">
      <h1 className="text-2xl font-bold text-white">הגדרות</h1>
      <div className="glass rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-4 pb-4 border-b border-white/10">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl"
            style={{ background: user.color }}>
            {user.initials}
          </div>
          <div>
            <div className="text-white font-bold text-lg">{user.name}</div>
            <div className="text-slate-400">{user.roleLabel} • {user.department}</div>
            <div className="text-slate-500 text-sm">{user.email}</div>
          </div>
        </div>

        {[
          { label: 'שפה', value: 'עברית' },
          { label: 'אזור זמן', value: 'ירושלים (GMT+3)' },
          { label: 'התראות', value: 'מופעלות' },
          { label: 'ערכת נושא', value: 'כהה' },
          { label: 'Claude API', value: import.meta.env.VITE_CLAUDE_API_KEY ? '✅ מחובר' : '⚠️ לא מוגדר' },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between py-3 border-b border-white/5">
            <span className="text-slate-400 text-sm">{label}</span>
            <span className="text-white text-sm font-medium">{value}</span>
          </div>
        ))}
      </div>

      {!import.meta.env.VITE_CLAUDE_API_KEY && (
        <div className="glass rounded-2xl p-5 border border-amber-500/20 bg-amber-500/5">
          <div className="text-amber-400 font-semibold mb-2">⚠️ Claude API לא מוגדר</div>
          <p className="text-slate-400 text-sm">
            כדי להפעיל את עוזר ה-AI המלא, הגדר את משתנה הסביבה:
          </p>
          <code className="block mt-2 text-xs text-emerald-400 bg-slate-800 rounded-lg p-3">
            VITE_CLAUDE_API_KEY=your_api_key_here
          </code>
          <p className="text-slate-500 text-xs mt-2">
            ניתן לקבל API key מ-console.anthropic.com
          </p>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [fadeOut, setFadeOut] = useState(false);

  const handleLogin = (userData) => {
    setFadeOut(true);
    setTimeout(() => {
      setUser(userData);
      setCurrentPage('dashboard');
      setFadeOut(false);
    }, 300);
  };

  const handleLogout = () => {
    setFadeOut(true);
    setTimeout(() => {
      setUser(null);
      setCurrentPage('dashboard');
      setFadeOut(false);
    }, 300);
  };

  if (!user) {
    return (
      <div className={fadeOut ? 'opacity-0 transition-opacity duration-300' : 'opacity-100 transition-opacity duration-300'}>
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return getDashboard(user, setCurrentPage);
      case 'ai': return <AIAssistant user={user} onNavigate={setCurrentPage} />;
      case 'shifts': return <ShiftsPage user={user} />;
      case 'protocols': return <ProtocolsPage />;
      case 'directory': return <DirectoryPage />;
      case 'email': return <EmailPage user={user} />;
      case 'payroll': return <PayrollPage user={user} />;
      case 'settings': return <SettingsPage user={user} />;
      default: return getDashboard(user, setCurrentPage);
    }
  };

  return (
    <div className={fadeOut ? 'opacity-0 transition-opacity duration-300' : 'opacity-100 transition-opacity duration-300'}>
      <Layout
        user={user}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
      >
        {renderPage()}
      </Layout>
    </div>
  );
}
