import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import * as aiApi from '@/api/ai.api';
import { Sparkles, Code2, FileEdit, Tags, Send, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const AIToolsPage = () => {
  const [activeTab, setActiveTab] = useState('explain');
  const [codeInput, setCodeInput] = useState('');
  const [codeLang, setCodeLang] = useState('javascript');
  const [textInput, setTextInput] = useState('');
  const [topicInput, setTopicInput] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const explainCode = useMutation({
    mutationFn: (data) => aiApi.explainCode(data),
    onSuccess: (res) => setResult(res.data.data.explanation),
    onError: () => toast.error('Failed to explain code'),
  });

  const improveGrammar = useMutation({
    mutationFn: (data) => aiApi.improveGrammar(data),
    onSuccess: (res) => setResult(res.data.data.improved),
    onError: () => toast.error('Grammar improvement failed'),
  });

  const generateContent = useMutation({
    mutationFn: (data) => aiApi.generateContent(data),
    onSuccess: (res) => setResult(res.data.data.content),
    onError: () => toast.error('Content generation failed'),
  });

  const generateTags = useMutation({
    mutationFn: (data) => aiApi.generateTags(data),
    onSuccess: (res) => setResult(res.data.data.tags),
    onError: () => toast.error('Tag generation failed'),
  });

  const isPending = explainCode.isPending || improveGrammar.isPending || generateContent.isPending || generateTags.isPending;

  const tools = [
    { key: 'explain', label: 'Code Explainer', icon: Code2, color: 'text-blue-500 bg-blue-50 dark:bg-blue-500/10' },
    { key: 'grammar', label: 'Grammar Fixer', icon: FileEdit, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' },
    { key: 'article', label: 'Article Assistant', icon: Sparkles, color: 'text-purple-500 bg-purple-50 dark:bg-purple-500/10' },
    { key: 'tags', label: 'Tag Generator', icon: Tags, color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10' },
  ];

  const handleSubmit = () => {
    setResult(null);
    if (activeTab === 'explain') explainCode.mutate({ code: codeInput, language: codeLang });
    else if (activeTab === 'grammar') improveGrammar.mutate({ text: textInput });
    else if (activeTab === 'article') generateContent.mutate({ topic: topicInput });
    else if (activeTab === 'tags') generateTags.mutate({ content: tagInput });
  };

  const copyResult = () => {
    const text = typeof result === 'string' ? result : JSON.stringify(result, null, 2);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-50 dark:bg-purple-500/10 rounded-full text-sm font-medium text-purple-600 dark:text-purple-400 mb-4">
          <Sparkles className="w-4 h-4" /> Powered by Google Gemini
        </div>
        <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-100 mb-2">AI Developer Tools</h1>
        <p className="text-surface-500">Leverage AI to write better code and content</p>
      </div>

      {/* Tool Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {tools.map(({ key, label, icon: Icon, color }) => (
          <button key={key} onClick={() => { setActiveTab(key); setResult(null); }}
            className={`p-4 rounded-xl border-2 text-left transition-all ${
              activeTab === key ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-500/5' : 'border-surface-200 dark:border-surface-800 hover:border-surface-300'
            }`}>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-sm font-semibold text-surface-900 dark:text-surface-100">{label}</p>
          </button>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 p-6 mb-6">
        {activeTab === 'explain' && (
          <div className="space-y-4">
            <div className="flex gap-4">
              <select value={codeLang} onChange={(e) => setCodeLang(e.target.value)}
                className="px-3 py-2 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm">
                {['javascript', 'typescript', 'python', 'java', 'dart', 'cpp', 'go', 'rust'].map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <textarea value={codeInput} onChange={(e) => setCodeInput(e.target.value)} placeholder="Paste your code here..."
              rows={10} className="w-full p-4 bg-surface-900 text-surface-200 rounded-xl text-sm font-mono leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
          </div>
        )}
        {activeTab === 'grammar' && (
          <textarea value={textInput} onChange={(e) => setTextInput(e.target.value)} placeholder="Paste your article text here..."
            rows={10} className="w-full p-4 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm resize-y focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
        )}
        {activeTab === 'article' && (
          <input value={topicInput} onChange={(e) => setTopicInput(e.target.value)} placeholder="Enter a topic (e.g., React hooks tutorial)"
            className="w-full px-4 py-3 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
        )}
        {activeTab === 'tags' && (
          <textarea value={tagInput} onChange={(e) => setTagInput(e.target.value)} placeholder="Paste your article content here..."
            rows={8} className="w-full p-4 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm resize-y focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
        )}
        <button onClick={handleSubmit} disabled={isPending}
          className="mt-4 flex items-center gap-2 px-6 py-2.5 gradient-bg text-white font-medium rounded-xl hover:opacity-90 disabled:opacity-60">
          {isPending ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send className="w-4 h-4" />}
          {isPending ? 'Processing...' : 'Run AI'}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-surface-900 dark:text-surface-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" /> AI Result
            </h3>
            <button onClick={copyResult} className="flex items-center gap-1 text-sm text-surface-400 hover:text-surface-600 transition-colors">
              {copied ? <><Check className="w-4 h-4" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy</>}
            </button>
          </div>
          <div className="text-sm text-surface-700 dark:text-surface-300 whitespace-pre-wrap leading-relaxed">
            {typeof result === 'string' ? result : (
              <div className="space-y-4">
                {result.explanation && <div><h4 className="font-semibold mb-1">Explanation</h4><p>{result.explanation}</p></div>}
                {result.improvements?.length > 0 && <div><h4 className="font-semibold mb-1">Improvements</h4><ul className="list-disc pl-5 space-y-1">{result.improvements.map((i, idx) => <li key={idx}>{i}</li>)}</ul></div>}
                {result.bestPractices?.length > 0 && <div><h4 className="font-semibold mb-1">Best Practices</h4><ul className="list-disc pl-5 space-y-1">{result.bestPractices.map((b, idx) => <li key={idx}>{b}</li>)}</ul></div>}
                {result.title && <div><h4 className="font-semibold mb-1">Suggested Title</h4><p>{result.title}</p></div>}
                {result.introduction && <div><h4 className="font-semibold mb-1">Introduction</h4><p>{result.introduction}</p></div>}
                {result.outline?.length > 0 && <div><h4 className="font-semibold mb-1">Outline</h4><ol className="list-decimal pl-5 space-y-1">{result.outline.map((o, idx) => <li key={idx}>{o}</li>)}</ol></div>}
                {Array.isArray(result) && <div className="flex flex-wrap gap-2">{result.map((t, i) => <span key={i} className="px-3 py-1 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full text-sm">#{t}</span>)}</div>}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default AIToolsPage;
