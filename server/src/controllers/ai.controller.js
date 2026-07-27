import * as aiService from '../services/ai.service.js';
import AppError from '../utils/AppError.js';
import ApiResponse from '../utils/ApiResponse.js';

export const generateContent = async (req, res) => {
  const { topic } = req.body;
  if (!topic) throw new AppError('Topic is required.', 400);
  const content = await aiService.generateArticleContent(topic);
  ApiResponse.success(res, { content }, 'Content generated');
};

export const explainCode = async (req, res) => {
  const { code, language } = req.body;
  if (!code) throw new AppError('Code is required.', 400);
  const explanation = await aiService.explainCode(code, language);
  ApiResponse.success(res, { explanation }, 'Code explained');
};

export const improveGrammar = async (req, res) => {
  const { text } = req.body;
  if (!text) throw new AppError('Text is required.', 400);
  const improved = await aiService.improveGrammar(text);
  ApiResponse.success(res, { improved }, 'Grammar improved');
};

export const generateTags = async (req, res) => {
  const { content } = req.body;
  if (!content) throw new AppError('Content is required.', 400);
  const tags = await aiService.generateTags(content);
  ApiResponse.success(res, { tags }, 'Tags generated');
};
