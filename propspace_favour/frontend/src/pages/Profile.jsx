import { useState, useRef } from 'react';
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Alert, CircularProgress, Divider, Avatar
} from '@mui/material';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import api from '../api/axios';
import endpoints from '../api/endpoints';
import useProfile from '../hooks/useProfile';
import StatusMessage from '../components/StatusMessage';

function ProfileForm({ profile }) {
  const avatarInputRef = useRef(null);
  const [profileForm, setProfileForm] = useState({
    username: profile.username || '',
    phone: profile.phone || '',
    avatar: profile.avatar || '',
  });
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });
  const [profileLoading, setProfileLoading] = useState(false);

  async function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setAvatarUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await api.post(endpoints.upload.avatar, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const newAvatar = res.data.url;
      setProfileForm((prev) => ({ ...prev, avatar: newAvatar }));
      await api.put(endpoints.users.profile, { avatar: newAvatar });
      setProfileMsg({ type: 'success', text: 'Profile picture updated.' });
    } catch {
      setProfileMsg({ type: 'error', text: 'Failed to upload avatar.' });
    } finally {
      setAvatarUploading(false);
      e.target.value = '';
    }
  }

  const [passwordForm, setPasswordForm] = useState({ oldPassword: '', newPassword: '' });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' });
  const [passwordLoading, setPasswordLoading] = useState(false);

  function handleProfileChange(e) {
    setProfileForm({ ...profileForm, [e.target.name]: e.target.value });
  }

  async function handleProfileSubmit(e) {
    e.preventDefault();
    setProfileLoading(true);
    setProfileMsg({ type: '', text: '' });
    try {
      await api.put(endpoints.users.profile, profileForm);
      setProfileMsg({ type: 'success', text: 'Profile updated successfully.' });
    } catch (err) {
      setProfileMsg({ type: 'error', text: err.response?.data?.message || 'Update failed.' });
    } finally {
      setProfileLoading(false);
    }
  }

  function handlePasswordChange(e) {
    setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value });
    setPasswordErrors({ ...passwordErrors, [e.target.name]: '' });
  }

  function validatePassword() {
    const e = {};
    if (!passwordForm.oldPassword) e.oldPassword = 'Current password is required';
    if (!passwordForm.newPassword) e.newPassword = 'New password is required';
    else if (passwordForm.newPassword.length < 6) e.newPassword = 'Must be at least 6 characters';
    return e;
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    const errs = validatePassword();
    if (Object.keys(errs).length > 0) {
      setPasswordErrors(errs);
      return;
    }
    setPasswordLoading(true);
    setPasswordMsg({ type: '', text: '' });
    try {
      await api.put(endpoints.users.changePassword, passwordForm);
      setPasswordMsg({ type: 'success', text: 'Password changed successfully.' });
      setPasswordForm({ oldPassword: '', newPassword: '' });
    } catch (err) {
      setPasswordMsg({ type: 'error', text: err.response?.data?.message || 'Password change failed.' });
    } finally {
      setPasswordLoading(false);
    }
  }

  return (
    <Box className="page-container" sx={{ maxWidth: 560, mx: 'auto' }}>
      <Typography variant="h5" fontWeight={700} mb={3}>Account Settings</Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} mb={2}>Profile Info</Typography>

          {profileMsg.text && (
            <Alert severity={profileMsg.type} sx={{ mb: 2 }}>{profileMsg.text}</Alert>
          )}

          <Box component="form" onSubmit={handleProfileSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* WhatsApp-style avatar */}
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
              <Box
                sx={{ position: 'relative', width: 100, height: 100, cursor: 'pointer' }}
                onClick={() => !avatarUploading && avatarInputRef.current.click()}
              >
                <Avatar
                  src={profileForm.avatar || undefined}
                  sx={{ width: 100, height: 100, fontSize: 40 }}
                >
                  {!profileForm.avatar && (profile.username?.[0] || '?').toUpperCase()}
                </Avatar>
                <Box
                  sx={{
                    position: 'absolute', inset: 0,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0,0,0,0.45)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.2s',
                    '&:hover': { opacity: 1 },
                  }}
                >
                  {avatarUploading
                    ? <CircularProgress size={24} sx={{ color: '#fff' }} />
                    : <>
                        <CameraAltIcon sx={{ color: '#fff', fontSize: 26 }} />
                        <Typography variant="caption" sx={{ color: '#fff', fontSize: '0.6rem', mt: 0.3 }}>
                          Change
                        </Typography>
                      </>
                  }
                </Box>
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  hidden
                  onChange={handleAvatarChange}
                />
              </Box>
            </Box>

            <TextField
              label="Username"
              name="username"
              value={profileForm.username}
              onChange={handleProfileChange}
              fullWidth
            />
            <TextField
              label="Phone Number"
              name="phone"
              value={profileForm.phone}
              onChange={handleProfileChange}
              fullWidth
            />
            <Button type="submit" variant="contained" disabled={profileLoading}>
              {profileLoading ? <CircularProgress size={22} color="inherit" /> : 'Save Changes'}
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Card>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} mb={2}>Change Password</Typography>
          <Divider sx={{ mb: 2 }} />

          {passwordMsg.text && (
            <Alert severity={passwordMsg.type} sx={{ mb: 2 }}>{passwordMsg.text}</Alert>
          )}

          <Box component="form" onSubmit={handlePasswordSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Current Password"
              name="oldPassword"
              type="password"
              value={passwordForm.oldPassword}
              onChange={handlePasswordChange}
              error={!!passwordErrors.oldPassword}
              helperText={passwordErrors.oldPassword}
              fullWidth
            />
            <TextField
              label="New Password"
              name="newPassword"
              type="password"
              value={passwordForm.newPassword}
              onChange={handlePasswordChange}
              error={!!passwordErrors.newPassword}
              helperText={passwordErrors.newPassword}
              fullWidth
            />
            <Button type="submit" variant="outlined" color="error" disabled={passwordLoading}>
              {passwordLoading ? <CircularProgress size={22} color="inherit" /> : 'Change Password'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default function Profile() {
  const { profile, loading, error } = useProfile();

  if (loading || error || !profile) {
    return (
      <Box className="page-container">
        <StatusMessage loading={loading} error={error} empty={!loading && !error && !profile} emptyText="Profile not found." />
      </Box>
    );
  }

  return <ProfileForm profile={profile} />;
}
