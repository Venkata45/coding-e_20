import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="space-y-20">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50 to-transparent dark:from-brand-900/20 pointer-events-none" />
        <div className="container-page py-20 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
              New: Weekly progress insights and department leaderboards
            </div>
            <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
              Grow faster with a clear picture of your coding journey
            </h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              Connect your LeetCode, HackerRank, and CodeChef accounts. Visualize progress, compete on leaderboards, and stay consistent with streaks.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <Link to="/login" className="btn btn-primary h-11 px-6">Get started</Link>
              <Link to="/register" className="btn btn-outline h-11 px-6">Create free account</Link>
            </div>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-5">
                <div className="text-2xl font-bold">150+</div>
                <div className="text-sm subtle">Problems solved (demo)</div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-5">
                <div className="text-2xl font-bold">6 weeks</div>
                <div className="text-sm subtle">Active streak</div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-5">
                <div className="text-2xl font-bold">#124</div>
                <div className="text-sm subtle">Global rank (demo)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container-page">
        <h2 className="text-2xl font-semibold mb-6">Why Coding Growth Lens</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard title="Unified dashboard" desc="All platforms in one place with clean visuals and actionable insights." />
          <FeatureCard title="Competitive leaderboards" desc="Global, college, and department rankings to drive motivation." />
          <FeatureCard title="Smart activity filters" desc="Slice by platform, difficulty, and status to review your work quickly." />
          <FeatureCard title="Weekly progress" desc="Track solves per week and maintain healthy consistency." />
          <FeatureCard title="Admin analytics" desc="Understand student engagement with aggregate charts and KPIs." />
          <FeatureCard title="Privacy-first" desc="You control your data. Disconnect accounts anytime." />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-page">
        <h2 className="text-2xl font-semibold mb-6">Loved by students and mentors</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Quote text="The weekly chart keeps me consistent. I finally hit a 6-week streak!" author="Demo Student" />
          <Quote text="Our department leaderboard created healthy competition. My solves doubled." author="Demo Admin" />
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page">
        <h2 className="text-2xl font-semibold mb-4">Frequently asked questions</h2>
        <div className="space-y-3">
          <Faq q="Is it free to start?" a="Yes. You can create an account and connect platforms for free." />
          <Faq q="How does data sync work?" a="We fetch your public submission/activity data securely and aggregate it." />
          <Faq q="Can I use a demo?" a="Yes. Enable demo mode on Login/Register to explore with mock data." />
        </div>
        <div className="mt-6">
          <Link to="/login" className="btn btn-primary h-11 px-6">Start now</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="container-page pb-12">
        <div className="text-sm subtle">© {new Date().getFullYear()} Coding Growth Lens</div>
      </footer>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-6">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{desc}</p>
    </div>
  );
}

function Quote({ text, author }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-6">
      <p className="text-sm italic">“{text}”</p>
      <div className="mt-3 text-xs text-slate-500">— {author}</div>
    </div>
  );
}

function Faq({ q, a }) {
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
      <div className="font-medium">{q}</div>
      <div className="text-sm text-slate-600 dark:text-slate-300 mt-1">{a}</div>
    </div>
  );
}


