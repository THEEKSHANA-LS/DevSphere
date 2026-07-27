import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import * as questionsApi from '@/api/questions.api';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { ChevronUp, ChevronDown, CheckCircle2, MessageCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';
import toast from 'react-hot-toast';

const QuestionPage = () => {
  const { id } = useParams();
  const { user } = useSelector((s) => s.auth);
  const queryClient = useQueryClient();
  const [answerText, setAnswerText] = useState('');

  const { data: question, isLoading } = useQuery({
    queryKey: ['question', id],
    queryFn: () => questionsApi.getQuestionById(id),
    select: (res) => res.data.data.question,
  });

  const addAnswer = useMutation({
    mutationFn: (data) => questionsApi.createAnswer(id, data),
    onSuccess: () => {
      setAnswerText('');
      queryClient.invalidateQueries({ queryKey: ['question', id] });
      toast.success('Answer posted!');
    },
  });

  const vote = useMutation({
    mutationFn: ({ answerId, value }) =>
      answerId ? questionsApi.voteAnswer(answerId, { value }) : questionsApi.voteQuestion(id, { value }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['question', id] }),
  });

  const accept = useMutation({
    mutationFn: (answerId) => questionsApi.acceptAnswer(answerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['question', id] });
      toast.success('Answer accepted!');
    },
  });

  if (isLoading) return <div className="py-20"><LoadingSpinner size="lg" /></div>;
  if (!question) return <div className="py-20 text-center text-surface-500">Question not found</div>;

  const answers = question.answers || [];
  const isAuthor = user?._id === question.author?._id;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Question */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100 mb-3">{question.title}</h1>
        <div className="flex flex-wrap gap-2 mb-4">
          {question.tags?.map((t) => (
            <span key={t} className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">#{t}</span>
          ))}
        </div>
        <div className="flex gap-4">
          {/* Vote buttons */}
          <div className="flex flex-col items-center gap-1">
            <button onClick={() => user && vote.mutate({ value: 1 })} className="p-1 hover:text-primary-500 text-surface-400 transition-colors">
              <ChevronUp className="w-6 h-6" />
            </button>
            <span className="text-lg font-bold text-surface-700 dark:text-surface-200">{question.voteCount || 0}</span>
            <button onClick={() => user && vote.mutate({ value: -1 })} className="p-1 hover:text-red-500 text-surface-400 transition-colors">
              <ChevronDown className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1">
            <div className="text-surface-700 dark:text-surface-300 whitespace-pre-wrap mb-4">{question.description}</div>
            <div className="flex items-center gap-2 text-xs text-surface-400">
              <img src={question.author?.avatar || `https://ui-avatars.com/api/?name=${question.author?.name}&background=6366f1&color=fff`} alt="" className="w-6 h-6 rounded-full" />
              <span className="font-medium text-surface-600 dark:text-surface-300">{question.author?.name}</span>
              <span>asked {formatDistanceToNow(new Date(question.createdAt), { addSuffix: true })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Answers */}
      <div className="border-t border-surface-200 dark:border-surface-800 pt-6">
        <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-6">{answers.length} Answer{answers.length !== 1 ? 's' : ''}</h3>
        {answers.map((a) => (
          <div key={a._id} className={`flex gap-4 py-6 border-b border-surface-100 dark:border-surface-800 ${a.isAccepted ? 'bg-green-50/50 dark:bg-green-500/5 -mx-4 px-4 rounded-xl' : ''}`}>
            <div className="flex flex-col items-center gap-1">
              <button onClick={() => user && vote.mutate({ answerId: a._id, value: 1 })} className="p-1 hover:text-primary-500 text-surface-400"><ChevronUp className="w-5 h-5" /></button>
              <span className="text-sm font-bold text-surface-700 dark:text-surface-200">{a.voteCount || 0}</span>
              <button onClick={() => user && vote.mutate({ answerId: a._id, value: -1 })} className="p-1 hover:text-red-500 text-surface-400"><ChevronDown className="w-5 h-5" /></button>
              {a.isAccepted && <CheckCircle2 className="w-6 h-6 text-green-500 mt-1" />}
              {isAuthor && !a.isAccepted && (
                <button onClick={() => accept.mutate(a._id)} className="p-1 hover:text-green-500 text-surface-300 mt-1" title="Accept answer">
                  <CheckCircle2 className="w-5 h-5" />
                </button>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-surface-700 dark:text-surface-300 whitespace-pre-wrap mb-3">{a.content}</div>
              <div className="flex items-center gap-2 text-xs text-surface-400">
                <img src={a.author?.avatar || `https://ui-avatars.com/api/?name=${a.author?.name}`} alt="" className="w-5 h-5 rounded-full" />
                <span className="font-medium text-surface-600 dark:text-surface-300">{a.author?.name}</span>
                <span>{a.createdAt && formatDistanceToNow(new Date(a.createdAt), { addSuffix: true })}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Answer */}
      {user && (
        <div className="mt-8">
          <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-4">Your Answer</h3>
          <textarea value={answerText} onChange={(e) => setAnswerText(e.target.value)} rows={6} placeholder="Write your answer..."
            className="w-full p-4 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm font-mono resize-y focus:outline-none focus:ring-2 focus:ring-primary-500/50 mb-3" />
          <button onClick={() => answerText.trim() && addAnswer.mutate({ content: answerText })} disabled={!answerText.trim() || addAnswer.isPending}
            className="px-5 py-2.5 gradient-bg text-white text-sm font-medium rounded-xl hover:opacity-90 disabled:opacity-60">
            {addAnswer.isPending ? 'Posting...' : 'Post Answer'}
          </button>
        </div>
      )}
    </div>
  );
};

export default QuestionPage;
