import Question from '../models/Question.js';
import Answer from '../models/Answer.js';
import Notification from '../models/Notification.js';
import AppError from '../utils/AppError.js';
import ApiResponse from '../utils/ApiResponse.js';

export const getQuestions = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const filter = {};
  if (req.query.tag) filter.tags = { $in: [req.query.tag.toLowerCase()] };
  let sort = { createdAt: -1 };
  if (req.query.sort === 'votes') sort = { 'votes.length': -1 };
  if (req.query.sort === 'views') sort = { views: -1 };

  const [questions, total] = await Promise.all([
    Question.find(filter).populate('author', 'name username avatar').populate('answerCount').sort(sort).skip(skip).limit(limit).lean({ virtuals: true }),
    Question.countDocuments(filter),
  ]);
  ApiResponse.paginated(res, questions, { page, limit, total, pages: Math.ceil(total / limit) });
};

export const getQuestionById = async (req, res) => {
  const question = await Question.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true })
    .populate('author', 'name username avatar')
    .populate({ path: 'answers', populate: { path: 'author', select: 'name username avatar' }, options: { sort: { isAccepted: -1, createdAt: -1 } } });
  if (!question) throw new AppError('Question not found.', 404);
  ApiResponse.success(res, { question });
};

export const createQuestion = async (req, res) => {
  const question = await Question.create({ ...req.body, author: req.user._id });
  await question.populate('author', 'name username avatar');
  ApiResponse.created(res, { question }, 'Question posted');
};

export const createAnswer = async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) throw new AppError('Question not found.', 404);

  const answer = await Answer.create({ question: req.params.id, author: req.user._id, content: req.body.content });
  await answer.populate('author', 'name username avatar');

  if (question.author.toString() !== req.user._id.toString()) {
    await Notification.create({
      receiver: question.author, sender: req.user._id, type: 'answer',
      message: `${req.user.name} answered your question "${question.title}"`,
      relatedId: question._id, relatedModel: 'Question',
    });
    const io = req.app.get('io');
    if (io) io.to(`user:${question.author}`).emit('notification:new', { type: 'answer', message: `${req.user.name} answered your question` });
  }
  ApiResponse.created(res, { answer }, 'Answer posted');
};

export const voteQuestion = async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) throw new AppError('Question not found.', 404);
  const existingVote = question.votes.find(v => v.user.toString() === req.user._id.toString());
  if (existingVote) {
    if (existingVote.value === req.body.value) {
      question.votes = question.votes.filter(v => v.user.toString() !== req.user._id.toString());
    } else {
      existingVote.value = req.body.value;
    }
  } else {
    question.votes.push({ user: req.user._id, value: req.body.value });
  }
  await question.save();
  ApiResponse.success(res, { voteCount: question.voteCount });
};

export const voteAnswer = async (req, res) => {
  const answer = await Answer.findById(req.params.id);
  if (!answer) throw new AppError('Answer not found.', 404);
  const existingVote = answer.votes.find(v => v.user.toString() === req.user._id.toString());
  if (existingVote) {
    if (existingVote.value === req.body.value) {
      answer.votes = answer.votes.filter(v => v.user.toString() !== req.user._id.toString());
    } else {
      existingVote.value = req.body.value;
    }
  } else {
    answer.votes.push({ user: req.user._id, value: req.body.value });
  }
  await answer.save();
  ApiResponse.success(res, { voteCount: answer.voteCount });
};

export const acceptAnswer = async (req, res) => {
  const answer = await Answer.findById(req.params.id).populate('question');
  if (!answer) throw new AppError('Answer not found.', 404);
  const question = await Question.findById(answer.question);
  if (question.author.toString() !== req.user._id.toString()) throw new AppError('Only question author can accept.', 403);

  // Unaccept previous
  if (question.acceptedAnswer) {
    await Answer.findByIdAndUpdate(question.acceptedAnswer, { isAccepted: false });
  }
  answer.isAccepted = true;
  await answer.save();
  question.acceptedAnswer = answer._id;
  await question.save();

  if (answer.author.toString() !== req.user._id.toString()) {
    await Notification.create({
      receiver: answer.author, sender: req.user._id, type: 'accept_answer',
      message: `${req.user.name} accepted your answer`, relatedId: question._id, relatedModel: 'Question',
    });
  }
  ApiResponse.success(res, null, 'Answer accepted');
};
