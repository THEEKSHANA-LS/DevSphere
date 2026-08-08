import User from '../models/User.js';
import Article from '../models/Article.js';
import CodeSnippet from '../models/CodeSnippet.js';
import Question from '../models/Question.js';
import Notification from '../models/Notification.js';
import AppError from '../utils/AppError.js';
import ApiResponse from '../utils/ApiResponse.js';
import { uploadToCloudinary } from '../middleware/upload.js';

/**
 * @desc    Get user profile by username
 * @route   GET /api/users/:username
 * @access  Public
 */
export const getProfile = async (req, res) => {
  const user = await User.findOne({ username: req.params.username })
    .populate('followers', 'name username avatar')
    .populate('following', 'name username avatar');

  if (!user) {
    throw new AppError('User not found.', 404);
  }

  // Get user's content counts
  const [articleCount, snippetCount, questionCount] = await Promise.all([
    Article.countDocuments({ author: user._id, status: 'published' }),
    CodeSnippet.countDocuments({ author: user._id }),
    Question.countDocuments({ author: user._id }),
  ]);

  ApiResponse.success(res, {
    user,
    stats: { articleCount, snippetCount, questionCount },
  });
};

/**
 * @desc    Update user profile
 * @route   PUT /api/users/profile
 * @access  Private
 */
export const updateProfile = async (req, res) => {
  const { name, bio, location, skills, socialLinks } = req.body;

  const updateData = {};
  if (name) updateData.name = name;
  if (bio !== undefined) updateData.bio = bio;
  if (location !== undefined) updateData.location = location;
  if (skills) updateData.skills = skills;
  if (socialLinks) updateData.socialLinks = socialLinks;

  // Handle avatar upload
  if (req.file) {
    const avatarUrl = await uploadToCloudinary(req.file.buffer, 'devsphere/avatars');
    updateData.avatar = avatarUrl;
  }

  const user = await User.findByIdAndUpdate(req.user._id, updateData, {
    new: true,
    runValidators: true,
  });

  ApiResponse.success(res, { user }, 'Profile updated successfully');
};

/**
 * @desc    Update cover image
 * @route   PUT /api/users/cover-image
 * @access  Private
 */
export const updateCoverImage = async (req, res) => {
  if (!req.file) {
    throw new AppError('Please provide a cover image.', 400);
  }

  const coverUrl = await uploadToCloudinary(req.file.buffer, 'devsphere/covers');

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { coverImage: coverUrl },
    { new: true }
  );

  ApiResponse.success(res, { user }, 'Cover image updated successfully');
};

/**
 * @desc    Follow a user
 * @route   POST /api/users/follow/:id
 * @access  Private
 */
export const followUser = async (req, res) => {
  const userToFollow = await User.findById(req.params.id);

  if (!userToFollow) {
    throw new AppError('User not found.', 404);
  }

  if (req.params.id === req.user._id.toString()) {
    throw new AppError('You cannot follow yourself.', 400);
  }

  // Check if already following
  if (req.user.following.includes(req.params.id)) {
    throw new AppError('You are already following this user.', 400);
  }

  // Add to following/followers lists
  await User.findByIdAndUpdate(req.user._id, {
    $addToSet: { following: req.params.id },
  });

  await User.findByIdAndUpdate(req.params.id, {
    $addToSet: { followers: req.user._id },
  });

  // Create notification
  await Notification.create({
    receiver: req.params.id,
    sender: req.user._id,
    type: 'follow',
    message: `${req.user.name} started following you`,
    relatedId: req.user._id,
    relatedModel: 'User',
  });

  // Emit socket event if available
  const io = req.app.get('io');
  if (io) {
    io.to(`user:${req.params.id}`).emit('notification:new', {
      type: 'follow',
      sender: { _id: req.user._id, name: req.user.name, avatar: req.user.avatar },
      message: `${req.user.name} started following you`,
    });
  }

  ApiResponse.success(res, null, 'User followed successfully');
};

/**
 * @desc    Unfollow a user
 * @route   POST /api/users/unfollow/:id
 * @access  Private
 */
export const unfollowUser = async (req, res) => {
  if (req.params.id === req.user._id.toString()) {
    throw new AppError('You cannot unfollow yourself.', 400);
  }

  await User.findByIdAndUpdate(req.user._id, {
    $pull: { following: req.params.id },
  });

  await User.findByIdAndUpdate(req.params.id, {
    $pull: { followers: req.user._id },
  });

  ApiResponse.success(res, null, 'User unfollowed successfully');
};

/**
 * @desc    Get user followers
 * @route   GET /api/users/:id/followers
 * @access  Public
 */
export const getFollowers = async (req, res) => {
  const user = await User.findById(req.params.id)
    .populate('followers', 'name username avatar bio');

  if (!user) throw new AppError('User not found.', 404);

  ApiResponse.success(res, { followers: user.followers });
};

/**
 * @desc    Get users being followed
 * @route   GET /api/users/:id/following
 * @access  Public
 */
export const getFollowing = async (req, res) => {
  const user = await User.findById(req.params.id)
    .populate('following', 'name username avatar bio');

  if (!user) throw new AppError('User not found.', 404);

  ApiResponse.success(res, { following: user.following });
};

/**
 * @desc    Get suggested users to follow
 * @route   GET /api/users/suggested
 * @access  Private
 */
export const getSuggestedUsers = async (req, res) => {
  const users = await User.find({
    _id: { $ne: req.user._id, $nin: req.user.following },
  })
    .select('name username avatar bio skills')
    .limit(5)
    .sort({ createdAt: -1 });

  ApiResponse.success(res, { users });
};
