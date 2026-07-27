import User from '../models/User.js';
import Article from '../models/Article.js';
import Question from '../models/Question.js';
import CodeSnippet from '../models/CodeSnippet.js';
import ApiResponse from '../utils/ApiResponse.js';

export const globalSearch = async (req, res) => {
  const { q, type } = req.query;
  if (!q || q.trim().length < 2) {
    return ApiResponse.success(res, { users: [], articles: [], questions: [], snippets: [] });
  }

  const searchRegex = new RegExp(q, 'i');
  const results = {};

  if (!type || type === 'users') {
    results.users = await User.find({
      $or: [{ name: searchRegex }, { username: searchRegex }, { bio: searchRegex }],
    }).select('name username avatar bio skills').limit(10);
  }

  if (!type || type === 'articles') {
    results.articles = await Article.find({
      status: 'published',
      $or: [{ title: searchRegex }, { description: searchRegex }, { tags: searchRegex }],
    }).populate('author', 'name username avatar').select('title slug description coverImage readingTime likes createdAt').limit(10);
  }

  if (!type || type === 'questions') {
    results.questions = await Question.find({
      $or: [{ title: searchRegex }, { description: searchRegex }, { tags: searchRegex }],
    }).populate('author', 'name username avatar').select('title tags views votes createdAt').limit(10);
  }

  if (!type || type === 'snippets') {
    results.snippets = await CodeSnippet.find({
      $or: [{ title: searchRegex }, { description: searchRegex }, { tags: searchRegex }],
    }).populate('author', 'name username avatar').select('title language description likes createdAt').limit(10);
  }

  ApiResponse.success(res, results);
};
