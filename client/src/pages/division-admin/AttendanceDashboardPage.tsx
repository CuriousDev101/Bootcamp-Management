import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Calendar, TrendingUp, Users, BarChart3 } from 'lucide-react';
import { selectActiveDivisionId } from '../../features/auth/authSlice';
import { useBootcamps } from '../../features/bootcamps/bootcampsApi';
import AttendanceHeatmap from '../../components/shared/AttendanceHeatmap';

export default function AttendanceDashboardPage() {
  const divisionId = useSelector(selectActiveDivisionId);
  const { data: bootcamps = [] } = useBootcamps(divisionId);
  const [selectedBootcampId, setSelectedBootcampId] = useState<string>('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  // Mock data - replace with actual API call
  const mockStats = {
    totalSessions: 45,
    totalStudents: 120,
    averageAttendance: 87,
    trend: '+5%'
  };

  // Mock heatmap data - replace with actual API call
  const mockHeatmapData = [
    { date: new Date(Date.now() - 86400000 * 10).toISOString(), status: 'present' as const },
    { date: new Date(Date.now() - 86400000 * 8).toISOString(), status: 'present' as const },
    { date: new Date(Date.now() - 86400000 * 5).toISOString(), status: 'late' as const },
    { date: new Date(Date.now() - 86400000 * 3).toISOString(), status: 'present' as const },
    { date: new Date(Date.now() - 86400000 * 1).toISOString(), status: 'absent' as const },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Page Header */}
      <div className="card bg-primary/5 border-primary/20">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <BarChart3 size={24} className="text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-black text-text-primary mb-1">Attendance Analytics</h2>
            <p className="text-sm text-text-secondary">
              Comprehensive attendance tracking and analytics for your division
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <h3 className="font-bold text-text-primary mb-3">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="form-group">
            <label>Bootcamp</label>
            <select
              className="form-input"
              value={selectedBootcampId}
              onChange={e => setSelectedBootcampId(e.target.value)}
            >
              <option value="">All Bootcamps</option>
              {bootcamps.map((bootcamp: any) => (
                <option key={bootcamp._id} value={bootcamp._id}>
                  {bootcamp.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>From Date</label>
            <input
              type="date"
              className="form-input"
              value={dateRange.from}
              onChange={e => setDateRange(prev => ({ ...prev, from: e.target.value }))}
            />
          </div>
          <div className="form-group">
            <label>To Date</label>
            <input
              type="date"
              className="form-input"
              value={dateRange.to}
              onChange={e => setDateRange(prev => ({ ...prev, to: e.target.value }))}
            />
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Calendar size={20} className="text-primary" />
            </div>
            <div>
              <div className="text-xs text-text-muted">Total Sessions</div>
              <div className="text-2xl font-black text-text-primary">{mockStats.totalSessions}</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
              <Users size={20} className="text-success" />
            </div>
            <div>
              <div className="text-xs text-text-muted">Total Students</div>
              <div className="text-2xl font-black text-text-primary">{mockStats.totalStudents}</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center">
              <BarChart3 size={20} className="text-info" />
            </div>
            <div>
              <div className="text-xs text-text-muted">Avg Attendance</div>
              <div className="text-2xl font-black text-text-primary">{mockStats.averageAttendance}%</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
              <TrendingUp size={20} className="text-warning" />
            </div>
            <div>
              <div className="text-xs text-text-muted">Trend</div>
              <div className="text-2xl font-black text-success">{mockStats.trend}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Heatmap */}
      <div className="card">
        <h3 className="font-bold text-text-primary mb-3">Attendance Activity</h3>
        <p className="text-sm text-text-secondary mb-4">
          Division-wide attendance pattern over the last 26 weeks
        </p>
        <AttendanceHeatmap data={mockHeatmapData} weeks={26} />
      </div>

      {/* Bootcamp Breakdown */}
      <div className="card">
        <h3 className="font-bold text-text-primary mb-4">Bootcamp Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-bold text-text-muted border-b border-border">
                <th className="py-2 pr-4">Bootcamp</th>
                <th className="py-2 pr-4">Sessions</th>
                <th className="py-2 pr-4">Students</th>
                <th className="py-2 pr-4">Avg Attendance</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {bootcamps.map((bootcamp: any) => (
                <tr key={bootcamp._id} className="border-b border-border/50 hover:bg-bg-hover transition-colors">
                  <td className="py-3 pr-4">
                    <div className="font-semibold text-sm text-text-primary">{bootcamp.name}</div>
                    <div className="text-xs text-text-muted">{bootcamp.description}</div>
                  </td>
                  <td className="py-3 pr-4 text-sm text-text-secondary">—</td>
                  <td className="py-3 pr-4 text-sm text-text-secondary">—</td>
                  <td className="py-3 pr-4 text-sm text-text-secondary">—</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-1 rounded-full capitalize ${
                      bootcamp.status === 'ongoing' ? 'bg-success/10 text-success' :
                      bootcamp.status === 'upcoming' ? 'bg-primary/10 text-primary' :
                      'bg-text-muted/10 text-text-muted'
                    }`}>
                      {bootcamp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="font-bold text-text-primary mb-4">Recent Attendance Activity</h3>
        <div className="flex flex-col gap-2">
          <div className="p-3 bg-bg-hover rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-text-primary">Session: React Fundamentals</div>
                <div className="text-xs text-text-muted">Web Development Bootcamp • 2 hours ago</div>
              </div>
              <div className="text-sm font-bold text-success">85% attendance</div>
            </div>
          </div>
          <div className="p-3 bg-bg-hover rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-text-primary">Session: Database Design</div>
                <div className="text-xs text-text-muted">Backend Bootcamp • 5 hours ago</div>
              </div>
              <div className="text-sm font-bold text-warning">72% attendance</div>
            </div>
          </div>
          <div className="p-3 bg-bg-hover rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-text-primary">Session: UI/UX Principles</div>
                <div className="text-xs text-text-muted">Design Bootcamp • 1 day ago</div>
              </div>
              <div className="text-sm font-bold text-success">92% attendance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="card bg-info/5 border-info/20">
        <h3 className="font-bold text-text-primary mb-3">Insights & Recommendations</h3>
        <ul className="text-sm text-text-secondary space-y-2 list-disc list-inside">
          <li>Overall attendance has improved by 5% compared to last month</li>
          <li>Morning sessions (9-11 AM) show 12% higher attendance than afternoon sessions</li>
          <li>3 students have attendance below 70% - consider reaching out</li>
          <li>Friday sessions have the lowest attendance rate - consider rescheduling</li>
        </ul>
      </div>
    </div>
  );
}
