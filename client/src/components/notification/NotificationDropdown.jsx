import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { markRead, markAllRead } from '@/store/slices/notificationSlice';
import * as notifApi from '@/api/notifications.api';
import { Link } from 'react-router-dom';
import { Bell, Check, UserPlus, Heart, MessageCircle, HelpCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const iconMap = { follow: UserPlus, like: Heart, comment: MessageCircle, answer: HelpCircle, accept_answer: Check };

const NotificationDropdown = ({ onClose }) => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => notifApi.getNotifications({ limit: 10 }),
    select: (res) => res.data.data,
  });

  const markAllMutation = useMutation({
    mutationFn: () => notifApi.markAllAsRead(),
    onSuccess: () => {
      dispatch(markAllRead());
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const notifications = data?.notifications || [];

  return (
    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-surface-850 rounded-xl shadow-xl border border-surface-200 dark:border-surface-700 animate-scale-in overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-surface-100 dark:border-surface-700">
        <h3 className="font-semibold text-sm text-surface-900 dark:text-surface-100">Notifications</h3>
        <button
          onClick={() => markAllMutation.mutate()}
          className="text-xs text-primary-500 hover:text-primary-600 font-medium"
        >
          Mark all read
        </button>
      </div>

      <div className="max-h-80 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center">
            <Bell className="w-8 h-8 text-surface-300 dark:text-surface-600 mx-auto mb-2" />
            <p className="text-sm text-surface-400">No notifications yet</p>
          </div>
        ) : (
          notifications.map((notif) => {
            const Icon = iconMap[notif.type] || Bell;
            return (
              <div
                key={notif._id}
                className={`flex items-start gap-3 px-4 py-3 hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors cursor-pointer ${
                  !notif.read ? 'bg-primary-50/50 dark:bg-primary-500/5' : ''
                }`}
              >
                <div className={`p-1.5 rounded-full shrink-0 ${!notif.read ? 'bg-primary-100 dark:bg-primary-500/20' : 'bg-surface-100 dark:bg-surface-800'}`}>
                  <Icon className={`w-3.5 h-3.5 ${!notif.read ? 'text-primary-500' : 'text-surface-400'}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-surface-700 dark:text-surface-200 line-clamp-2">{notif.message}</p>
                  <p className="text-xs text-surface-400 mt-0.5">
                    {notif.createdAt ? formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true }) : ''}
                  </p>
                </div>
                {!notif.read && <div className="w-2 h-2 bg-primary-500 rounded-full shrink-0 mt-1.5" />}
              </div>
            );
          })
        )}
      </div>

      <Link
        to="/notifications"
        onClick={onClose}
        className="block text-center py-3 text-sm text-primary-500 hover:bg-surface-50 dark:hover:bg-surface-800 border-t border-surface-100 dark:border-surface-700 font-medium"
      >
        View all notifications
      </Link>
    </div>
  );
};

export default NotificationDropdown;
