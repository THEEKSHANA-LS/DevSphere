import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Clock, Eye } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const ArticleCard = ({ article }) => {
  const { title, slug, description, coverImage, author, readingTime, likes, views, createdAt, tags } = article;

  return (
    <Link
      to={`/article/${slug}`}
      className="group block bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 overflow-hidden hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-500/30 transition-all duration-300"
    >
      {coverImage && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={coverImage}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
      )}

      <div className="p-5">
        {/* Tags */}
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors">
          {title}
        </h3>

        <p className="text-sm text-surface-500 dark:text-surface-400 line-clamp-2 mb-4">{description}</p>

        {/* Author + Meta */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={author?.avatar || `https://ui-avatars.com/api/?name=${author?.name}&background=6366f1&color=fff&size=32`}
              alt={author?.name}
              className="w-7 h-7 rounded-full object-cover"
            />
            <div>
              <p className="text-xs font-medium text-surface-700 dark:text-surface-200">{author?.name}</p>
              <p className="text-xs text-surface-400">
                {createdAt && formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-surface-400">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{readingTime}m</span>
            <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" />{likes?.length || 0}</span>
            <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{views || 0}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;
