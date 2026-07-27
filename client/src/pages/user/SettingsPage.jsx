import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useUpdateProfile } from '@/hooks/useUsers';
import { updateUser } from '@/store/slices/authSlice';
import { Camera, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const SettingsPage = () => {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const updateProfile = useUpdateProfile();

  const [form, setForm] = useState({
    name: user?.name || '', bio: user?.bio || '', location: user?.location || '',
    skills: user?.skills?.join(', ') || '',
    github: user?.socialLinks?.github || '', linkedin: user?.socialLinks?.linkedin || '',
    portfolio: user?.socialLinks?.portfolio || '', twitter: user?.socialLinks?.twitter || '',
  });
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(user?.avatar || '');

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) { setAvatar(file); setPreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('bio', form.bio);
    formData.append('location', form.location);
    const skills = form.skills.split(',').map((s) => s.trim()).filter(Boolean);
    skills.forEach((s) => formData.append('skills', s));
    formData.append('socialLinks', JSON.stringify({ github: form.github, linkedin: form.linkedin, portfolio: form.portfolio, twitter: form.twitter }));
    if (avatar) formData.append('avatar', avatar);

    updateProfile.mutate(formData, {
      onSuccess: (res) => {
        dispatch(updateUser(res.data.data.user));
        toast.success('Profile updated!');
      },
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100 mb-8">Settings</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Avatar */}
        <div className="flex items-center gap-5">
          <div className="relative">
            <img src={preview || `https://ui-avatars.com/api/?name=${user?.name}&background=6366f1&color=fff&size=96`} alt=""
              className="w-20 h-20 rounded-2xl object-cover" />
            <label className="absolute -bottom-1 -right-1 w-7 h-7 gradient-bg rounded-full flex items-center justify-center cursor-pointer shadow">
              <Camera className="w-3.5 h-3.5 text-white" />
              <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
            </label>
          </div>
          <div>
            <p className="font-medium text-surface-900 dark:text-surface-100">{user?.name}</p>
            <p className="text-sm text-surface-400">@{user?.username}</p>
          </div>
        </div>

        {/* Fields */}
        {[
          { label: 'Name', key: 'name', placeholder: 'Your full name' },
          { label: 'Bio', key: 'bio', placeholder: 'Tell us about yourself', textarea: true },
          { label: 'Location', key: 'location', placeholder: 'City, Country' },
          { label: 'Skills', key: 'skills', placeholder: 'React, Node.js, Python (comma separated)' },
        ].map(({ label, key, placeholder, textarea }) => (
          <div key={key}>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">{label}</label>
            {textarea ? (
              <textarea value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} rows={3}
                className="w-full p-3 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
            ) : (
              <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder}
                className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
            )}
          </div>
        ))}

        {/* Social Links */}
        <div>
          <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-3">Social Links</h3>
          <div className="space-y-3">
            {['github', 'linkedin', 'portfolio', 'twitter'].map((key) => (
              <input key={key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                placeholder={`${key.charAt(0).toUpperCase() + key.slice(1)} URL`}
                className="w-full px-4 py-2.5 bg-surface-50 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
            ))}
          </div>
        </div>

        <button type="submit" disabled={updateProfile.isPending}
          className="flex items-center gap-2 px-6 py-2.5 gradient-bg text-white font-medium rounded-xl hover:opacity-90 disabled:opacity-60">
          <Save className="w-4 h-4" /> {updateProfile.isPending ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default SettingsPage;
