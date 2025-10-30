function wait(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

function makeUser(role = 'student') {
  return {
    _id: role === 'admin' ? 'u_admin' : 'u_demo',
    name: role === 'admin' ? 'Demo Admin' : 'Demo Student',
    email: role === 'admin' ? 'admin@demo.edu' : 'demo@student.edu',
    role
  };
}

const mockStats = {
  totalSolved: 152,
  weeklyStreak: 6,
  globalRank: 124,
  byDifficulty: { Easy: 90, Medium: 50, Hard: 12 },
  weeklyProgress: Array.from({ length: 12 }).map((_, i) => ({ week: `W${i + 1}`, solved: 6 + ((i * 3) % 9) }))
};

const mockSubmissions = Array.from({ length: 20 }).map((_, i) => ({
  _id: `s_${i}`,
  platform: ['leetcode', 'codechef', 'hackerrank'][i % 3],
  title: `Problem ${i + 1}`,
  difficulty: ['Easy', 'Medium', 'Hard'][i % 3],
  status: i % 5 === 0 ? 'Wrong Answer' : 'Accepted',
  submittedAt: new Date(Date.now() - i * 3600_000).toISOString()
}));

const mockLeaderboards = {
  results: Array.from({ length: 10 }).map((_, i) => ({
    rank: i + 1,
    name: i === 3 ? 'You (Demo Student)' : `Student ${i + 1}`,
    solved: 300 - i * 7,
    streak: 10 - (i % 6),
    department: ['CSE', 'ECE', 'ME'][i % 3]
  }))
};

export function createMockClient() {
  let accounts = [
    { _id: 'acc_1', platform: 'leetcode', handle: 'demo_leet' },
    { _id: 'acc_2', platform: 'hackerrank', handle: 'demo_hr' }
  ];
  return {
    get: async (url, config = {}) => {
      await wait(250);
      if (url === '/student/me') return { data: { user: makeUser(localStorage.getItem('mockRole') || 'student') } };
      if (url === '/student/stats') return { data: mockStats };
      if (url.startsWith('/student/submissions')) return { data: { submissions: mockSubmissions } };
      if (url === '/student/accounts') return { data: { accounts } };
      if (url === '/admin/leaderboards') return { data: mockLeaderboards };
      return { data: {} };
    },
    post: async (url, payload) => {
      await wait(250);
      if (url === '/auth/login' || url === '/auth/register') {
        const role = payload?.role || localStorage.getItem('mockRole') || 'student';
        localStorage.setItem('mockRole', role);
        return { data: { token: 'mock-token', user: makeUser(role) } };
      }
      if (url === '/student/accounts') {
        const newAcc = { _id: `acc_${accounts.length + 1}`, ...payload };
        accounts = [...accounts, newAcc];
        return { data: { account: newAcc } };
      }
      if (url === '/auth/forgot') {
        return { data: { ok: true, message: 'Reset link sent (mock)' } };
      }
      if (url === '/auth/reset') {
        return { data: { ok: true, message: 'Password reset (mock)' } };
      }
      return { data: {} };
    },
    put: async (url, payload) => {
      await wait(200);
      if (url.startsWith('/student/accounts/')) {
        const id = url.split('/').pop();
        accounts = accounts.map((a) => (a._id === id ? { ...a, ...payload } : a));
        return { data: { ok: true } };
      }
      return { data: {} };
    },
    delete: async (url) => {
      await wait(200);
      if (url.startsWith('/student/accounts/')) {
        const id = url.split('/').pop();
        accounts = accounts.filter((a) => a._id !== id);
        return { data: { ok: true } };
      }
      return { data: {} };
    }
  };
}


