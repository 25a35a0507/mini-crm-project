import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();

  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    profileImage: user?.profileImage || '',
  });

  const [pwdForm, setPwdForm] = useState({
    currentPassword: '', newPassword: '', confirmPassword: '',
  });

  const [profileLoading, setProfileLoading] = useState(false);
  const [pwdLoading, setPwdLoading] = useState(false);

  const handleProfileChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const handlePwdChange = (e) =>
    setPwdForm({ ...pwdForm, [e.target.name]: e.target.value });

  const saveProfile = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    try {
      const { data } = await api.put('/auth/profile', profile);
      updateUser(data);
      showToast('Profile updated!');
    } catch (err) {
      showToast(err.response?.data?.message || 'Update failed', 'error');
    } finally {
      setProfileLoading(false);
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    if (pwdForm.newPassword !== pwdForm.confirmPassword) {
      showToast('Passwords do not match', 'error'); return;
    }
    if (pwdForm.newPassword.length < 6) {
      showToast('Password must be at least 6 characters', 'error'); return;
    }
    setPwdLoading(true);
    try {
      await api.put('/auth/profile', {
        currentPassword: pwdForm.currentPassword,
        newPassword: pwdForm.newPassword,
      });
      showToast('Password changed!');
      setPwdForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      showToast(err.response?.data?.message || 'Password change failed', 'error');
    } finally {
      setPwdLoading(false);
    }
  };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'A';

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile</h1>
          <p className="page-subtitle">Manage your account settings</p>
        </div>
      </div>

      <div className="profile-layout">
        {/* Left card */}
        <div className="profile-card">
          <div className="profile-avatar-lg">
            {user?.profileImage
              ? <img src={user.profileImage} alt="profile" />
              : initials}
          </div>
          <div className="profile-name">{user?.name}</div>
          <div className="profile-email">{user?.email}</div>
          <div style={{
            marginTop: 16, padding: '10px 14px',
            background: 'var(--indigo-dim)', borderRadius: 6,
            fontSize: 12, color: 'var(--indigo-light)',
          }}>
            🔑 Administrator
          </div>
        </div>

        {/* Right forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Edit Profile */}
          <div className="form-card">
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: 'var(--text-primary)' }}>
              Edit Profile
            </h3>
            <form onSubmit={saveProfile}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input name="name" value={profile.name} onChange={handleProfileChange} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input name="email" type="email" value={profile.email} onChange={handleProfileChange} required />
                </div>
                <div className="form-group full">
                  <label>Profile Image URL</label>
                  <input
                    name="profileImage"
                    value={profile.profileImage}
                    onChange={handleProfileChange}
                    placeholder="https://example.com/photo.jpg"
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={profileLoading}>
                  {profileLoading ? 'Saving…' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>

          {/* Change Password */}
          <div className="form-card">
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: 'var(--text-primary)' }}>
              Change Password
            </h3>
            <form onSubmit={changePassword}>
              <div className="form-grid">
                <div className="form-group full">
                  <label>Current Password</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={pwdForm.currentPassword}
                    onChange={handlePwdChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={pwdForm.newPassword}
                    onChange={handlePwdChange}
                    required
                    minLength={6}
                  />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={pwdForm.confirmPassword}
                    onChange={handlePwdChange}
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={pwdLoading}>
                  {pwdLoading ? 'Changing…' : 'Change Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
