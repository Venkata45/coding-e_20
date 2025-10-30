import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import Login from './pages/Auth/Login.jsx';
import Register from './pages/Auth/Register.jsx';
import Landing from './pages/Landing.jsx';
import Forgot from './pages/Auth/Forgot.jsx';
import StudentDashboard from './pages/Student/Dashboard.jsx';
import AdminDashboard from './pages/Admin/Dashboard.jsx';
import Students from './pages/Admin/Students.jsx';
import Reports from './pages/Admin/Reports.jsx';
import Import from './pages/Admin/Import.jsx';
import Leaderboards from './pages/Shared/Leaderboards.jsx';
import NotFound from './pages/NotFound.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Activity from './pages/Student/Activity.jsx';
import Settings from './pages/Settings.jsx';

function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
}

function Home() {
  const { user } = useAuth();
  return user ? <StudentDashboard /> : <Landing />;
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Navbar />
        <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/leaderboards"
          element={
            <ProtectedRoute>
              <Leaderboards />
            </ProtectedRoute>
          }
        />
        <Route
          path="/activity"
          element={
            <ProtectedRoute>
              <Activity />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/students"
          element={
            <ProtectedRoute role="admin">
              <Students />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute role="admin">
              <Reports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/import"
          element={
            <ProtectedRoute role="admin">
              <Import />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
        </Routes>
      </ThemeProvider>
    </AuthProvider>
  );
}


