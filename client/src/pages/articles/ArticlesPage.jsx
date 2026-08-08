import { useState } from 'react';
import { useArticles } from '@/hooks/useArticles';
import ArticleCard from '@/components/article/ArticleCard';
import SkeletonLoader from '@/components/common/SkeletonLoader';
import EmptyState from '@/components/common/EmptyState';
import { FileText } from 'lucide-react';

const categories = ['all', 'frontend', 'backend', 'fullstack', 'mobile', 'devops', 'ai-ml', 'database', 'security', 'career'];

const ArticlesPage = () => {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('latest');

  const params = { page, limit: 12, ...(category !== 'all' && { category }), ...(sort === 'popular' && { sort: 'popular' }) };
  const { data, isLoading } = useArticles(params);
  const articles = data?.data || [];
  const pagination = data?.pagination;

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Articles</h1>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-1.5 bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-lg text-sm">
          <option value="latest">Latest</option>
          <option value="popular">Popular</option>
        </select>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((c) => (
          <button key={c} onClick={() => { setCategory(c); setPage(1); }}
            className={`px-3 py-1.5 text-sm rounded-full capitalize transition-colors ${category === c ? 'gradient-bg text-white' : 'bg-surface-100 dark:bg-surface-800 text-surface-500 hover:bg-surface-200 dark:hover:bg-surface-700'}`}>
            {c.replace('-', '/')}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 gap-5"><SkeletonLoader type="card" count={4} /></div>
      ) : articles.length === 0 ? (
        <EmptyState icon={FileText} title="No articles found" description="Try changing your filters or write the first article!" />
      ) : (
        <>
          <div className="grid sm:grid-cols-2 gap-5">{articles.map((a) => <ArticleCard key={a._id} article={a} />)}</div>
          {pagination && pagination.pages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: pagination.pages }, (_, i) => (
                <button key={i} onClick={() => setPage(i + 1)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${page === i + 1 ? 'gradient-bg text-white' : 'bg-surface-100 dark:bg-surface-800 text-surface-500 hover:bg-surface-200'}`}>
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
};

export default ArticlesPage;
