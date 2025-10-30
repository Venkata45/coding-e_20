import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../services/api.js';
import { Card, CardBody } from '../../components/ui/Card.jsx';

export default function Leaderboards() {
  const { token, user } = useAuth();
  const [scope, setScope] = useState('global');
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [sortBy, setSortBy] = useState('rank'); // rank | solved | streak | name

  async function load() {
    const { data } = await api(token).get('/admin/leaderboards', { params: { scope } });
    setResults(data.results);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope]);

  if (!user) return null;

  const sorted = (() => {
    const arr = [...results];
    switch (sortBy) {
      case 'solved': arr.sort((a,b) => b.solved - a.solved); break;
      case 'streak': arr.sort((a,b) => b.streak - a.streak); break;
      case 'name': arr.sort((a,b) => String(a.name).localeCompare(String(b.name))); break;
      default: arr.sort((a,b) => a.rank - b.rank);
    }
    return arr;
  })();
  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const pageItems = sorted.slice((page - 1) * perPage, (page - 1) * perPage + perPage);

  function downloadCsv() {
    const rows = [['Rank','Name','Solved','Streak','Department'], ...results.map(r => [r.rank, r.name, r.solved, r.streak, r.department])];
    const csv = rows.map(r => r.map(v => '"' + String(v).replaceAll('"','""') + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'leaderboard.csv'; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="container-page py-8 space-y-6">
      <div className="flex items-end justify-between">
        <h2 className="heading-hero">Leaderboards</h2>
        <div className="flex gap-2">
          <select value={scope} onChange={(e) => setScope(e.target.value)} className="input h-9">
            <option value="global">Global</option>
            <option value="college">College</option>
            <option value="department">Department</option>
          </select>
          <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(1); }} className="input h-9">
            <option value="rank">Sort: Rank</option>
            <option value="solved">Sort: Solved</option>
            <option value="streak">Sort: Streak</option>
            <option value="name">Sort: Name</option>
          </select>
          <button className="btn btn-outline h-9" onClick={downloadCsv}>Export CSV</button>
        </div>
      </div>
      <p className="text-sm subtle">
        View rankings across different scopes. Sort by rank, solved, or streak. Your row is highlighted.
      </p>

      <Card>
        <CardBody>
          <div className="overflow-auto rounded-lg border border-slate-200 dark:border-slate-800 max-h-[60vh]">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-slate-50 dark:bg-slate-900/60 z-10">
                <tr className="text-left">
                  <th className="p-3">Rank</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Solved</th>
                  <th className="p-3">Streak</th>
                  <th className="p-3">Department</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((r) => {
                  const isYou = r.name?.toLowerCase().includes(user?.name?.toLowerCase?.() || '');
                  const medal = r.rank <= 3 ? (r.rank===1 ? '🥇' : r.rank===2 ? '🥈' : '🥉') : '';
                  return (
                    <tr key={r.rank} className={`border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50/60 dark:hover:bg-slate-900/40 ${isYou ? 'bg-yellow-50 dark:bg-yellow-900/20' : ''}`}>
                      <td className="p-3 font-semibold">{medal} {r.rank}</td>
                      <td className="p-3">{r.name}</td>
                      <td className="p-3"><span className="px-2 py-1 rounded-full text-xs bg-slate-100 dark:bg-slate-800">{r.solved}</span></td>
                      <td className="p-3"><span className="px-2 py-1 rounded-full text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">{r.streak}d</span></td>
                      <td className="p-3">{r.department}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <span className="subtle">Rows per page</span>
          <select className="input h-8" value={perPage} onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1); }}>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-outline h-8" disabled={page===1} onClick={() => setPage((p)=>Math.max(1,p-1))}>Prev</button>
          <span>Page {page} of {totalPages}</span>
          <button className="btn btn-outline h-8" disabled={page===totalPages} onClick={() => setPage((p)=>Math.min(totalPages,p+1))}>Next</button>
        </div>
      </div>
    </div>
  );
}


