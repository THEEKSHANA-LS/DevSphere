import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import * as searchApi from '@/api/search.api';
import ArticleCard from '@/components/article/ArticleCard';
import UserCard from '@/components/common/UserCard';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import EmptyState from '@/components/common/EmptyState';
import { Search, FileText, Users, HelpCircle, Code2 } from 'lucide-react';

const tabs = [
  { key: 'all', label: 'All', icon: Search },
  { key: 'users', label: 'Users', icon: Users },
  { key: 'articles', label: 'Articles', icon: FileText },
  { key: 'questions', label: 'Questions', icon: HelpCircle },
  { key: 'snippets', label: 'Snippets', icon: Code2 },
];

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [tab, setTab] = useState('all');

  const { data, isLoading } = useQuery({
    queryKey: ['search', q, tab],
    queryFn: () => searchApi.globalSearch({ q, type: tab !== 'all' ? tab : undefined }),
    select: (res) => res.data.data,
    enabled: q.length >= 2,
  });

  const hasResults = data && (data.users?.length || data.articles?.length || data.questions?.length || data.snippets?.length);

  return (
    <>
      <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100 mb-2">
        Search results for <span className="gradient-text">"{q}"</span>
      </h1>
      <p className="text-sm text-surface-500 mb-6">
        {hasResults ? `Found results across the platform` : 'Start typing to search'}
      </p>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-surface-100 dark:bg-surface-850 p-1 rounded-xl w-fit overflow-x-auto">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${
              tab === key ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-surface-100 shadow-sm' : 'text-surface-500'
            }`}>
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>

      {isLoading ? <LoadingSpinner className="py-20" /> : !hasResults ? (
        <EmptyState icon={Search} title="No results found" description={`Try different keywords or check your spelling`} />
      ) : (
        <div className="space-y-8">
          {/* Users */}
          {data.users?.length > 0 && (tab === 'all' || tab === 'users') && (
            <div>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-primary-500" /> Users</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {data.users.map((u) => <UserCard key={u._id} user={u} />)}
              </div>
            </div>
          )}

          {/* Articles */}
          {data.articles?.length > 0 && (tab === 'all' || tab === 'articles') && (
            <div>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-primary-500" /> Articles</h2>
              <div className="grid gap-4">
                {data.articles.map((a) => <ArticleCard key={a._id} article={a} />)}
              </div>
            </div>
          )}

          {/* Questions */}
          {data.questions?.length > 0 && (tab === 'all' || tab === 'questions') && (
            <div>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-4 flex items-center gap-2"><HelpCircle className="w-5 h-5 text-primary-500" /> Questions</h2>
              <div className="space-y-3">
                {data.questions.map((q) => (
                  <Link key={q._id} to={`/question/${q._id}`} className="block p-4 bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 hover:border-primary-300 transition-colors">
                    <h3 className="font-medium text-surface-900 dark:text-surface-100 hover:text-primary-500">{q.title}</h3>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {q.tags?.map((t) => <span key={t} className="px-2 py-0.5 text-xs rounded-full bg-surface-100 dark:bg-surface-800 text-surface-500">#{t}</span>)}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Snippets */}
          {data.snippets?.length > 0 && (tab === 'all' || tab === 'snippets') && (
            <div>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-4 flex items-center gap-2"><Code2 className="w-5 h-5 text-primary-500" /> Snippets</h2>
              <div className="space-y-3">
                {data.snippets.map((s) => (
                  <Link key={s._id} to={`/snippet/${s._id}`} className="block p-4 bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 hover:border-primary-300 transition-colors">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-surface-900 dark:text-surface-100">{s.title}</h3>
                      <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-surface-100 dark:bg-surface-800 text-surface-500">{s.language}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default SearchPage;
