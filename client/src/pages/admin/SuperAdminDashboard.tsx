import { useState, type JSX } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import UsersPage from './UsersPage';
import DivisionsPage from './DivisionsPage';
import AnalyticsPage from './AnalyticsPage';
import NotificationsPage from '../NotificationsPage';
import ProfilePage from '../ProfilePage';
import SettingsPage from '../SettingsPage';

const PAGE_META: Record<string, { title: string; sub: string }> = {
  analytics: { title: 'System Overview', sub: 'Platform analytics and performance metrics' },
  users: { title: 'User Management', sub: 'Manage platform users and roles' },
  divisions: { title: 'Division Management', sub: 'Manage bootcamp divisions' },
  'master-schedule': { title: 'Master Schedule', sub: 'Global view and attendance overrides' },
  feedback: { title: 'All Feedback', sub: 'Student feedback and ratings' },
  notifications: { title: 'Notifications', sub: 'Stay updated with system alerts' },
  audit: { title: 'Audit Logs', sub: 'System security and action tracking' },
  profile: { title: 'My Profile', sub: 'View and manage your profile information' },
  settings: { title: 'Settings', sub: 'Configure your account preferences' },
};

const PAGES: Record<string, JSX.Element> = {
  analytics: <AnalyticsPage />,
  users: <UsersPage />,
  divisions: <DivisionsPage />,
  notifications: <NotificationsPage />,
  profile: <ProfilePage />,
  settings: <SettingsPage />,
};

export default function SuperAdminDashboard() {
  const [activePage, setActivePage] = useState('analytics');
  const meta = PAGE_META[activePage] ?? PAGE_META.analytics;

  return (
    <DashboardLayout
      activePage={activePage}
      onNavigate={setActivePage}
      title={meta.title}
      subtitle={meta.sub}
      onNotificationClick={() => setActivePage('notifications')}
    >
      {PAGES[activePage] ?? <AnalyticsPage />}
    </DashboardLayout>
  );
}
