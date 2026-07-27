import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';
import { useTrendingArticles } from '@/hooks/useArticles';
import { useSuggestedUsers } from '@/hooks/useUsers';
import UserCard from '@/components/common/UserCard';

const RightSidebar = () => {
  const { data: trendingArticles } = useTrendingArticles();
  const { data: suggestedUsers } = useSuggestedUsers();

  if (!trendingArticles?.length && !suggestedUsers?.length) {
    return null;
  }

  return (
    <aside className="hidden xl:block w-72 shrink-0">
      <div className="sticky top-20 space-y-6">
        {/* Trending */}
        {trendingArticles?.length > 0 && (
          <div className="bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 p-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-surface-900 dark:text-surface-100 mb-3">
              <TrendingUp className="w-4 h-4 text-primary-500" /> Trending
            </h3>
            <div className="space-y-3">
              {trendingArticles.slice(0, 5).map((a, i) => (
                <Link key={a._id} to={`/article/${a.slug}`} className="flex items-start gap-3 group">
                  <span className="text-lg font-bold text-surface-200 dark:text-surface-700 w-6">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-surface-700 dark:text-surface-200 line-clamp-2 group-hover:text-primary-500 transition-colors">
                      {a.title}
                    </p>
                    <p className="text-xs text-surface-400 mt-0.5">{a.author?.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Suggested Users */}
        {suggestedUsers?.length > 0 && (
          <div className="bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 p-4">
            <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-3">
              Who to follow
            </h3>
            <div className="space-y-1">
              {suggestedUsers.map((u) => (
                <UserCard key={u._id} user={u} compact />
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default RightSidebar;
