import { Router } from 'express';
import { getSnippets, getSnippetById, createSnippet, updateSnippet, deleteSnippet, toggleLikeSnippet } from '../controllers/snippet.controller.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';
import { createSnippetSchema } from '../validators/user.validator.js';

const router = Router();

router.get('/', getSnippets);
router.get('/:id', getSnippetById);
router.post('/', protect, validate(createSnippetSchema), createSnippet);
router.put('/:id', protect, updateSnippet);
router.delete('/:id', protect, deleteSnippet);
router.post('/:id/like', protect, toggleLikeSnippet);

export default router;
