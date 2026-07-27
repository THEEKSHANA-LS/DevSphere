import { FileQuestion } from 'lucide-react';

const EmptyState = ({ icon: Icon = FileQuestion, title = 'Nothing here yet', description = '', action, className = '' }) => {
  return (
    <div className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className}`}>
      <div className="w-16 h-16 bg-surface-100 dark:bg-surface-800 rounded-2xl flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-surface-400" />
      </div>
      <h3 className="text-lg font-semibold text-surface-700 dark:text-surface-200 mb-1">{title}</h3>
      {description && <p className="text-sm text-surface-400 max-w-md mb-4">{description}</p>}
      {action}
    </div>
  );
};

export default EmptyState;
