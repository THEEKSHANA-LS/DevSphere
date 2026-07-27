import { useState } from 'react';
import { useArticles, useTrendingArticles } from '@/hooks/useArticles';
import ArticleCard from '@/components/article/ArticleCard';
import SkeletonLoader from '@/components/common/SkeletonLoader';
import { Compass, Flame } from 'lucide-react';

const categories = [
  { key: 'frontend', label: 'Frontend', emoji: '⚛️' },
  { key: 'backend', label: 'Backend', emoji: '🖥️' },
  { key: 'fullstack', label: 'Full Stack', emoji: '🔗' },
  { key: 'mobile', label: 'Mobile', emoji: '📱' },
  { key: 'devops', label: 'DevOps', emoji: '🚀' },
  { key: 'ai-ml', label: 'AI / ML', emoji: '🤖' },
  { key: 'database', label: 'Database', emoji: '🗄️' },
  { key: 'security', label: 'Security', emoji: '🔒' },
  { key: 'career', label: 'Career', emoji: '💼' },
];

const ExplorePage = () => {
  const [selectedCat, setSelectedCat] = useState(null);
  const { data, isLoading } = useArticles({ page: 1, limit: 12, ...(selectedCat && { category: selectedCat }) });
  const { data: trending } = useTrendingArticles();

  const articles = data?.data || [];

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100 flex items-center gap-2 mb-2">
          <Compass className="w-6 h-6 text-primary-500" /> Explore
        </h1>
        <p className="text-surface-500">Discover articles across categories</p>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 mb-8">
        {categories.map(({ key, label, emoji }) => (
          <button key={key} onClick={() => setSelectedCat(selectedCat === key ? null : key)}
            className={`p-3 rounded-xl text-center transition-all hover:-translate-y-0.5 ${
              selectedCat === key
                ? 'bg-primary-50 dark:bg-primary-500/10 border-2 border-primary-500 shadow-sm'
                : 'bg-white dark:bg-surface-850 border border-surface-200 dark:border-surface-800 hover:shadow-md'
            }`}>
            <span className="text-2xl block mb-1">{emoji}</span>
            <span className="text-xs font-medium text-surface-700 dark:text-surface-300">{label}</span>
          </button>
        ))}
      </div>

      {/* Trending Section */}
      {!selectedCat && trending?.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100 flex items-center gap-2 mb-4">
            <Flame className="w-5 h-5 text-orange-500" /> Trending Now
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {trending.slice(0, 4).map((a) => <ArticleCard key={a._id} article={a} />)}
          </div>
        </div>
      )}

      {/* Articles */}
      <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-4">
        {selectedCat ? `${selectedCat.replace('-', '/')} Articles` : 'Latest Articles'}
      </h2>
      {isLoading ? (
        <div className="grid sm:grid-cols-2 gap-4"><SkeletonLoader type="card" count={4} /></div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {articles.map((a) => <ArticleCard key={a._id} article={a} />)}
        </div>
      )}
    </>
  );
};

export default ExplorePage;
