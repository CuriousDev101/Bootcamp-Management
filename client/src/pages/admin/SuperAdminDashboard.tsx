import { useState, type JSX } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import UsersPage from './UsersPage';
import DivisionsPage from './DivisionsPage';
// import AnalyticsPage    from './AnalyticsPage';
// import AuditLogsPage    from './AuditLogsPage';
// import FeedbackPage     from './FeedbackPage';
// import MasterSchedulePage from './MasterSchedulePage';
// import NotificationsPage  from '../shared/NotificationsPage';
// import ProfilePage        from '../shared/ProfilePage';
// import SettingsPage       from '../shared/SettingsPage';

const PAGE_META: Record<string, { title: string; sub: string }> = {
  analytics: { title: 'Super Admin Dashboard', sub: 'System overview and management' },
  users: { title: 'User Management', sub: 'Manage platform users and roles' },
  divisions: { title: 'Division Management', sub: 'Manage bootcamp divisions' },
  'master-schedule': { title: 'Master Schedule', sub: 'Global view and attendance overrides' },
  feedback: { title: 'All Feedback', sub: 'Student feedback and ratings' },
  notifications: { title: 'Notifications', sub: 'Stay updated with system alerts' },
  audit: { title: 'Audit Logs', sub: 'System security and action tracking' },
  profile: { title: 'My Profile', sub: 'Manage your account preferences' },
  settings: { title: 'Settings', sub: 'Configure system preferences' },
};

const PAGES: Record<string, JSX.Element> = {
  users: <UsersPage />,
  divisions: <DivisionsPage />,
  // analytics:        <AnalyticsPage />,
  // 'master-schedule':<MasterSchedulePage />,
  // feedback:         <FeedbackPage />,
  // notifications:    <NotificationsPage />,
  // audit:            <AuditLogsPage />,
  // profile:          <ProfilePage />,
  // settings:         <SettingsPage />,
};

export default function SuperAdminDashboard() {
  const [activePage, setActivePage] = useState('users');
  const meta = PAGE_META[activePage] ?? PAGE_META.analytics;

  return (
    <DashboardLayout
      activePage={activePage}
      onNavigate={setActivePage}
      title={meta.title}
      subtitle={meta.sub}
      onNotificationClick={() => setActivePage('notifications')}
    >
      {PAGES[activePage] ?? <UsersPage />}
    </DashboardLayout>
  );
}
