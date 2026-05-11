import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Activity, LayoutDashboard, Home as HomeIcon, AlertTriangle, LogOut } from 'lucide-react';
import { Home } from './pages/Home';
import { Auth } from './pages/Auth';
import { Diagnose } from './pages/Diagnose';
import { Dashboard } from './pages/Dashboard';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { cn } from './utils/classNames';
import { Button } from './components/common/Button';
import { useAuthStore } from './store/authStore';
import { useEffect } from 'react';

function NavLink({ to, icon: Icon, children }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-xl transition-colors font-medium text-sm",
        isActive ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      )}
    >
      <Icon size={18} />
      {children}
    </Link>
  );
}

function Header() {
  const { token, logout, fetchUser } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (token) fetchUser();
  }, [token, fetchUser]);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl tracking-tight">
          <Activity strokeWidth={2.5} />
          AI Doctor
        </Link>
        
        <nav className="hidden md:flex items-center gap-2">
          <NavLink to="/" icon={HomeIcon}>Home</NavLink>
          {token && (
            <>
              <NavLink to="/diagnose" icon={Activity}>Diagnose</NavLink>
              <NavLink to="/dashboard" icon={LayoutDashboard}>Dashboard</NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {token ? (
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut size={16} className="mr-2" />
              Sign Out
            </Button>
          ) : (
            <Button size="sm" onClick={() => navigate('/auth')}>
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header />
        <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            
            <Route element={<ProtectedRoute />}>
              <Route path="/diagnose" element={<Diagnose />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
}
