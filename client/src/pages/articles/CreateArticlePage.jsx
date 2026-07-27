import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateArticle } from '@/hooks/useArticles';
import { useMutation } from '@tanstack/react-query';
import * as aiApi from '@/api/ai.api';
import { Sparkles, Send, Image, X } from 'lucide-react';
import toast from 'react-hot-toast';

const categories = ['frontend', 'backend', 'fullstack', 'mobile', 'devops', 'ai-ml', 'database', 'security', 'career', 'other'];

const CreateArticlePage = () => {
  const navigate = useNavigate();
  const createArticle = useCreateArticle();
  const [form, setForm] = useState({ title: '', description: '', content: '', category: 'frontend', tags: '', status: 'draft' });
  const [coverImage, setCoverImage] = useState(null);
  const [coverPreview, setCoverPreview] = useState('');
  const [aiTopic, setAiTopic] = useState('');
  const [showAI, setShowAI] = useState(false);

  const aiGenerate = useMutation({
    mutationFn: (data) => aiApi.generateContent(data),
    onSuccess: (res) => {
      const c = res.data.data.content;
      if (c.title) setForm((f) => ({ ...f, title: c.title, tags: c.tags?.join(', ') || f.tags, category: c.category || f.category }));
      if (c.introduction) setForm((f) => ({ ...f, content: c.introduction + '\n\n' + (c.outline?.map((s) => `## ${s}\n\n`).join('') || '') }));
      toast.success('AI content generated!');
    },
    onError: () => toast.error('AI generation failed'),
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverImage(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (status) => {
    if (!form.title || !form.description || !form.content) {
      return toast.error('Please fill in all required fields');
    }
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('content', form.content);
    formData.append('category', form.category);
    formData.append('status', status);
    form.tags.split(',').map((t) => t.trim()).filter(Boolean).forEach((t) => formData.append('tags', t));
    if (coverImage) formData.append('coverImage', coverImage);

    createArticle.mutate(formData, {
      onSuccess: (res) => navigate(`/article/${res.data.data.article.slug}`),
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">Create Article</h1>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowAI(!showAI)} className="flex items-center gap-1.5 px-3 py-2 bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 text-sm font-medium rounded-xl hover:bg-purple-100 transition-colors">
            <Sparkles className="w-4 h-4" /> AI Assist
          </button>
          <button onClick={() => handleSubmit('draft')} className="px-4 py-2 bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-300 text-sm font-medium rounded-xl hover:bg-surface-200 dark:hover:bg-surface-700 transition-colors">
            Save Draft
          </button>
          <button onClick={() => handleSubmit('published')} disabled={createArticle.isPending}
            className="flex items-center gap-1.5 px-4 py-2 gradient-bg text-white text-sm font-medium rounded-xl hover:opacity-90 disabled:opacity-60">
            <Send className="w-4 h-4" /> Publish
          </button>
        </div>
      </div>

      {/* AI Panel */}
      {showAI && (
        <div className="mb-6 p-5 bg-purple-50/50 dark:bg-purple-500/5 border border-purple-200 dark:border-purple-500/20 rounded-xl animate-slide-down">
          <h3 className="text-sm font-semibold text-purple-700 dark:text-purple-400 mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> AI Article Assistant
          </h3>
          <div className="flex gap-2">
            <input value={aiTopic} onChange={(e) => setAiTopic(e.target.value)} placeholder="Enter a topic (e.g., React hooks tutorial)" className="flex-1 px-4 py-2 bg-white dark:bg-surface-900 border border-purple-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50" />
            <button onClick={() => aiTopic && aiGenerate.mutate({ topic: aiTopic })} disabled={aiGenerate.isPending}
              className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-xl hover:bg-purple-700 disabled:opacity-60">
              {aiGenerate.isPending ? 'Generating...' : 'Generate'}
            </button>
          </div>
        </div>
      )}

      <div className="space-y-5">
        {/* Cover Image */}
        <div>
          {coverPreview ? (
            <div className="relative">
              <img src={coverPreview} alt="" className="w-full h-48 object-cover rounded-xl" />
              <button onClick={() => { setCoverImage(null); setCoverPreview(''); }} className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full"><X className="w-4 h-4" /></button>
            </div>
          ) : (
            <label className="flex items-center justify-center gap-2 h-32 border-2 border-dashed border-surface-300 dark:border-surface-700 rounded-xl cursor-pointer hover:border-primary-400 transition-colors">
              <Image className="w-5 h-5 text-surface-400" />
              <span className="text-sm text-surface-400">Add cover image</span>
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          )}
        </div>

        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Article title..." className="w-full text-3xl font-bold bg-transparent border-0 text-surface-900 dark:text-surface-100 placeholder-surface-300 dark:placeholder-surface-600 focus:outline-none" />

        <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Short description..." className="w-full text-lg bg-transparent border-0 text-surface-500 placeholder-surface-300 dark:placeholder-surface-600 focus:outline-none" />

        <div className="flex gap-4">
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="px-3 py-2 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50">
            {categories.map((c) => <option key={c} value={c}>{c.replace('-', '/')}</option>)}
          </select>
          <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="Tags (comma separated)" className="flex-1 px-3 py-2 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
        </div>

        <textarea
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          placeholder="Write your article content here... (Markdown supported)"
          rows={20}
          className="w-full p-4 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm font-mono leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-primary-500/50"
        />
      </div>
    </div>
  );
};

export default CreateArticlePage;
