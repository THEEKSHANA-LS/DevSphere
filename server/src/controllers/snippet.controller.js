import CodeSnippet from '../models/CodeSnippet.js';
import AppError from '../utils/AppError.js';
import ApiResponse from '../utils/ApiResponse.js';

export const getSnippets = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const filter = {};
  if (req.query.language) filter.language = req.query.language;
  if (req.query.tag) filter.tags = { $in: [req.query.tag.toLowerCase()] };

  const [snippets, total] = await Promise.all([
    CodeSnippet.find(filter).populate('author', 'name username avatar').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    CodeSnippet.countDocuments(filter),
  ]);
  ApiResponse.paginated(res, snippets, { page, limit, total, pages: Math.ceil(total / limit) });
};

export const getSnippetById = async (req, res) => {
  const snippet = await CodeSnippet.findById(req.params.id).populate('author', 'name username avatar bio');
  if (!snippet) throw new AppError('Snippet not found.', 404);
  ApiResponse.success(res, { snippet });
};

export const createSnippet = async (req, res) => {
  const snippet = await CodeSnippet.create({ ...req.body, author: req.user._id });
  await snippet.populate('author', 'name username avatar');
  ApiResponse.created(res, { snippet }, 'Snippet created');
};

export const updateSnippet = async (req, res) => {
  let snippet = await CodeSnippet.findById(req.params.id);
  if (!snippet) throw new AppError('Snippet not found.', 404);
  if (snippet.author.toString() !== req.user._id.toString()) throw new AppError('Not authorized.', 403);
  snippet = await CodeSnippet.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('author', 'name username avatar');
  ApiResponse.success(res, { snippet }, 'Snippet updated');
};

export const deleteSnippet = async (req, res) => {
  const snippet = await CodeSnippet.findById(req.params.id);
  if (!snippet) throw new AppError('Snippet not found.', 404);
  if (snippet.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') throw new AppError('Not authorized.', 403);
  await CodeSnippet.findByIdAndDelete(req.params.id);
  ApiResponse.success(res, null, 'Snippet deleted');
};

export const toggleLikeSnippet = async (req, res) => {
  const snippet = await CodeSnippet.findById(req.params.id);
  if (!snippet) throw new AppError('Snippet not found.', 404);
  const isLiked = snippet.likes.includes(req.user._id);
  if (isLiked) {
    await CodeSnippet.findByIdAndUpdate(req.params.id, { $pull: { likes: req.user._id } });
  } else {
    await CodeSnippet.findByIdAndUpdate(req.params.id, { $addToSet: { likes: req.user._id } });
  }
  ApiResponse.success(res, { liked: !isLiked });
};
