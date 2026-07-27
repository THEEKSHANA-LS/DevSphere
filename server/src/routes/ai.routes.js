import { Router } from 'express';
import { generateContent, explainCode, improveGrammar, generateTags } from '../controllers/ai.controller.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/generate-content', protect, generateContent);
router.post('/explain-code', protect, explainCode);
router.post('/improve-grammar', protect, improveGrammar);
router.post('/generate-tags', protect, generateTags);

export default router;
