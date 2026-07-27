import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import * as adminApi from '@/api/admin.api';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Users, FileText, HelpCircle, Code2, TrendingUp, Shield } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const AdminDashboard = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['adminStats'],
    queryFn: () => adminApi.getDashboardStats(),
    select: (res) => res.data.data,
  });

  if (isLoading) return <div className="py-20"><LoadingSpinner size="lg" /></div>;

  const { stats, recentUsers, recentArticles } = data || {};

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'text-blue-500 bg-blue-50 dark:bg-blue-500/10' },
    { label: 'Published Articles', value: stats?.totalArticles || 0, icon: FileText, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' },
    { label: 'Questions', value: stats?.totalQuestions || 0, icon: HelpCircle, color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10' },
    { label: 'Code Snippets', value: stats?.totalSnippets || 0, icon: Code2, color: 'text-purple-500 bg-purple-50 dark:bg-purple-500/10' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-primary-50 dark:bg-primary-500/10 rounded-xl">
          <Shield className="w-6 h-6 text-primary-500" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Admin Dashboard</h1>
          <p className="text-sm text-surface-500">Platform overview and management</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-2xl font-bold text-surface-900 dark:text-surface-100">{value.toLocaleString()}</p>
            <p className="text-sm text-surface-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 p-5">
          <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-4">Recent Users</h3>
          <div className="space-y-3">
            {recentUsers?.map((u) => (
              <div key={u._id} className="flex items-center justify-between py-2">
                <Link to={`/profile/${u.username}`} className="flex items-center gap-3">
                  <img src={u.avatar || `https://ui-avatars.com/api/?name=${u.name}&background=6366f1&color=fff&size=32`} alt="" className="w-8 h-8 rounded-full" />
                  <div>
                    <p className="text-sm font-medium text-surface-800 dark:text-surface-200">{u.name}</p>
                    <p className="text-xs text-surface-400">@{u.username}</p>
                  </div>
                </Link>
                <span className="text-xs text-surface-400">
                  {u.createdAt && formatDistanceToNow(new Date(u.createdAt), { addSuffix: true })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Articles */}
        <div className="bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 p-5">
          <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-4">Recent Articles</h3>
          <div className="space-y-3">
            {recentArticles?.map((a) => (
              <div key={a._id} className="flex items-start justify-between py-2">
                <Link to={`/article/${a.slug}`} className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-surface-800 dark:text-surface-200 truncate hover:text-primary-500 transition-colors">{a.title}</p>
                  <p className="text-xs text-surface-400">by {a.author?.name}</p>
                </Link>
                <span className="text-xs text-surface-400 shrink-0 ml-3">
                  {a.views} views
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
