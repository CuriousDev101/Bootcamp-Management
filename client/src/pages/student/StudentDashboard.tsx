import { useState, type JSX } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
// import SessionsPage  from './SessionsPage';
// import AttendancePage from './AttendancePage';
// ...

const PAGE_META: Record<string, { title: string; sub: string }> = {
  sessions: { title: 'My Sessions', sub: 'View and manage your bootcamp sessions' },
  attendance: { title: 'Attendance', sub: 'Track your attendance and participation' },
  tasks: { title: 'Tasks', sub: 'Complete assignments and tasks' },
  scanner: { title: 'QR Scanner', sub: 'Scan QR codes for session check-in' },
  feedback: { title: 'Feedback', sub: 'Provide feedback on sessions' },
  resources: { title: 'Learning Resources', sub: 'Access learning materials and resources' },
  notifications: { title: 'Notifications', sub: 'Stay updated with announcements' },
  profile: { title: 'My Profile', sub: 'Manage your personal information' },
  settings: { title: 'Settings', sub: 'Configure your preferences' },
};

const PAGES: Record<string, JSX.Element> = {
  // sessions:   <SessionsPage />,
  // attendance: <AttendancePage />,
};

export default function StudentDashboard() {
  const [activePage, setActivePage] = useState('sessions');
  const meta = PAGE_META[activePage] ?? PAGE_META.sessions;

  return (
    <DashboardLayout
      activePage={activePage}
      onNavigate={setActivePage}
      title={meta.title}
      subtitle={meta.sub}
      onNotificationClick={() => setActivePage('notifications')}
    >
      {PAGES[activePage] ?? <div style={{ padding: 40, color: 'var(--text-muted)' }}>Page coming soon…</div>}
    </DashboardLayout>
  );
}
