import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as snippetsApi from '@/api/snippets.api';
import toast from 'react-hot-toast';
import { Send } from 'lucide-react';

const langs = ['javascript', 'typescript', 'python', 'java', 'dart', 'cpp', 'csharp', 'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'html', 'css', 'sql', 'bash', 'other'];

const CreateSnippetPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ title: '', description: '', language: 'javascript', code: '', tags: '' });

  const createSnippet = useMutation({
    mutationFn: (data) => snippetsApi.createSnippet(data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['snippets'] });
      toast.success('Snippet created!');
      navigate(`/snippet/${res.data.data.snippet._id}`);
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const tags = form.tags.split(',').map((t) => t.trim()).filter(Boolean);
    createSnippet.mutate({ ...form, tags });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100 mb-8">Share Code Snippet</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Title</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="React Authentication Hook"
            className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What does this code do?" rows={3}
            className="w-full p-3 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
        </div>
        <div className="flex gap-4">
          <div className="w-48">
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Language</label>
            <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}
              className="w-full px-3 py-2.5 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50">
              {langs.map((l) => <option key={l} value={l}>{l === 'cpp' ? 'C++' : l === 'csharp' ? 'C#' : l}</option>)}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Tags</label>
            <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="hooks, auth, custom-hook"
              className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Code</label>
          <textarea value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="Paste your code here..." rows={15}
            className="w-full p-4 bg-surface-900 text-surface-200 border border-surface-700 rounded-xl text-sm font-mono leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
        </div>
        <button type="submit" disabled={createSnippet.isPending}
          className="flex items-center gap-2 px-6 py-2.5 gradient-bg text-white font-medium rounded-xl hover:opacity-90 disabled:opacity-60">
          <Send className="w-4 h-4" /> {createSnippet.isPending ? 'Sharing...' : 'Share Snippet'}
        </button>
      </form>
    </div>
  );
};

export default CreateSnippetPage;
