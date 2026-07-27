import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowRight, Code2, FileText, HelpCircle, Sparkles, Users, TrendingUp, Zap } from 'lucide-react';

const features = [
  { icon: FileText, title: 'Write Articles', desc: 'Share your expertise with the community through rich markdown articles', color: 'text-blue-500 bg-blue-50 dark:bg-blue-500/10' },
  { icon: Code2, title: 'Code Snippets', desc: 'Share reusable code snippets with syntax highlighting in 18+ languages', color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' },
  { icon: HelpCircle, title: 'Q&A System', desc: 'Ask questions, get answers, and help fellow developers grow', color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10' },
  { icon: Sparkles, title: 'AI Assistant', desc: 'AI-powered writing help, code explanations, and tag generation', color: 'text-purple-500 bg-purple-50 dark:bg-purple-500/10' },
];

const stats = [
  { value: '50K+', label: 'Developers', icon: Users },
  { value: '25K+', label: 'Articles', icon: FileText },
  { value: '100K+', label: 'Answers', icon: HelpCircle },
  { value: '1M+', label: 'Code Snippets', icon: Code2 },
];

const LandingPage = () => {
  const { isAuthenticated } = useSelector((s) => s.auth);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 dark:bg-primary-500/10 rounded-full text-sm font-medium text-primary-600 dark:text-primary-400 mb-6 animate-fade-in">
              <Zap className="w-4 h-4" />
              AI-Powered Developer Platform
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-surface-900 dark:text-surface-100 mb-6 leading-tight animate-slide-up">
              Where Developers
              <span className="block gradient-text">Share & Grow</span>
            </h1>

            <p className="text-lg sm:text-xl text-surface-500 dark:text-surface-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Write articles, share code snippets, ask questions, and leverage AI to accelerate your development journey. Join the community.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              {isAuthenticated ? (
                <Link to="/explore" className="flex items-center gap-2 px-8 py-3.5 gradient-bg text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary-500/25">
                  Explore Articles <ArrowRight className="w-5 h-5" />
                </Link>
              ) : (
                <>
                  <Link to="/register" className="flex items-center gap-2 px-8 py-3.5 gradient-bg text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary-500/25">
                    Get Started Free <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link to="/explore" className="flex items-center gap-2 px-8 py-3.5 bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-200 font-semibold rounded-xl hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors">
                    Browse Articles
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-surface-100 dark:border-surface-800 bg-surface-50 dark:bg-surface-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center">
                <Icon className="w-6 h-6 text-primary-500 mx-auto mb-2" />
                <p className="text-3xl font-bold text-surface-900 dark:text-surface-100">{value}</p>
                <p className="text-sm text-surface-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4">
              Everything developers need
            </h2>
            <p className="text-lg text-surface-500 max-w-2xl mx-auto">
              A complete platform for sharing knowledge, writing code, and growing as a developer.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="group p-6 bg-white dark:bg-surface-850 rounded-2xl border border-surface-200 dark:border-surface-800 hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-2">{title}</h3>
                <p className="text-sm text-surface-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-90" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to start sharing?</h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Join DevSphere today and become part of a growing developer community.
          </p>
          <Link to="/register" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-primary-600 font-semibold rounded-xl hover:bg-surface-50 transition-colors shadow-lg">
            Create Free Account <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default LandingPage;
