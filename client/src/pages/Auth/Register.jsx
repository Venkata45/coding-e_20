import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import { Field, Input } from '../../components/ui/Input.jsx';

export default function Register() {
  const { register, socialLogin } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', department: '', college: '', graduationYear: '' });
  const [error, setError] = useState(null);
  const [demo, setDemo] = useState(localStorage.getItem('mock') === 'true');
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState(0);
  const [role, setRole] = useState('student');

  function update(field, value) {
    setForm((s) => ({ ...s, [field]: value }));
    if (field === 'password') {
      setStrength(scorePassword(value));
    }
  }

  function scorePassword(pw) {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[a-z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score; // 0-5
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      if (demo) localStorage.setItem('mock', 'true');
      await register({ ...form, role, graduationYear: form.graduationYear ? Number(form.graduationYear) : undefined });
      nav('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed');
    }
  }

  return (
    <div className="container-page py-16">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardBody>
            <h2 className="heading-hero mb-6">Create your account</h2>
            <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Sign up as" className="md:col-span-2">
                <select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="student">Student</option>
                  <option value="admin">Admin</option>
                </select>
              </Field>
              <Field label="Name"><Input value={form.name} onChange={(e) => update('name', e.target.value)} required /></Field>
              <Field label="Email"><Input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required /></Field>
              <Field label="Password">
                <div className="flex gap-2">
                  <Input type={showPassword ? 'text' : 'password'} value={form.password} onChange={(e) => update('password', e.target.value)} required />
                  <button type="button" className="btn btn-outline" onClick={() => setShowPassword((s) => !s)}>{showPassword ? 'Hide' : 'Show'}</button>
                </div>
                <div className="mt-2 h-2 bg-slate-200 dark:bg-slate-800 rounded">
                  <div className="h-2 rounded" style={{ width: `${(strength/5)*100}%`, background: strength >= 4 ? '#16a34a' : strength >= 3 ? '#f59e0b' : '#ef4444' }} />
                </div>
                <div className="text-xs subtle mt-1">Password strength: {['Very weak','Weak','Okay','Good','Strong','Excellent'][strength]}</div>
              </Field>
              <Field label="Department"><Input value={form.department} onChange={(e) => update('department', e.target.value)} /></Field>
              <Field label="College"><Input value={form.college} onChange={(e) => update('college', e.target.value)} /></Field>
              <Field label="Graduation Year"><Input type="number" value={form.graduationYear} onChange={(e) => update('graduationYear', e.target.value)} /></Field>
              <div className="md:col-span-2">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={demo} onChange={(e) => setDemo(e.target.checked)} />
                  Use Demo Mode (mock data)
                </label>
              </div>
              {error && <p className="col-span-full text-sm text-red-600">{error}</p>}
              <div className="col-span-full">
                <Button type="submit" className="w-full">Create account</Button>
              </div>
              <div className="col-span-full grid grid-cols-2 gap-2 mt-1">
                <Button type="button" variant="outline" onClick={() => socialLogin('google')}>Google</Button>
                <Button type="button" variant="outline" onClick={() => socialLogin('github')}>GitHub</Button>
              </div>
            </form>
            <p className="mt-4 text-sm subtle">Already have an account? <Link to="/login" className="text-brand-600">Login</Link></p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}


