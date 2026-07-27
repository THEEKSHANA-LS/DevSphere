import { Router } from 'express';
import { getArticles, getTrendingArticles, getFeed, getArticleBySlug, createArticle, updateArticle, deleteArticle, toggleLikeArticle, getUserArticles } from '../controllers/article.controller.js';
import { protect, optionalAuth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import validate from '../middleware/validate.js';
import { createArticleSchema, updateArticleSchema } from '../validators/article.validator.js';

const router = Router();

router.get('/', getArticles);
router.get('/trending', getTrendingArticles);
router.get('/feed', protect, getFeed);
router.get('/user/:userId', optionalAuth, getUserArticles);
router.get('/:slug', getArticleBySlug);
router.post('/', protect, upload.single('coverImage'), validate(createArticleSchema), createArticle);
router.put('/:id', protect, upload.single('coverImage'), validate(updateArticleSchema), updateArticle);
router.delete('/:id', protect, deleteArticle);
router.post('/:id/like', protect, toggleLikeArticle);

export default router;
