import { Link } from 'react-router-dom';
import { Card, CardBody } from '../../components/ui/Card.jsx';
import { useEffect, useState } from 'react';
import { api } from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function AdminDashboard() {
  const { token } = useAuth();
  const [agg, setAgg] = useState({ totalStudents: 120, totalSolved: 15230, activeThisWeek: 78, weeklyAgg: [] });

  useEffect(() => {
    async function load() {
      // For now use mock series
      const series = Array.from({ length: 12 }).map((_, i) => ({ week: `W${i + 1}`, solves: 800 + (i * 37) % 120 }));
      setAgg((s) => ({ ...s, weeklyAgg: series }));
      // If backend endpoint exists, replace with: const { data } = await api(token).get('/admin/metrics')
    }
    load();
  }, [token]);

  return (
    <div className="container-page py-8 space-y-6">
      <h2 className="heading-hero">Admin Dashboard</h2>
      <p className="text-sm subtle">
        Monitor overall engagement: student counts, solves, and weekly activity. Use Students and Reports for deeper analysis.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardBody><div className="text-sm subtle">Total Students</div><div className="text-2xl font-bold mt-1">{agg.totalStudents}</div></CardBody></Card>
        <Card><CardBody><div className="text-sm subtle">Total Solves</div><div className="text-2xl font-bold mt-1">{agg.totalSolved}</div></CardBody></Card>
        <Card><CardBody><div className="text-sm subtle">Active This Week</div><div className="text-2xl font-bold mt-1">{agg.activeThisWeek}</div></CardBody></Card>
      </div>

      <Card>
        <CardBody>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <AreaChart data={agg.weeklyAgg} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSolves" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="solves" stroke="#4f46e5" fillOpacity={1} fill="url(#colorSolves)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card><CardBody><Link className="btn btn-primary w-full" to="/admin/students">Manage Students</Link></CardBody></Card>
        <Card><CardBody><Link className="btn btn-primary w-full" to="/leaderboards">View Leaderboards</Link></CardBody></Card>
        <Card><CardBody><Link className="btn btn-primary w-full" to="/admin/reports">Reports</Link></CardBody></Card>
        <Card><CardBody><Link className="btn btn-primary w-full" to="/admin/import">Import Students</Link></CardBody></Card>
      </div>
    </div>
  );
}


