import { Router } from 'express';
import { getQuestions, getQuestionById, createQuestion, createAnswer, voteQuestion, voteAnswer, acceptAnswer } from '../controllers/question.controller.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';
import { createQuestionSchema, createAnswerSchema } from '../validators/question.validator.js';

const router = Router();

router.get('/', getQuestions);
router.get('/:id', getQuestionById);
router.post('/', protect, validate(createQuestionSchema), createQuestion);
router.post('/:id/answer', protect, validate(createAnswerSchema), createAnswer);
router.post('/:id/vote', protect, voteQuestion);
router.post('/answers/:id/vote', protect, voteAnswer);
router.post('/answers/:id/accept', protect, acceptAnswer);

export default router;
