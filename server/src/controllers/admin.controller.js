import User from '../models/User.js';
import Article from '../models/Article.js';
import Question from '../models/Question.js';
import CodeSnippet from '../models/CodeSnippet.js';
import AppError from '../utils/AppError.js';
import ApiResponse from '../utils/ApiResponse.js';

export const getDashboardStats = async (req, res) => {
  const [totalUsers, totalArticles, totalQuestions, totalSnippets, recentUsers] = await Promise.all([
    User.countDocuments(),
    Article.countDocuments({ status: 'published' }),
    Question.countDocuments(),
    CodeSnippet.countDocuments(),
    User.find().sort({ createdAt: -1 }).limit(5).select('name username avatar createdAt'),
  ]);

  const recentArticles = await Article.find({ status: 'published' }).sort({ createdAt: -1 }).limit(5)
    .populate('author', 'name username avatar').select('title slug views likes createdAt');

  ApiResponse.success(res, {
    stats: { totalUsers, totalArticles, totalQuestions, totalSnippets },
    recentUsers,
    recentArticles,
  });
};

export const getUsers = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const [users, total] = await Promise.all([
    User.find().sort({ createdAt: -1 }).skip(skip).limit(limit).select('name username email avatar role createdAt'),
    User.countDocuments(),
  ]);
  ApiResponse.paginated(res, users, { page, limit, total, pages: Math.ceil(total / limit) });
};

export const updateUserRole = async (req, res) => {
  const { role } = req.body;
  if (!['user', 'admin'].includes(role)) throw new AppError('Invalid role.', 400);
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('name username role');
  if (!user) throw new AppError('User not found.', 404);
  ApiResponse.success(res, { user }, 'User role updated');
};

export const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('User not found.', 404);
  await Promise.all([
    Article.deleteMany({ author: req.params.id }),
    CodeSnippet.deleteMany({ author: req.params.id }),
    Question.deleteMany({ author: req.params.id }),
    User.findByIdAndDelete(req.params.id),
  ]);
  ApiResponse.success(res, null, 'User and their content deleted');
};
