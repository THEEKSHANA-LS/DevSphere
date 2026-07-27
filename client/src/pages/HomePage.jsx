import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useArticles } from '@/hooks/useArticles';
import ArticleCard from '@/components/article/ArticleCard';
import SkeletonLoader from '@/components/common/SkeletonLoader';
import EmptyState from '@/components/common/EmptyState';
import RightSidebar from '@/components/layout/RightSidebar';
import { FileText } from 'lucide-react';

const HomePage = () => {
  const { isAuthenticated } = useSelector((s) => s.auth);
  const [tab, setTab] = useState('latest');
  const { data: articlesData, isLoading } = useArticles({ page: 1, limit: 10, sort: tab === 'popular' ? 'popular' : undefined });

  const articles = articlesData?.data || [];

  return (
    <div className="flex gap-8">
      <div className="flex-1 min-w-0">
        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 bg-surface-100 dark:bg-surface-850 p-1 rounded-xl w-fit">
          {['latest', 'popular'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-medium rounded-lg capitalize transition-all ${
                tab === t ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-surface-100 shadow-sm' : 'text-surface-500 hover:text-surface-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Articles */}
        {isLoading ? (
          <div className="grid gap-5">
            <SkeletonLoader type="card" count={3} />
          </div>
        ) : articles.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No articles yet"
            description="Be the first to share something with the community!"
            action={isAuthenticated && <Link to="/create/article" className="px-4 py-2 gradient-bg text-white text-sm font-medium rounded-xl">Write Article</Link>}
          />
        ) : (
          <div className="grid gap-5">
            {articles.map((article) => (
              <ArticleCard key={article._id} article={article} />
            ))}
          </div>
        )}
      </div>

      <RightSidebar />
    </div>
  );
};

export default HomePage;

