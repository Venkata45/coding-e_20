import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import { Field, Input } from '../../components/ui/Input.jsx';
import { api } from '../../services/api.js';

export default function Forgot() {
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const { data } = await api().post('/auth/forgot', { email });
      setMessage(data.message || 'If that email exists, a reset link was sent.');
    } catch (e) {
      setError('Could not send reset email');
    }
  }

  return (
    <div className="container-page py-16">
      <div className="max-w-md mx-auto">
        <Card>
          <CardBody>
            <h2 className="heading-hero mb-6">Forgot password</h2>
            <form onSubmit={onSubmit} className="space-y-2">
              <Field label="Email">
                <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
              </Field>
              {message && <p className="text-sm text-green-600">{message}</p>}
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Button type="submit" className="w-full">Send reset link</Button>
            </form>
            <p className="mt-4 text-sm subtle">Remembered? <Link to="/login" className="text-brand-600">Back to login</Link></p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}


