import { useState, useEffect } from 'react';
import { LogIn, Eye, EyeOff, Stethoscope, Heart, Briefcase, Users } from 'lucide-react';
import { USERS, authenticate } from '../data/users.js';

const ROLE_ICONS = {
  doctor: Stethoscope,
  nurse: Heart,
  manager: Briefcase,
  hr: Users,
};

const ROLE_COLORS = {
  doctor: 'from-sky-500 to-cyan-500',
  nurse: 'from-emerald-500 to-teal-500',
  manager: 'from-purple-500 to-violet-500',
  hr: 'from-amber-500 to-orange-500',
};

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 6 + 4,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: Math.random() * 4 + 3,
  delay: Math.random() * 4,
}));

export default function Login({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [shaking, setShaking] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRoleSelect = (user) => {
    setSelectedRole(user);
    setUsername(user.name);
    setPassword(user.password);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    await new Promise((r) => setTimeout(r, 800));

    const user = authenticate(username, password);
    if (user) {
      onLogin(user);
    } else {
      setError('שם משתמש או סיסמה שגויים');
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #0F172A 0%, #0C4A6E 50%, #0F172A 100%)' }}>

      {/* Particles */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full opacity-30 pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: `rgba(14, 165, 233, ${Math.random() * 0.5 + 0.2})`,
            '--duration': `${p.duration}s`,
            '--delay': `${p.delay}s`,
          }}
        />
      ))}

      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Login Card */}
      <div className={`relative z-10 w-full max-w-md mx-4 ${shaking ? 'animate-[shake_0.4s_ease-in-out]' : ''}`}>
        <div className="glass rounded-3xl p-8 shadow-2xl shadow-black/50">

          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-4 shadow-lg shadow-sky-500/30">
              <span className="text-3xl font-black text-white">S</span>
            </div>
            <h1 className="text-3xl font-black text-white mb-1">Shift</h1>
            <p className="text-slate-400 text-sm">Your shift, simplified.</p>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <p className="text-slate-400 text-xs mb-3 text-center">בחר תפקיד לכניסה מהירה</p>
            <div className="grid grid-cols-2 gap-3">
              {USERS.map((user) => {
                const Icon = ROLE_ICONS[user.role];
                const isSelected = selectedRole?.id === user.id;
                return (
                  <button
                    key={user.id}
                    onClick={() => handleRoleSelect(user)}
                    className={`relative p-3 rounded-xl border transition-all duration-200 text-right
                      ${isSelected
                        ? `border-sky-500/50 bg-sky-500/10`
                        : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                      }`}
                  >
                    {isSelected && (
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-sky-500/10 to-cyan-500/10" />
                    )}
                    <div className="relative flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${ROLE_COLORS[user.role]} flex items-center justify-center flex-shrink-0`}>
                        <Icon size={14} className="text-white" />
                      </div>
                      <div className="text-right min-w-0">
                        <div className="text-white text-xs font-semibold truncate">{user.firstName || user.name.split(' ')[0]}</div>
                        <div className="text-slate-400 text-xs truncate">{user.roleLabel}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-slate-500 text-xs">או הזן ידנית</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-400 text-xs mb-2 text-right">שם משתמש</label>
              <input
                type="text"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(''); }}
                placeholder="הכנס שם משתמש"
                className="input-field text-right"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 text-xs mb-2 text-right">סיסמה</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="הכנס סיסמה"
                  className="input-field text-right pl-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-red-400 text-sm text-center bg-red-500/10 rounded-lg py-2 px-4">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={18} />
                  <span>כניסה למערכת</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button className="text-slate-500 text-xs hover:text-slate-400 transition-colors">
              שכחתי סיסמה
            </button>
          </div>

          <div className="mt-6 text-center text-slate-600 text-xs">
            מערכת Shift – מיועדת לעובדי בית החולים בלבד
          </div>
        </div>
      </div>
    </div>
  );
}
