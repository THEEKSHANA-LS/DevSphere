import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import * as questionsApi from '@/api/questions.api';
import EmptyState from '@/components/common/EmptyState';
import SkeletonLoader from '@/components/common/SkeletonLoader';
import { HelpCircle, CheckCircle2, MessageCircle, Eye } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const QuestionsPage = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useQuery({
    queryKey: ['questions', page],
    queryFn: () => questionsApi.getQuestions({ page, limit: 10 }),
    select: (res) => res.data,
  });

  const questions = data?.data || [];

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Questions</h1>
        <Link to="/ask-question" className="px-4 py-2 gradient-bg text-white text-sm font-medium rounded-xl hover:opacity-90">
          Ask Question
        </Link>
      </div>

      {isLoading ? <SkeletonLoader type="line" count={5} /> : questions.length === 0 ? (
        <EmptyState icon={HelpCircle} title="No questions yet" description="Be the first to ask!" />
      ) : (
        <div className="space-y-3">
          {questions.map((q) => (
            <Link key={q._id} to={`/question/${q._id}`}
              className="block p-5 bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 hover:border-primary-300 dark:hover:border-primary-500/30 transition-all">
              <h3 className="text-base font-semibold text-surface-900 dark:text-surface-100 mb-2 hover:text-primary-500">{q.title}</h3>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {q.tags?.map((t) => <span key={t} className="px-2 py-0.5 text-xs rounded-full bg-surface-100 dark:bg-surface-800 text-surface-500">#{t}</span>)}
              </div>
              <div className="flex items-center gap-4 text-xs text-surface-400">
                <span className="flex items-center gap-1">
                  {q.acceptedAnswer ? <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> : <MessageCircle className="w-3.5 h-3.5" />}
                  {q.answerCount || 0} answers
                </span>
                <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{q.views || 0} views</span>
                <span>{q.author?.name}</span>
                <span>{q.createdAt && formatDistanceToNow(new Date(q.createdAt), { addSuffix: true })}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default QuestionsPage;
