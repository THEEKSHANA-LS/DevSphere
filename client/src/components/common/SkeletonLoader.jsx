const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const items = Array.from({ length: count });

  if (type === 'card') {
    return items.map((_, i) => (
      <div key={i} className="bg-white dark:bg-surface-850 rounded-xl p-5 border border-surface-200 dark:border-surface-800 animate-pulse">
        <div className="skeleton h-40 rounded-lg mb-4" />
        <div className="skeleton h-5 w-3/4 rounded mb-3" />
        <div className="skeleton h-4 w-full rounded mb-2" />
        <div className="skeleton h-4 w-2/3 rounded mb-4" />
        <div className="flex items-center gap-3">
          <div className="skeleton w-8 h-8 rounded-full" />
          <div className="skeleton h-3 w-24 rounded" />
        </div>
      </div>
    ));
  }

  if (type === 'line') {
    return items.map((_, i) => (
      <div key={i} className="flex items-center gap-3 py-3 animate-pulse">
        <div className="skeleton w-10 h-10 rounded-full shrink-0" />
        <div className="flex-1">
          <div className="skeleton h-4 w-1/3 rounded mb-2" />
          <div className="skeleton h-3 w-2/3 rounded" />
        </div>
      </div>
    ));
  }

  return null;
};

export default SkeletonLoader;
