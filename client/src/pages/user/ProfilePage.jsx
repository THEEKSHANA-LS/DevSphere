import { useParams, Link } from 'react-router-dom';
import { useUserProfile, useFollowUser, useUnfollowUser } from '@/hooks/useUsers';
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import * as articlesApi from '@/api/articles.api';
import ArticleCard from '@/components/article/ArticleCard';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { MapPin, Link as LinkIcon, Calendar, Users, FileText, Code2, HelpCircle, ExternalLink, Globe, Compass } from 'lucide-react';
import { useState } from 'react';
import { format } from 'date-fns';

const ProfilePage = () => {
  const { username } = useParams();
  const { user: me } = useSelector((s) => s.auth);
  const { data, isLoading } = useUserProfile(username);
  const follow = useFollowUser();
  const unfollow = useUnfollowUser();
  const [tab, setTab] = useState('articles');

  const user = data?.user;
  const stats = data?.stats;
  const isOwnProfile = me?._id === user?._id;
  const isFollowing = me?.following?.includes(user?._id);

  const { data: articlesData } = useQuery({
    queryKey: ['userArticles', user?._id],
    queryFn: () => articlesApi.getUserArticles(user._id),
    select: (res) => res.data.data,
    enabled: !!user?._id && tab === 'articles',
  });

  if (isLoading) return <div className="py-20"><LoadingSpinner size="lg" /></div>;
  if (!user) return <div className="py-20 text-center text-surface-500">User not found</div>;

  const socialIcons = { github: ExternalLink, linkedin: Compass, portfolio: Globe };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Cover */}
      <div className="h-48 rounded-2xl overflow-hidden mb-4 bg-gradient-to-r from-primary-600 to-accent-500">
        {user.coverImage && <img src={user.coverImage} alt="" className="w-full h-full object-cover" />}
      </div>

      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start gap-4 mb-8 -mt-16 sm:-mt-12 px-4">
        <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff&size=128`} alt=""
          className="w-24 h-24 rounded-2xl border-4 border-white dark:border-surface-950 object-cover shadow-lg" />
        <div className="flex-1">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">{user.name}</h1>
              <p className="text-surface-500">@{user.username}</p>
            </div>
            {isOwnProfile ? (
              <Link to="/settings" className="px-4 py-2 bg-surface-100 dark:bg-surface-800 text-sm font-medium rounded-xl hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors">
                Edit Profile
              </Link>
            ) : me && (
              <button onClick={() => (isFollowing ? unfollow : follow).mutate(user._id)}
                className={`px-5 py-2 text-sm font-medium rounded-xl transition-colors ${isFollowing ? 'bg-surface-100 dark:bg-surface-800 text-surface-600' : 'gradient-bg text-white'}`}>
                {isFollowing ? 'Following' : 'Follow'}
              </button>
            )}
          </div>

          {user.bio && <p className="text-sm text-surface-600 dark:text-surface-400 mt-2 max-w-lg">{user.bio}</p>}

          <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-surface-500">
            {user.location && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{user.location}</span>}
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />Joined {format(new Date(user.createdAt), 'MMM yyyy')}</span>
            <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /><b className="text-surface-700 dark:text-surface-200">{user.followerCount}</b> followers</span>
            <span><b className="text-surface-700 dark:text-surface-200">{user.followingCount}</b> following</span>
          </div>

          {/* Social Links */}
          {user.socialLinks && (
            <div className="flex gap-2 mt-3">
              {Object.entries(user.socialLinks).filter(([, v]) => v).map(([key, url]) => {
                const Icon = socialIcons[key] || LinkIcon;
                return (
                  <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="p-2 bg-surface-100 dark:bg-surface-800 rounded-lg hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors">
                    <Icon className="w-4 h-4 text-surface-500" />
                  </a>
                );
              })}
            </div>
          )}

          {/* Skills */}
          {user.skills?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {user.skills.map((s) => (
                <span key={s} className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">{s}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-surface-100 dark:bg-surface-850 p-1 rounded-xl w-fit">
        {[
          { key: 'articles', label: 'Articles', icon: FileText, count: stats?.articleCount },
          { key: 'snippets', label: 'Snippets', icon: Code2, count: stats?.snippetCount },
          { key: 'questions', label: 'Questions', icon: HelpCircle, count: stats?.questionCount },
        ].map(({ key, label, icon: Icon, count }) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-all ${tab === key ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-surface-100 shadow-sm' : 'text-surface-500'}`}>
            <Icon className="w-4 h-4" />{label}
            {count > 0 && <span className="text-xs bg-surface-200 dark:bg-surface-600 px-1.5 py-0.5 rounded-full">{count}</span>}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'articles' && (
        <div className="grid gap-5">
          {articlesData?.length > 0 ? articlesData.map((a) => <ArticleCard key={a._id} article={a} />) :
            <p className="text-center text-surface-400 py-12">No articles yet</p>}
        </div>
      )}
      {tab === 'snippets' && <p className="text-center text-surface-400 py-12">No snippets yet</p>}
      {tab === 'questions' && <p className="text-center text-surface-400 py-12">No questions yet</p>}
    </div>
  );
};

export default ProfilePage;
