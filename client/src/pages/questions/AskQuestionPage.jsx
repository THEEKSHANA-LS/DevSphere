import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as questionsApi from '@/api/questions.api';
import toast from 'react-hot-toast';
import { Send } from 'lucide-react';

const AskQuestionPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ title: '', description: '', tags: '' });

  const createQuestion = useMutation({
    mutationFn: (data) => questionsApi.createQuestion(data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['questions'] });
      toast.success('Question posted!');
      navigate(`/question/${res.data.data.question._id}`);
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const tags = form.tags.split(',').map((t) => t.trim()).filter(Boolean);
    createQuestion.mutate({ ...form, tags });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100 mb-8">Ask a Question</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Title</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="What's your programming question?"
            className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Include all details someone would need to answer..." rows={10}
            className="w-full p-4 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm font-mono resize-y focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Tags</label>
          <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="react, hooks, state-management"
            className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
        </div>
        <button type="submit" disabled={createQuestion.isPending}
          className="flex items-center gap-2 px-6 py-2.5 gradient-bg text-white font-medium rounded-xl hover:opacity-90 disabled:opacity-60">
          <Send className="w-4 h-4" /> {createQuestion.isPending ? 'Posting...' : 'Post Question'}
        </button>
      </form>
    </div>
  );
};

export default AskQuestionPage;
