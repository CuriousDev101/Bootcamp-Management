import { useState, type JSX } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import BootcampsPage from './BootcampsPage';
import BootcampDetailPage from './BootcampDetailPage';
import StudentsPage from './StudentsPage';
import AttendanceDashboardPage from './AttendanceDashboardPage';
import NotificationsPage from '../NotificationsPage';
import ProfilePage from '../ProfilePage';
import SettingsPage from '../SettingsPage';

const PAGE_META: Record<string, { title: string; sub: string }> = {
  bootcamps: { title: 'Bootcamps', sub: 'Manage your division bootcamps' },
  students: { title: 'Students', sub: 'Manage student accounts in your division' },
  attendance: { title: 'Attendance Analytics', sub: 'Track and analyze attendance across bootcamps' },
  notifications: { title: 'Notifications', sub: 'Stay updated with system alerts' },
  profile: { title: 'My Profile', sub: 'View and manage your profile information' },
  settings: { title: 'Settings', sub: 'Configure your account preferences' },
};

export default function DivisionAdminDashboard() {
  const [activePage, setActivePage] = useState('bootcamps');
  // Drill into a specific bootcamp — stored as bootcamp._id or null
  const [activeBootcampId, setActiveBootcampId] = useState<string | null>(null);

  const meta = PAGE_META[activePage] ?? PAGE_META.bootcamps;

  const handleNavigate = (page: string) => {
    setActivePage(page);
    setActiveBootcampId(null); // Reset bootcamp drill-down when switching pages
  };

  const renderPage = () => {
    // Bootcamp detail drill-down — replaces the page content
    if (activePage === 'bootcamps' && activeBootcampId) {
      return (
        <BootcampDetailPage
          bootcampId={activeBootcampId}
          onBack={() => setActiveBootcampId(null)}
        />
      );
    }

    switch (activePage) {
      case 'bootcamps': return <BootcampsPage onOpenBootcamp={setActiveBootcampId} />;
      case 'students': return <StudentsPage />;
      case 'attendance': return <AttendanceDashboardPage />;
      case 'notifications': return <NotificationsPage />;
      case 'profile': return <ProfilePage />;
      case 'settings': return <SettingsPage />;
      default: return <div className="p-10 text-text-muted text-sm">Page coming soon…</div>;
    }
  };

  // Title changes when drilled into a bootcamp
  const title = activeBootcampId ? 'Bootcamp Detail' : meta.title;
  const subtitle = activeBootcampId ? 'Sessions, groups and tasks' : meta.sub;

  return (
    <DashboardLayout
      activePage={activePage}
      onNavigate={handleNavigate}
      title={title}
      subtitle={subtitle}
      onNotificationClick={() => handleNavigate('notifications')}
    >
      {renderPage()}
    </DashboardLayout>
  );
}
