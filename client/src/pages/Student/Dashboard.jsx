import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../services/api.js';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Card, CardBody } from '../../components/ui/Card.jsx';

const COLORS = ['#4caf50', '#ff9800', '#f44336'];

export default function StudentDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState({ totalSolved: 0, weeklyStreak: 0, globalRank: 0, byDifficulty: {}, weeklyProgress: [] });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    async function load() {
      const { data } = await api(token).get('/student/stats');
      setStats(data);
      const recentRes = await api(token).get('/student/submissions?limit=5');
      setRecent(recentRes.data.submissions || []);
    }
    load();
  }, [token]);

  const chartData = [
    { name: 'Easy', value: stats.byDifficulty.Easy || 0 },
    { name: 'Medium', value: stats.byDifficulty.Medium || 0 },
    { name: 'Hard', value: stats.byDifficulty.Hard || 0 }
  ];

  return (
    <div className="container-page py-8 space-y-6">
      <div className="flex items-end justify-between">
        <h2 className="heading-hero">My Dashboard</h2>
      </div>
      <p className="text-sm subtle">
        Track your overall progress: totals, difficulty breakdown, and weekly trend. Explore detailed logs in Activity or compete on Leaderboards.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardBody>
            <div className="text-sm subtle">Total Solved</div>
            <div className="text-3xl font-extrabold mt-1">{stats.totalSolved}</div>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <div className="text-sm subtle">Weekly Streak</div>
            <div className="text-3xl font-extrabold mt-1">{stats.weeklyStreak} days</div>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <div className="text-sm subtle">Global Rank</div>
            <div className="text-3xl font-extrabold mt-1">#{stats.globalRank}</div>
          </CardBody>
        </Card>
      </div>
      <Card>
        <CardBody>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={110} label>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <LineChart data={stats.weeklyProgress} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="solved" name="Solved per week" stroke="#4f46e5" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardBody>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Recent activity</h3>
              <Link to="/activity" className="text-sm text-brand-600">View all</Link>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {recent.map((s) => (
                <div key={s._id} className="py-2 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{s.title}</div>
                    <div className="text-xs subtle capitalize">{s.platform} • {s.difficulty} • {s.status}</div>
                  </div>
                  <div className="text-xs subtle">{s.submittedAt ? new Date(s.submittedAt).toLocaleDateString() : ''}</div>
                </div>
              ))}
              {recent.length === 0 && <div className="text-sm subtle">No recent activity</div>}
            </div>
          </CardBody>
        </Card>

        

        <Card>
          <CardBody>
            <h3 className="font-semibold mb-2">Targets</h3>
            <ul className="text-sm space-y-2">
              <li>• Solve 20 Easy, 10 Medium this month</li>
              <li>• Maintain 4+ week streak</li>
              <li>• Reach global rank top 100</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}


