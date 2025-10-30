import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../services/api.js';

export default function Activity() {
  const { token } = useAuth();
  const [subs, setSubs] = useState([]);
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [sortBy, setSortBy] = useState('date_desc');

  useEffect(() => {
    api(token).get('/student/submissions?limit=50').then(({ data }) => setSubs(data.submissions));
  }, [token]);

  const filtered = useMemo(() => {
    return subs.filter((s) => {
      if (query && !s.title.toLowerCase().includes(query.toLowerCase())) return false;
      if (platform !== 'all' && s.platform !== platform) return false;
      if (difficulty !== 'all' && s.difficulty !== difficulty) return false;
      if (status !== 'all' && s.status !== status) return false;
      return true;
    });
  }, [subs, query, platform, difficulty, status]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    switch (sortBy) {
      case 'date_asc':
        arr.sort((a,b) => new Date(a.submittedAt) - new Date(b.submittedAt)); break;
      case 'title_asc':
        arr.sort((a,b) => a.title.localeCompare(b.title)); break;
      case 'title_desc':
        arr.sort((a,b) => b.title.localeCompare(a.title)); break;
      default:
        arr.sort((a,b) => new Date(b.submittedAt) - new Date(a.submittedAt));
    }
    return arr;
  }, [filtered, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const pageItems = sorted.slice((page - 1) * perPage, (page - 1) * perPage + perPage);

  function downloadCsv() {
    const rows = [['Platform','Title','Difficulty','Status','When'], ...filtered.map(s => [s.platform, s.title, s.difficulty, s.status, s.submittedAt ? new Date(s.submittedAt).toISOString() : ''])];
    const csv = rows.map(r => r.map(v => '"' + String(v).replaceAll('"','""') + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'activity.csv'; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="container-page py-8">
      <div className="flex items-end justify-between mb-2">
        <h3 className="heading-hero">Recent Activity</h3>
        <div className="flex gap-2">
          <input className="input h-9" placeholder="Search title" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select className="input h-9" value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(1); }}>
            <option value="date_desc">Newest</option>
            <option value="date_asc">Oldest</option>
            <option value="title_asc">Title A-Z</option>
            <option value="title_desc">Title Z-A</option>
          </select>
          <select className="input h-9" value={platform} onChange={(e) => setPlatform(e.target.value)}>
            <option value="all">All platforms</option>
            <option value="leetcode">LeetCode</option>
            <option value="hackerrank">HackerRank</option>
            <option value="codechef">CodeChef</option>
          </select>
          <select className="input h-9" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="all">All difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <select className="input h-9" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All statuses</option>
            <option value="Accepted">Accepted</option>
            <option value="Wrong Answer">Wrong Answer</option>
          </select>
          <button className="btn btn-outline h-9" onClick={downloadCsv}>Export CSV</button>
        </div>
      </div>
      <p className="text-sm subtle mb-2">
        Use filters to narrow results by platform, difficulty, and status. Sort, paginate, or export your filtered list as CSV.
      </p>
      <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-900/60">
            <tr className="text-left">
              <th className="p-3">Platform</th>
              <th className="p-3">Title</th>
              <th className="p-3">Difficulty</th>
              <th className="p-3">Status</th>
              <th className="p-3">When</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((s) => (
              <tr key={s._id} className="border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50/60 dark:hover:bg-slate-900/40">
                <td className="p-3 capitalize"><span className="px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs">{s.platform}</span></td>
                <td className="p-3">{s.title}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${s.difficulty==='Easy' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' : s.difficulty==='Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'}`}>{s.difficulty}</span>
                </td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${s.status==='Accepted' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'}`}>{s.status}</span>
                </td>
                <td className="p-3">{s.submittedAt ? new Date(s.submittedAt).toLocaleString() : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between mt-3 text-sm">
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


