import { NavLink } from 'react-router-dom';
import { Home, Compass, TrendingUp, Code2, HelpCircle, Bookmark, Sparkles, X } from 'lucide-react';
import { useEffect } from 'react';

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/explore', icon: Compass, label: 'Explore' },
  { to: '/trending', icon: TrendingUp, label: 'Trending' },
  { to: '/articles', icon: Bookmark, label: 'Articles' },
  { to: '/snippets', icon: Code2, label: 'Snippets' },
  { to: '/questions', icon: HelpCircle, label: 'Questions' },
  { to: '/ai-tools', icon: Sparkles, label: 'AI Tools' },
];

const trendingTags = ['react', 'nextjs', 'typescript', 'node', 'python', 'tailwindcss', 'flutter', 'docker'];

const Sidebar = ({ isOpen, onClose }) => {
  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-surface-900 lg:bg-transparent lg:dark:bg-transparent
        border-r border-surface-200 dark:border-surface-800 lg:border-none
        transform transition-transform duration-300 ease-in-out lg:transform-none lg:static lg:block shrink-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full overflow-y-auto lg:overflow-visible flex flex-col p-4 lg:p-0">
          
          {/* Mobile Header */}
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <div className="flex items-center gap-2 font-bold text-xl">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">D</span>
              </div>
              <span className="gradient-text">DevSphere</span>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800">
              <X className="w-5 h-5 text-surface-500" />
            </button>
          </div>

          <div className="lg:sticky lg:top-20 space-y-6 flex-1">
            {/* Navigation */}
            <nav className="space-y-1">
              {navItems.map(({ to, icon: Icon, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => onClose?.()}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400'
                        : 'text-surface-500 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-100'
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* Trending Tags */}
            <div className="bg-surface-50 dark:bg-surface-850 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-3">
                Trending Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map((tag) => (
                  <NavLink
                    key={tag}
                    to={`/explore?tag=${tag}`}
                    onClick={() => onClose?.()}
                    className="px-2.5 py-1 text-xs font-medium rounded-full bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-500/10 dark:hover:text-primary-400 transition-colors"
                  >
                    #{tag}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
