import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../services/api.js';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import { Field, Input, Select } from '../../components/ui/Input.jsx';

export default function Accounts() {
  const { token } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState({ platform: 'leetcode', handle: '' });
  const [editingId, setEditingId] = useState(null);
  const [editHandle, setEditHandle] = useState('');

  async function load() {
    const { data } = await api(token).get('/student/accounts');
    setAccounts(data.accounts);
  }

  async function save(e) {
    e.preventDefault();
    await api(token).post('/student/accounts', form);
    setForm({ platform: 'leetcode', handle: '' });
    load();
  }

  async function remove(id) {
    await api(token).delete(`/student/accounts/${id}`);
    load();
  }

  function startEdit(a) {
    setEditingId(a._id);
    setEditHandle(a.handle);
  }

  async function saveEdit(id) {
    await api(token).put(`/student/accounts/${id}`, { handle: editHandle });
    setEditingId(null);
    setEditHandle('');
    load();
  }

  useEffect(() => { load(); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Linked Coding Platform Accounts</h3>
      <Card>
        <CardBody>
          <form onSubmit={save} className="flex flex-col sm:flex-row gap-3">
            <Field label="Platform">
              <Select value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })}>
                <option value="leetcode">LeetCode</option>
                <option value="hackerrank">HackerRank</option>
                <option value="codechef">CodeChef</option>
              </Select>
            </Field>
            <Field label="Handle">
              <Input placeholder="e.g., johndoe" value={form.handle} onChange={(e) => setForm({ ...form, handle: e.target.value })} required />
            </Field>
            <div className="sm:self-end">
              <Button type="submit">Save</Button>
            </div>
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900/60">
                <tr className="text-left">
                  <th className="p-3">Platform</th>
                  <th className="p-3">Handle</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((a) => (
                  <tr key={a._id} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="p-3 capitalize">{a.platform}</td>
                    <td className="p-3">
                      {editingId === a._id ? (
                        <div className="flex items-center gap-2">
                          <Input value={editHandle} onChange={(e) => setEditHandle(e.target.value)} />
                          <Button onClick={() => saveEdit(a._id)}>Save</Button>
                          <Button variant="outline" onClick={() => setEditingId(null)}>Cancel</Button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <span>{a.handle}</span>
                          <div className="flex gap-2">
                            <Button variant="outline" onClick={() => startEdit(a)}>Edit</Button>
                            <Button variant="outline" onClick={() => remove(a._id)}>Delete</Button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}


