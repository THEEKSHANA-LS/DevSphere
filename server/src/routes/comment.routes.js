import { Router } from 'express';
import { createComment, getComments, deleteComment, toggleLikeComment } from '../controllers/comment.controller.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/', protect, createComment);
router.get('/:articleId', getComments);
router.delete('/:id', protect, deleteComment);
router.post('/:id/like', protect, toggleLikeComment);

export default router;
