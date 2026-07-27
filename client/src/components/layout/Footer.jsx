import { Link } from 'react-router-dom';
import { ExternalLink, Globe, Link as LinkIcon, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-950 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-lg mb-3">
              <div className="w-7 h-7 gradient-bg rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">D</span>
              </div>
              <span className="gradient-text">DevSphere</span>
            </Link>
            <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
              AI-powered knowledge sharing platform for developers.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-sm text-surface-900 dark:text-surface-100 mb-3">Product</h4>
            <div className="flex flex-col gap-2">
              <Link to="/explore" className="text-sm text-surface-500 hover:text-primary-500 transition-colors">Explore</Link>
              <Link to="/articles" className="text-sm text-surface-500 hover:text-primary-500 transition-colors">Articles</Link>
              <Link to="/questions" className="text-sm text-surface-500 hover:text-primary-500 transition-colors">Questions</Link>
              <Link to="/snippets" className="text-sm text-surface-500 hover:text-primary-500 transition-colors">Snippets</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm text-surface-900 dark:text-surface-100 mb-3">Company</h4>
            <div className="flex flex-col gap-2">
              <Link to="/about" className="text-sm text-surface-500 hover:text-primary-500 transition-colors">About</Link>
              <Link to="/privacy" className="text-sm text-surface-500 hover:text-primary-500 transition-colors">Privacy</Link>
              <Link to="/terms" className="text-sm text-surface-500 hover:text-primary-500 transition-colors">Terms</Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-sm text-surface-900 dark:text-surface-100 mb-3">Connect</h4>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors">
                <ExternalLink className="w-4 h-4 text-surface-600 dark:text-surface-300" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors">
                <Globe className="w-4 h-4 text-surface-600 dark:text-surface-300" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors">
                <LinkIcon className="w-4 h-4 text-surface-600 dark:text-surface-300" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-surface-100 dark:border-surface-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-surface-400">© 2026 DevSphere. All rights reserved.</p>
          <p className="text-xs text-surface-400 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> by developers, for developers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
