import Article from '../models/Article.js';
import Notification from '../models/Notification.js';
import AppError from '../utils/AppError.js';
import ApiResponse from '../utils/ApiResponse.js';
import createSlug from '../utils/slugify.js';
import { uploadToCloudinary } from '../middleware/upload.js';

/**
 * @desc    Get all published articles (paginated)
 * @route   GET /api/articles
 * @access  Public
 */
export const getArticles = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  // Build filter
  const filter = { status: 'published' };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.tag) filter.tags = { $in: [req.query.tag.toLowerCase()] };

  // Build sort
  let sort = { createdAt: -1 };
  if (req.query.sort === 'popular') sort = { views: -1 };
  if (req.query.sort === 'likes') sort = { likes: -1 };

  const [articles, total] = await Promise.all([
    Article.find(filter)
      .populate('author', 'name username avatar')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Article.countDocuments(filter),
  ]);

  ApiResponse.paginated(res, articles, {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  });
};

/**
 * @desc    Get trending articles
 * @route   GET /api/articles/trending
 * @access  Public
 */
export const getTrendingArticles = async (req, res) => {
  const articles = await Article.find({ status: 'published' })
    .populate('author', 'name username avatar')
    .sort({ views: -1, likes: -1 })
    .limit(10)
    .lean();

  ApiResponse.success(res, { articles });
};

/**
 * @desc    Get personalized feed (articles from followed users)
 * @route   GET /api/articles/feed
 * @access  Private
 */
export const getFeed = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = {
    author: { $in: req.user.following },
    status: 'published',
  };

  const [articles, total] = await Promise.all([
    Article.find(filter)
      .populate('author', 'name username avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Article.countDocuments(filter),
  ]);

  ApiResponse.paginated(res, articles, {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  });
};

/**
 * @desc    Get single article by slug
 * @route   GET /api/articles/:slug
 * @access  Public
 */
export const getArticleBySlug = async (req, res) => {
  const article = await Article.findOneAndUpdate(
    { slug: req.params.slug },
    { $inc: { views: 1 } },
    { new: true }
  )
    .populate('author', 'name username avatar bio followers')
    .populate({
      path: 'comments',
      populate: { path: 'user', select: 'name username avatar' },
      options: { sort: { createdAt: -1 }, limit: 20 },
    });

  if (!article) {
    throw new AppError('Article not found.', 404);
  }

  ApiResponse.success(res, { article });
};

/**
 * @desc    Create a new article
 * @route   POST /api/articles
 * @access  Private
 */
export const createArticle = async (req, res) => {
  const { title, description, content, category, tags, status } = req.body;

  const slug = createSlug(title);

  let coverImage = '';
  if (req.file) {
    coverImage = await uploadToCloudinary(req.file.buffer, 'devsphere/articles');
  }

  const article = await Article.create({
    title,
    slug,
    description,
    content,
    coverImage,
    author: req.user._id,
    category,
    tags,
    status,
  });

  await article.populate('author', 'name username avatar');

  ApiResponse.created(res, { article }, 'Article created successfully');
};

/**
 * @desc    Update an article
 * @route   PUT /api/articles/:id
 * @access  Private (author only)
 */
export const updateArticle = async (req, res) => {
  let article = await Article.findById(req.params.id);

  if (!article) {
    throw new AppError('Article not found.', 404);
  }

  if (article.author.toString() !== req.user._id.toString()) {
    throw new AppError('Not authorized to update this article.', 403);
  }

  // Handle cover image upload
  if (req.file) {
    const coverImage = await uploadToCloudinary(req.file.buffer, 'devsphere/articles');
    req.body.coverImage = coverImage;
  }

  // Regenerate slug if title changed
  if (req.body.title && req.body.title !== article.title) {
    req.body.slug = createSlug(req.body.title);
  }

  article = await Article.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('author', 'name username avatar');

  ApiResponse.success(res, { article }, 'Article updated successfully');
};

/**
 * @desc    Delete an article
 * @route   DELETE /api/articles/:id
 * @access  Private (author or admin)
 */
export const deleteArticle = async (req, res) => {
  const article = await Article.findById(req.params.id);

  if (!article) {
    throw new AppError('Article not found.', 404);
  }

  if (
    article.author.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    throw new AppError('Not authorized to delete this article.', 403);
  }

  await Article.findByIdAndDelete(req.params.id);

  ApiResponse.success(res, null, 'Article deleted successfully');
};

/**
 * @desc    Like/unlike an article
 * @route   POST /api/articles/:id/like
 * @access  Private
 */
export const toggleLikeArticle = async (req, res) => {
  const article = await Article.findById(req.params.id);

  if (!article) {
    throw new AppError('Article not found.', 404);
  }

  const userId = req.user._id;
  const isLiked = article.likes.includes(userId);

  if (isLiked) {
    await Article.findByIdAndUpdate(req.params.id, {
      $pull: { likes: userId },
    });
  } else {
    await Article.findByIdAndUpdate(req.params.id, {
      $addToSet: { likes: userId },
    });

    // Send notification if not liking own article
    if (article.author.toString() !== userId.toString()) {
      await Notification.create({
        receiver: article.author,
        sender: userId,
        type: 'like',
        message: `${req.user.name} liked your article "${article.title}"`,
        relatedId: article._id,
        relatedModel: 'Article',
      });

      const io = req.app.get('io');
      if (io) {
        io.to(`user:${article.author}`).emit('notification:new', {
          type: 'like',
          sender: { _id: req.user._id, name: req.user.name, avatar: req.user.avatar },
          message: `${req.user.name} liked your article "${article.title}"`,
        });
      }
    }
  }

  ApiResponse.success(res, { liked: !isLiked }, isLiked ? 'Article unliked' : 'Article liked');
};

/**
 * @desc    Get user's articles (drafts included for own profile)
 * @route   GET /api/articles/user/:userId
 * @access  Public
 */
export const getUserArticles = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { author: req.params.userId };

  // Only show published articles to other users
  if (!req.user || req.user._id.toString() !== req.params.userId) {
    filter.status = 'published';
  }

  const [articles, total] = await Promise.all([
    Article.find(filter)
      .populate('author', 'name username avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Article.countDocuments(filter),
  ]);

  ApiResponse.paginated(res, articles, {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  });
};
