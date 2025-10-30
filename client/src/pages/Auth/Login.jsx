import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import { Field, Input } from '../../components/ui/Input.jsx';

export default function Login() {
  const { login, socialLogin } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [demo, setDemo] = useState(localStorage.getItem('mock') === 'true');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('student');

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      if (demo) localStorage.setItem('mock', 'true');
      await login(email, password, role);
      if (!remember) {
        localStorage.removeItem('token');
      }
      nav('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
    }
  }

  function useDemoNow() {
    localStorage.setItem('mock', 'true');
    localStorage.setItem('mockRole', role);
    setDemo(true);
    login('demo@student.edu', 'demo', role).then(() => nav('/'));
  }

  return (
    <div className="container-page py-16">
      <div className="max-w-md mx-auto">
        <Card>
          <CardBody>
            <h2 className="heading-hero mb-6">Login</h2>
            <form onSubmit={onSubmit} className="space-y-2">
              <Field label="Sign in as">
                <select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="student">Student</option>
                  <option value="admin">Admin</option>
                </select>
              </Field>
              <Field label="Email">
                <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
              </Field>
              <Field label="Password">
                <div className="flex gap-2">
                  <Input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? 'text' : 'password'} required />
                  <Button type="button" variant="outline" onClick={() => setShowPassword((s) => !s)}>{showPassword ? 'Hide' : 'Show'}</Button>
                </div>
              </Field>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                Remember me
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={demo} onChange={(e) => setDemo(e.target.checked)} />
                Use Demo Mode (mock data)
              </label>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Button type="submit" className="w-full">Login</Button>
              <Button type="button" variant="outline" className="w-full" onClick={useDemoNow}>Continue with Demo</Button>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Button type="button" variant="outline" onClick={() => socialLogin('google')}>Google</Button>
                <Button type="button" variant="outline" onClick={() => socialLogin('github')}>GitHub</Button>
              </div>
            </form>
            <p className="mt-4 text-sm subtle">New here? <Link to="/register" className="text-brand-600">Create an account</Link></p>
            <p className="mt-2 text-sm subtle">Forgot your password? <Link to="/forgot" className="text-brand-600">Reset it</Link></p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}


