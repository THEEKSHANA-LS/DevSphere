import { Router } from 'express';
import { getProfile, updateProfile, updateCoverImage, followUser, unfollowUser, getFollowers, getFollowing, getSuggestedUsers } from '../controllers/user.controller.js';
import { protect, optionalAuth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import validate from '../middleware/validate.js';
import { updateProfileSchema } from '../validators/user.validator.js';

const router = Router();

router.get('/suggested', protect, getSuggestedUsers);
router.get('/:username', optionalAuth, getProfile);
router.put('/profile', protect, upload.single('avatar'), validate(updateProfileSchema), updateProfile);
router.put('/cover-image', protect, upload.single('coverImage'), updateCoverImage);
router.post('/follow/:id', protect, followUser);
router.post('/unfollow/:id', protect, unfollowUser);
router.get('/:id/followers', getFollowers);
router.get('/:id/following', getFollowing);

export default router;
