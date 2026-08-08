import { Link } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import * as usersApi from '@/api/users.api';

const UserCard = ({ user, compact = false }) => {
  const { user: currentUser } = useSelector((s) => s.auth);
  const queryClient = useQueryClient();
  const isFollowing = currentUser?.following?.includes(user._id);
  const isSelf = currentUser?._id === user._id;

  const followMutation = useMutation({
    mutationFn: () => isFollowing ? usersApi.unfollowUser(user._id) : usersApi.followUser(user._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: ['suggestedUsers'] });
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });

  if (compact) {
    return (
      <div className="flex items-center justify-between py-2">
        <Link to={`/profile/${user.username}`} className="flex items-center gap-2.5 min-w-0">
          <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff&size=32`} alt="" className="w-8 h-8 rounded-full object-cover shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-surface-800 dark:text-surface-200 truncate">{user.name}</p>
            <p className="text-xs text-surface-400 truncate">@{user.username}</p>
          </div>
        </Link>
        {!isSelf && currentUser && (
          <button
            onClick={() => followMutation.mutate()}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
              isFollowing
                ? 'bg-surface-100 dark:bg-surface-800 text-surface-500 hover:bg-red-50 hover:text-red-500'
                : 'bg-primary-500 text-white hover:bg-primary-600'
            }`}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-surface-850 rounded-xl border border-surface-200 dark:border-surface-800 p-5 text-center hover:shadow-md transition-shadow">
      <Link to={`/profile/${user.username}`}>
        <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff&size=64`} alt="" className="w-16 h-16 rounded-full object-cover mx-auto mb-3" />
        <h4 className="font-semibold text-surface-900 dark:text-surface-100">{user.name}</h4>
        <p className="text-sm text-surface-400 mb-2">@{user.username}</p>
      </Link>
      {user.bio && <p className="text-xs text-surface-500 line-clamp-2 mb-3">{user.bio}</p>}
      {user.skills?.length > 0 && (
        <div className="flex flex-wrap gap-1 justify-center mb-3">
          {user.skills.slice(0, 3).map((s) => (
            <span key={s} className="px-2 py-0.5 text-xs bg-surface-100 dark:bg-surface-800 rounded-full text-surface-500">{s}</span>
          ))}
        </div>
      )}
      {!isSelf && currentUser && (
        <button
          onClick={() => followMutation.mutate()}
          className={`w-full py-2 text-sm font-medium rounded-lg transition-colors ${
            isFollowing ? 'bg-surface-100 dark:bg-surface-800 text-surface-500' : 'gradient-bg text-white'
          }`}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </button>
      )}
    </div>
  );
};

export default UserCard;
