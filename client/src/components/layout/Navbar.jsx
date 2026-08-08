import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '@/store/slices/themeSlice';
import { useLogout } from '@/hooks/useAuth';
import { Search, Sun, Moon, Bell, Plus, Menu, X, ChevronDown, LogOut, User, Settings, LayoutDashboard } from 'lucide-react';
import NotificationDropdown from '@/components/notification/NotificationDropdown';

const Navbar = ({ onMenuToggle, isSidebarOpen }) => {
  const { user, isAuthenticated } = useSelector((s) => s.auth);
  const { mode } = useSelector((s) => s.theme);
  const { unreadCount } = useSelector((s) => s.notifications);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const logoutMutation = useLogout();

  const [searchQuery, setSearchQuery] = useState('');
  const [internalMobileMenu, setInternalMobileMenu] = useState(false);
  
  const showMobileMenu = onMenuToggle ? isSidebarOpen : internalMobileMenu;
  const handleMobileToggle = onMenuToggle || (() => setInternalMobileMenu(!internalMobileMenu));
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const userMenuRef = useRef(null);
  const notifRef = useRef(null);

  // Close menus on outside click
  useEffect(() => {
    const handler = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setShowUserMenu(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    if (!onMenuToggle) {
      setInternalMobileMenu(false);
    }
  }, [location, onMenuToggle]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-surface-200 dark:border-surface-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">D</span>
            </div>
            <span className="hidden sm:block gradient-text">DevSphere</span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
              <input
                type="text"
                placeholder="Search articles, users, questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
              />
            </div>
          </form>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={() => dispatch(toggleTheme())}
              className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              aria-label="Toggle theme"
            >
              {mode === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-surface-500" />}
            </button>

            {isAuthenticated ? (
              <>
                {/* Create Button */}
                <div className="hidden sm:block">
                  <Link
                    to="/create/article"
                    className="flex items-center gap-1.5 px-3 py-2 gradient-bg text-white text-sm font-medium rounded-xl hover:opacity-90 transition-opacity"
                  >
                    <Plus className="w-4 h-4" />
                    Create
                  </Link>
                </div>

                {/* Notifications */}
                <div ref={notifRef} className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                  >
                    <Bell className="w-5 h-5 text-surface-500 dark:text-surface-400" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>
                  {showNotifications && <NotificationDropdown onClose={() => setShowNotifications(false)} />}
                </div>

                {/* User Menu */}
                <div ref={userMenuRef} className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
                  >
                    <img
                      src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <ChevronDown className="w-3.5 h-3.5 text-surface-400 hidden sm:block" />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-surface-850 rounded-xl shadow-lg border border-surface-200 dark:border-surface-700 py-2 animate-scale-in">
                      <div className="px-4 py-2 border-b border-surface-100 dark:border-surface-700">
                        <p className="font-medium text-sm text-surface-900 dark:text-surface-100">{user.name}</p>
                        <p className="text-xs text-surface-400">@{user.username}</p>
                      </div>
                      <Link to={`/profile/${user.username}`} className="flex items-center gap-2 px-4 py-2 text-sm text-surface-600 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800">
                        <User className="w-4 h-4" /> Profile
                      </Link>
                      <Link to="/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-surface-600 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800">
                        <Settings className="w-4 h-4" /> Settings
                      </Link>
                      {user.role === 'admin' && (
                        <Link to="/admin/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-surface-600 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-800">
                          <LayoutDashboard className="w-4 h-4" /> Admin
                        </Link>
                      )}
                      <hr className="my-1 border-surface-100 dark:border-surface-700" />
                      <button
                        onClick={() => logoutMutation.mutate()}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-surface-600 dark:text-surface-300 hover:text-surface-900 dark:hover:text-white transition-colors">
                  Login
                </Link>
                <Link to="/register" className="px-4 py-2 gradient-bg text-white text-sm font-medium rounded-xl hover:opacity-90 transition-opacity">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={handleMobileToggle}
              className="md:hidden p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800"
            >
              {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu (Only shows if no Sidebar is provided) */}
        {!onMenuToggle && showMobileMenu && (
          <div className="md:hidden border-t border-surface-200 dark:border-surface-800 py-4 animate-slide-down">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                />
              </div>
            </form>
            <div className="flex flex-col gap-1">
              <Link to="/explore" className="px-4 py-2 text-sm rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800">Explore</Link>
              <Link to="/articles" className="px-4 py-2 text-sm rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800">Articles</Link>
              <Link to="/questions" className="px-4 py-2 text-sm rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800">Questions</Link>
              <Link to="/snippets" className="px-4 py-2 text-sm rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800">Snippets</Link>
              {isAuthenticated && (
                <Link to="/create/article" className="px-4 py-2 text-sm gradient-bg text-white rounded-lg mt-2 text-center">
                  Create Article
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
