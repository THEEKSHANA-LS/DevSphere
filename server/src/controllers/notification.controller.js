import Notification from '../models/Notification.js';
import ApiResponse from '../utils/ApiResponse.js';

export const getNotifications = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const [notifications, total, unreadCount] = await Promise.all([
    Notification.find({ receiver: req.user._id })
      .populate('sender', 'name username avatar')
      .sort({ createdAt: -1 }).skip(skip).limit(limit),
    Notification.countDocuments({ receiver: req.user._id }),
    Notification.countDocuments({ receiver: req.user._id, read: false }),
  ]);
  ApiResponse.paginated(res, { notifications, unreadCount }, { page, limit, total, pages: Math.ceil(total / limit) });
};

export const markAsRead = async (req, res) => {
  await Notification.findByIdAndUpdate(req.params.id, { read: true });
  ApiResponse.success(res, null, 'Notification marked as read');
};

export const markAllAsRead = async (req, res) => {
  await Notification.updateMany({ receiver: req.user._id, read: false }, { read: true });
  ApiResponse.success(res, null, 'All notifications marked as read');
};
