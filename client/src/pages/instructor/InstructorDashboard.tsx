import { useState, type JSX } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import MySessionsPage from './MySessionsPage';
import AttendanceManagementPage from './AttendanceManagementPage';

const PAGE_META: Record<string, { title: string; sub: string }> = {
  sessions: { title: 'My Sessions', sub: 'Manage your assigned sessions' },
  attendance: { title: 'Attendance Management', sub: 'Track and manage student attendance' },
  bootcamps: { title: 'My Bootcamps', sub: 'View bootcamps you are assigned to' },
  students: { title: 'Students', sub: 'View and manage students in your sessions' },
  resources: { title: 'Resources', sub: 'Manage session resources and materials' },
  feedback: { title: 'Feedback', sub: 'View student feedback' },
  profile: { title: 'My Profile', sub: 'Manage your personal information' },
  settings: { title: 'Settings', sub: 'Configure your preferences' },
};

const PAGES: Record<string, JSX.Element> = {
  sessions: <MySessionsPage />,
  attendance: <AttendanceManagementPage />,
};

export default function InstructorDashboard() {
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
