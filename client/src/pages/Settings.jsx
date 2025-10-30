import Accounts from './Student/Accounts.jsx';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Card, CardBody } from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import { Field, Input } from '../components/ui/Input.jsx';

export default function Settings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [avatar, setAvatar] = useState('');

  function onAvatarChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAvatar(String(reader.result));
    reader.readAsDataURL(file);
  }

  function onSave(e) {
    e.preventDefault();
    // In mock/demo, we don't persist. Normally we'd call an API to update profile.
    alert('Profile updated (demo)');
  }

  return (
    <div className="container-page py-8 space-y-8">
      <h2 className="heading-hero">Settings</h2>
      <p className="text-sm subtle">
        Update your profile details and manage linked coding platform accounts. Changes are saved instantly in demo mode.
      </p>

      <Card>
        <CardBody>
          <form onSubmit={onSave} className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
            <div className="sm:col-span-2">
              <Field label="Name">
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
              </Field>
              <Field label="Email">
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
              </Field>
              <Button type="submit">Save changes</Button>
            </div>
            <div>
              <div className="text-sm subtle mb-2">Avatar</div>
              {avatar ? (
                <img src={avatar} alt="avatar" className="w-28 h-28 rounded-full object-cover border border-slate-200 dark:border-slate-800" />
              ) : (
                <div className="w-28 h-28 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                  No image
                </div>
              )}
              <input type="file" accept="image/*" className="mt-3" onChange={onAvatarChange} />
            </div>
          </form>
        </CardBody>
      </Card>

      <Accounts />
    </div>
  );
}


