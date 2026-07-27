import Comment from '../models/Comment.js';
import Article from '../models/Article.js';
import Notification from '../models/Notification.js';
import AppError from '../utils/AppError.js';
import ApiResponse from '../utils/ApiResponse.js';

export const createComment = async (req, res) => {
  const { articleId, content, parentCommentId } = req.body;
  const article = await Article.findById(articleId);
  if (!article) throw new AppError('Article not found.', 404);

  const comment = await Comment.create({
    user: req.user._id,
    article: articleId,
    content,
    parentComment: parentCommentId || null,
  });
  await comment.populate('user', 'name username avatar');

  if (article.author.toString() !== req.user._id.toString()) {
    await Notification.create({
      receiver: article.author,
      sender: req.user._id,
      type: 'comment',
      message: `${req.user.name} commented on "${article.title}"`,
      relatedId: article._id,
      relatedModel: 'Article',
    });
    const io = req.app.get('io');
    if (io) {
      io.to(`user:${article.author}`).emit('notification:new', {
        type: 'comment',
        sender: { _id: req.user._id, name: req.user.name, avatar: req.user.avatar },
        message: `${req.user.name} commented on "${article.title}"`,
      });
    }
  }
  ApiResponse.created(res, { comment }, 'Comment added');
};

export const getComments = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const filter = { article: req.params.articleId, parentComment: null };

  const [comments, total] = await Promise.all([
    Comment.find(filter)
      .populate('user', 'name username avatar')
      .populate({ path: 'replies', populate: { path: 'user', select: 'name username avatar' }, options: { sort: { createdAt: 1 } } })
      .sort({ createdAt: -1 }).skip(skip).limit(limit),
    Comment.countDocuments(filter),
  ]);
  ApiResponse.paginated(res, comments, { page, limit, total, pages: Math.ceil(total / limit) });
};

export const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) throw new AppError('Comment not found.', 404);
  if (comment.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new AppError('Not authorized.', 403);
  }
  await Comment.deleteMany({ $or: [{ _id: req.params.id }, { parentComment: req.params.id }] });
  ApiResponse.success(res, null, 'Comment deleted');
};

export const toggleLikeComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) throw new AppError('Comment not found.', 404);
  const isLiked = comment.likes.includes(req.user._id);
  if (isLiked) {
    await Comment.findByIdAndUpdate(req.params.id, { $pull: { likes: req.user._id } });
  } else {
    await Comment.findByIdAndUpdate(req.params.id, { $addToSet: { likes: req.user._id } });
  }
  ApiResponse.success(res, { liked: !isLiked });
};
