import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Settings, Bell, Lock, Eye, Moon, Sun, Monitor, Save } from 'lucide-react';
import { selectUser } from '../features/auth/authSlice';
import { addToast } from '../features/ui/uiSlice';

type ThemeMode = 'light' | 'dark' | 'system';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  const [theme, setTheme] = useState<ThemeMode>('system');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [sessionNotifications, setSessionNotifications] = useState(true);
  const [taskNotifications, setTaskNotifications] = useState(true);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const toast = (message: string, type: 'success' | 'error' = 'success') =>
    dispatch(addToast({ message, type }));

  const handleSavePreferences = () => {
    // TODO: Implement save preferences API
    toast('Preferences saved successfully');
  };

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast('Please fill in all password fields', 'error');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast('New passwords do not match', 'error');
      return;
    }

    if (newPassword.length < 8) {
      toast('Password must be at least 8 characters', 'error');
      return;
    }

    // TODO: Implement change password API
    toast('Password changed successfully');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="flex flex-col gap-5 max-w-4xl mx-auto">
      {/* Header */}
      <div className="card bg-primary/5 border-primary/20">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Settings size={24} className="text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-black text-text-primary mb-1">Settings</h2>
            <p className="text-sm text-text-secondary">
              Manage your account preferences and security settings
            </p>
          </div>
        </div>
      </div>

      {/* Appearance */}
      <div className="card">
        <h3 className="text-md font-black text-text-primary mb-4 flex items-center gap-2">
          <Eye size={18} />
          Appearance
        </h3>
        <div className="form-group">
          <label>Theme Mode</label>
          <div className="grid grid-cols-3 gap-3 mt-2">
            <button
              className={`p-4 rounded-lg border transition-all ${
                theme === 'light'
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-bg-hover hover:border-primary/40'
              }`}
              onClick={() => setTheme('light')}
            >
              <Sun size={24} className={`mx-auto mb-2 ${theme === 'light' ? 'text-primary' : 'text-text-muted'}`} />
              <div className={`text-sm font-semibold ${theme === 'light' ? 'text-primary' : 'text-text-secondary'}`}>
                Light
              </div>
            </button>
            <button
              className={`p-4 rounded-lg border transition-all ${
                theme === 'dark'
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-bg-hover hover:border-primary/40'
              }`}
              onClick={() => setTheme('dark')}
            >
              <Moon size={24} className={`mx-auto mb-2 ${theme === 'dark' ? 'text-primary' : 'text-text-muted'}`} />
              <div className={`text-sm font-semibold ${theme === 'dark' ? 'text-primary' : 'text-text-secondary'}`}>
                Dark
              </div>
            </button>
            <button
              className={`p-4 rounded-lg border transition-all ${
                theme === 'system'
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-bg-hover hover:border-primary/40'
              }`}
              onClick={() => setTheme('system')}
            >
              <Monitor size={24} className={`mx-auto mb-2 ${theme === 'system' ? 'text-primary' : 'text-text-muted'}`} />
              <div className={`text-sm font-semibold ${theme === 'system' ? 'text-primary' : 'text-text-secondary'}`}>
                System
              </div>
            </button>
          </div>
          <p className="text-xs text-text-muted mt-2">
            Choose how the interface looks. System will match your device settings.
          </p>
        </div>
      </div>

      {/* Notifications */}
      <div className="card">
        <h3 className="text-md font-black text-text-primary mb-4 flex items-center gap-2">
          <Bell size={18} />
          Notifications
        </h3>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-text-primary">Email Notifications</div>
              <div className="text-xs text-text-muted">Receive notifications via email</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
              />
              <div className="w-11 h-6 bg-bg-hover peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-text-primary">Push Notifications</div>
              <div className="text-xs text-text-muted">Receive browser push notifications</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={pushNotifications}
                onChange={(e) => setPushNotifications(e.target.checked)}
              />
              <div className="w-11 h-6 bg-bg-hover peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-text-primary">Session Reminders</div>
              <div className="text-xs text-text-muted">Get notified before sessions start</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={sessionNotifications}
                onChange={(e) => setSessionNotifications(e.target.checked)}
              />
              <div className="w-11 h-6 bg-bg-hover peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-text-primary">Task Deadlines</div>
              <div className="text-xs text-text-muted">Get notified about upcoming task deadlines</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={taskNotifications}
                onChange={(e) => setTaskNotifications(e.target.checked)}
              />
              <div className="w-11 h-6 bg-bg-hover peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-border">
          <button
            className="btn btn-primary flex items-center gap-2"
            onClick={handleSavePreferences}
          >
            <Save size={14} />
            Save Preferences
          </button>
        </div>
      </div>

      {/* Security */}
      <div className="card">
        <h3 className="text-md font-black text-text-primary mb-4 flex items-center gap-2">
          <Lock size={18} />
          Security
        </h3>
        <div className="flex flex-col gap-4">
          <div className="form-group">
            <label>Current Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <p className="text-xs text-text-muted mt-1">
              Password must be at least 8 characters long
            </p>
          </div>

          <div className="form-group">
            <label>Confirm New Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary flex items-center gap-2 w-fit"
            onClick={handleChangePassword}
          >
            <Lock size={14} />
            Change Password
          </button>
        </div>
      </div>

      {/* Account Info */}
      <div className="card bg-bg-hover">
        <h3 className="text-md font-black text-text-primary mb-3">Account Information</h3>
        <div className="text-sm text-text-secondary space-y-1">
          <p>Account ID: <span className="font-mono text-text-muted">{user?._id}</span></p>
          <p>Email: <span className="font-semibold text-text-primary">{user?.email}</span></p>
          <p>Status: <span className="font-semibold text-success capitalize">{user?.status}</span></p>
        </div>
      </div>
    </div>
  );
}
