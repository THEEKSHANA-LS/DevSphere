import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import * as snippetsApi from '@/api/snippets.api';
import SkeletonLoader from '@/components/common/SkeletonLoader';
import EmptyState from '@/components/common/EmptyState';
import { Code2, Heart, Copy, Check } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const languages = ['all', 'javascript', 'typescript', 'python', 'java', 'dart', 'cpp', 'go', 'rust', 'html', 'css'];

const SnippetsPage = () => {
  const [lang, setLang] = useState('all');
  const [copied, setCopied] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ['snippets', lang],
    queryFn: () => snippetsApi.getSnippets(lang !== 'all' ? { language: lang } : {}),
    select: (res) => res.data.data,
  });

  const snippets = data || [];

  const copyCode = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Code Snippets</h1>
        <Link to="/create/snippet" className="px-4 py-2 gradient-bg text-white text-sm font-medium rounded-xl hover:opacity-90">
          Share Snippet
        </Link>
      </div>

      {/* Language Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {languages.map((l) => (
          <button key={l} onClick={() => setLang(l)}
            className={`px-3 py-1.5 text-sm rounded-full capitalize transition-colors ${lang === l ? 'gradient-bg text-white' : 'bg-surface-100 dark:bg-surface-800 text-surface-500 hover:bg-surface-200'}`}>
            {l === 'cpp' ? 'C++' : l}
          </button>
        ))}
      </div>

      {isLoading ? <SkeletonLoader type="card" count={4} /> : snippets.length === 0 ? (
        <EmptyState icon={Code2} title="No snippets yet" description="Share your first code snippet!" />
      ) : (
        <div className="grid gap-5">
          {snippets.map((s) => (
            <div key={s._id} className="bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <Link to={`/snippet/${s._id}`}>
                    <h3 className="text-base font-semibold text-surface-900 dark:text-surface-100 hover:text-primary-500 transition-colors">{s.title}</h3>
                  </Link>
                  <span className="px-2.5 py-0.5 text-xs font-mono font-medium rounded-full bg-surface-100 dark:bg-surface-800 text-surface-500 capitalize shrink-0">
                    {s.language === 'cpp' ? 'C++' : s.language}
                  </span>
                </div>
                {s.description && <p className="text-sm text-surface-500 mb-3 line-clamp-2">{s.description}</p>}
              </div>

              {/* Code Preview */}
              <div className="relative">
                <div className="flex items-center justify-between px-4 py-2 bg-surface-900 dark:bg-surface-950 border-y border-surface-800">
                  <span className="text-xs text-surface-400 font-mono">{s.language}</span>
                  <button onClick={() => copyCode(s._id, s.code)} className="text-xs text-surface-400 hover:text-white flex items-center gap-1 transition-colors">
                    {copied === s._id ? <><Check className="w-3 h-3" /> Copied!</> : <><Copy className="w-3 h-3" /> Copy</>}
                  </button>
                </div>
                <pre className="p-4 bg-surface-900 dark:bg-surface-950 overflow-x-auto max-h-48">
                  <code className="text-sm font-mono text-surface-200 leading-relaxed">{s.code}</code>
                </pre>
              </div>

              <div className="px-5 py-3 flex items-center justify-between text-xs text-surface-400">
                <div className="flex items-center gap-2">
                  <img src={s.author?.avatar || `https://ui-avatars.com/api/?name=${s.author?.name}&size=24`} alt="" className="w-5 h-5 rounded-full" />
                  <span>{s.author?.name}</span>
                  <span>·</span>
                  <span>{s.createdAt && formatDistanceToNow(new Date(s.createdAt), { addSuffix: true })}</span>
                </div>
                <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" />{s.likes?.length || 0}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default SnippetsPage;
