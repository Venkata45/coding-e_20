import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  function navClass({ isActive }) {
    const base = 'px-3 py-2 rounded-md transition-colors';
    return isActive ? `${base} bg-brand-600/10 text-brand-600` : `${base} hover:text-brand-600`;
  }

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }
  return (
    <nav className="appbar border-b border-slate-200/40 dark:border-slate-800/60 backdrop-blur">
      <div className="container-page py-3">
        <div className="flex items-center gap-4">
          <button className="sm:hidden btn btn-outline h-9" onClick={() => setOpen((s) => !s)}>Menu</button>
          <Link to="/" className="font-semibold text-brand-700 dark:text-brand-400">Coding Growth Lens</Link>
          {user && (
            <div className="hidden sm:flex items-center gap-1 text-sm">
              <NavLink to="/" className={navClass}>Dashboard</NavLink>
              <NavLink to="/leaderboards" className={navClass}>Leaderboards</NavLink>
              <NavLink to="/activity" className={navClass}>Activity</NavLink>
              <NavLink to="/settings" className={navClass}>Settings</NavLink>
              {user?.role === 'admin' && <NavLink to="/admin" className={navClass}>Admin</NavLink>}
            </div>
          )}
          <div className="ml-auto flex items-center gap-3">
            {user && (
              <button className="btn btn-outline h-9" onClick={toggleTheme}>{theme === 'dark' ? 'Dark' : 'Light'}</button>
            )}
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs">
                    {(user.name||'U').split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase()}
                  </div>
                  <div className="leading-tight">
                    <div className="text-sm font-medium">{user.name}</div>
                    <div className="text-[11px] subtle">{user.email}</div>
                  </div>
                  <span className={`ml-1 px-2 py-0.5 rounded-full text-[10px] ${user.role==='admin' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'}`}>{user.role}</span>
                </div>
                <button className="btn btn-outline h-9" onClick={logout}>Logout</button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary h-9">Login</Link>
                <Link to="/register" className="btn btn-outline h-9">Sign up</Link>
              </>
            )}
          </div>
        </div>
        {user && open && (
          <div className="sm:hidden mt-3 grid gap-1 text-sm">
            <NavLink to="/" className={navClass} onClick={() => setOpen(false)}>Dashboard</NavLink>
            <NavLink to="/leaderboards" className={navClass} onClick={() => setOpen(false)}>Leaderboards</NavLink>
            <NavLink to="/activity" className={navClass} onClick={() => setOpen(false)}>Activity</NavLink>
            <NavLink to="/settings" className={navClass} onClick={() => setOpen(false)}>Settings</NavLink>
            {user?.role === 'admin' && <NavLink to="/admin" className={navClass} onClick={() => setOpen(false)}>Admin</NavLink>}
          </div>
        )}
      </div>
    </nav>
  );
}


