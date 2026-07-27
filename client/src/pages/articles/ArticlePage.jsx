import { useParams, Link } from 'react-router-dom';
import { useArticle, useToggleLike } from '@/hooks/useArticles';
import { useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import * as commentsApi from '@/api/comments.api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Heart, Eye, Clock, Calendar, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { useState } from 'react';
import toast from 'react-hot-toast';

const ArticlePage = () => {
  const { slug } = useParams();
  const { user } = useSelector((s) => s.auth);
  const { data: article, isLoading } = useArticle(slug);
  const toggleLike = useToggleLike();
  const queryClient = useQueryClient();
  const [comment, setComment] = useState('');

  const { data: commentsData } = useQuery({
    queryKey: ['comments', article?._id],
    queryFn: () => commentsApi.getComments(article._id),
    select: (res) => res.data.data,
    enabled: !!article?._id,
  });

  const addComment = useMutation({
    mutationFn: (data) => commentsApi.createComment(data),
    onSuccess: () => {
      setComment('');
      queryClient.invalidateQueries({ queryKey: ['comments'] });
      toast.success('Comment added!');
    },
  });

  const isLiked = article?.likes?.includes(user?._id);
  const comments = commentsData || [];

  if (isLoading) return <div className="py-20"><LoadingSpinner size="lg" /></div>;
  if (!article) return <div className="py-20 text-center text-surface-500">Article not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Link to="/articles" className="inline-flex items-center gap-1.5 text-sm text-surface-500 hover:text-primary-500 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to articles
      </Link>

      {/* Cover Image */}
      {article.coverImage && (
        <img src={article.coverImage} alt={article.title} className="w-full h-64 sm:h-80 object-cover rounded-2xl mb-8" />
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {article.tags?.map((tag) => (
          <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">#{tag}</span>
        ))}
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-surface-100 mb-4 leading-tight">{article.title}</h1>

      {/* Author + Meta */}
      <div className="flex items-center justify-between flex-wrap gap-4 mb-8 pb-8 border-b border-surface-200 dark:border-surface-800">
        <Link to={`/profile/${article.author?.username}`} className="flex items-center gap-3">
          <img src={article.author?.avatar || `https://ui-avatars.com/api/?name=${article.author?.name}&background=6366f1&color=fff`} alt="" className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-medium text-surface-900 dark:text-surface-100">{article.author?.name}</p>
            <div className="flex items-center gap-3 text-xs text-surface-400">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDistanceToNow(new Date(article.createdAt), { addSuffix: true })}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{article.readingTime} min read</span>
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => user && toggleLike.mutate(article._id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${isLiked ? 'bg-red-50 dark:bg-red-500/10 text-red-500' : 'bg-surface-100 dark:bg-surface-800 text-surface-500 hover:text-red-500'}`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500' : ''}`} />
            {article.likes?.length || 0}
          </button>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-100 dark:bg-surface-800 rounded-lg text-sm text-surface-500">
            <Eye className="w-4 h-4" />{article.views}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="markdown-content text-surface-700 dark:text-surface-300 mb-12 whitespace-pre-wrap">
        {article.content}
      </div>

      {/* Comments Section */}
      <div className="border-t border-surface-200 dark:border-surface-800 pt-8">
        <h3 className="text-xl font-bold text-surface-900 dark:text-surface-100 mb-6">Comments ({comments.length || 0})</h3>

        {user && (
          <div className="flex gap-3 mb-8">
            <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`} alt="" className="w-8 h-8 rounded-full shrink-0" />
            <div className="flex-1">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write a comment..."
                rows={3}
                className="w-full p-3 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              />
              <button
                onClick={() => comment.trim() && addComment.mutate({ articleId: article._id, content: comment })}
                disabled={!comment.trim() || addComment.isPending}
                className="mt-2 px-4 py-2 gradient-bg text-white text-sm font-medium rounded-lg disabled:opacity-50"
              >
                Post Comment
              </button>
            </div>
          </div>
        )}

        {Array.isArray(comments) && comments.map((c) => (
          <div key={c._id} className="flex gap-3 py-4 border-b border-surface-100 dark:border-surface-800 last:border-0">
            <img src={c.user?.avatar || `https://ui-avatars.com/api/?name=${c.user?.name}`} alt="" className="w-8 h-8 rounded-full shrink-0" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-surface-800 dark:text-surface-200">{c.user?.name}</span>
                <span className="text-xs text-surface-400">{c.createdAt && formatDistanceToNow(new Date(c.createdAt), { addSuffix: true })}</span>
              </div>
              <p className="text-sm text-surface-600 dark:text-surface-400">{c.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArticlePage;
