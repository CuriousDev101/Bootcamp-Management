import { Users, Calendar, CheckCircle, Shield, TrendingUp, TrendingDown } from 'lucide-react';

// Mock data - replace with actual API calls
const mockStats = {
  totalStudents: 0,
  totalSessions: 0,
  avgAttendance: 0,
  activeStaff: 4,
  studentsTrend: 12,
  sessionsTrend: 0,
  attendanceTrend: 0,
  staffTrend: 0,
};

const mockDivisions = [
  // { name: 'Engineering', students: 45, sessions: 12, avgAttendance: 87, status: 'active' },
  // { name: 'Design', students: 32, sessions: 10, avgAttendance: 92, status: 'active' },
];

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Students */}
        <div className="card">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Users size={24} className="text-primary" />
            </div>
          </div>
          <div className="text-sm text-text-muted mb-1">Total Students</div>
          <div className="text-3xl font-black text-text-primary mb-2">{mockStats.totalStudents}</div>
          {mockStats.studentsTrend !== 0 && (
            <div className={`flex items-center gap-1 text-xs font-semibold ${
              mockStats.studentsTrend > 0 ? 'text-success' : 'text-danger'
            }`}>
              {mockStats.studentsTrend > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {mockStats.studentsTrend > 0 ? '+' : ''}{mockStats.studentsTrend}% from last month
            </div>
          )}
        </div>

        {/* Total Sessions */}
        <div className="card">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 rounded-lg bg-info/10 flex items-center justify-center">
              <Calendar size={24} className="text-info" />
            </div>
          </div>
          <div className="text-sm text-text-muted mb-1">Total Sessions</div>
          <div className="text-3xl font-black text-text-primary mb-2">{mockStats.totalSessions}</div>
          <div className="text-xs font-semibold text-info">Baseline maintained</div>
        </div>

        {/* Avg Attendance */}
        <div className="card">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
              <CheckCircle size={24} className="text-success" />
            </div>
          </div>
          <div className="text-sm text-text-muted mb-1">Avg Attendance</div>
          <div className="text-3xl font-black text-text-primary mb-2">{mockStats.avgAttendance}%</div>
          <div className="text-xs font-semibold text-info">Baseline maintained</div>
        </div>

        {/* Active Staff */}
        <div className="card">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
              <Shield size={24} className="text-warning" />
            </div>
          </div>
          <div className="text-sm text-text-muted mb-1">Active Staff</div>
          <div className="text-3xl font-black text-text-primary mb-2">{mockStats.activeStaff}</div>
          <div className="text-xs font-semibold text-info">Baseline maintained</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Attendance by Division Chart */}
        <div className="card lg:col-span-2">
          <h3 className="font-bold text-text-primary mb-4">Attendance by Division</h3>
          <div className="relative h-80 flex items-end justify-between gap-2 border-l border-b border-border pl-8 pb-8">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-text-muted">
              <span>100%</span>
              <span>90%</span>
              <span>80%</span>
              <span>70%</span>
              <span>60%</span>
              <span>50%</span>
              <span>40%</span>
              <span>30%</span>
              <span>20%</span>
              <span>10%</span>
              <span>0%</span>
            </div>

            {/* Empty state */}
            {mockDivisions.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-text-muted">
                  <Calendar size={48} className="mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No division data available</p>
                </div>
              </div>
            )}

            {/* Bars would go here when data is available */}
            {mockDivisions.map((division, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-primary rounded-t-lg transition-all hover:bg-primary-light"
                  style={{ height: `${division.avgAttendance}%` }}
                />
                <span className="text-xs text-text-muted">{division.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Student Distribution Chart */}
        <div className="card">
          <h3 className="font-bold text-text-primary mb-4">Student Distribution</h3>
          <div className="h-80 flex items-center justify-center">
            <div className="text-center">
              <div className="w-48 h-48 rounded-full border-8 border-bg-hover flex items-center justify-center mb-4">
                <div className="text-center">
                  <div className="text-5xl font-black text-text-primary">{mockStats.totalStudents}</div>
                  <div className="text-xs text-text-muted uppercase tracking-wide mt-1">Students</div>
                </div>
              </div>
              {mockDivisions.length === 0 && (
                <p className="text-xs text-text-muted">No divisions yet</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Division Performance Overview Table */}
      <div className="card">
        <h3 className="font-bold text-text-primary mb-4">Division Performance Overview</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-bold text-text-muted border-b border-border">
                <th className="py-3 pr-4">DIVISION</th>
                <th className="py-3 pr-4">STUDENTS</th>
                <th className="py-3 pr-4">SESSIONS</th>
                <th className="py-3 pr-4">AVG ATTENDANCE</th>
                <th className="py-3">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {mockDivisions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-text-muted text-sm">
                    No divisions created yet. Create your first division to get started.
                  </td>
                </tr>
              ) : (
                mockDivisions.map((division, index) => (
                  <tr key={index} className="border-b border-border/50 hover:bg-bg-hover transition-colors">
                    <td className="py-4 pr-4">
                      <div className="font-semibold text-text-primary">{division.name}</div>
                    </td>
                    <td className="py-4 pr-4 text-text-secondary">{division.students}</td>
                    <td className="py-4 pr-4 text-text-secondary">{division.sessions}</td>
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-bg-hover rounded-full overflow-hidden max-w-24">
                          <div
                            className={`h-full rounded-full ${
                              division.avgAttendance >= 80 ? 'bg-success' :
                              division.avgAttendance >= 60 ? 'bg-warning' :
                              'bg-danger'
                            }`}
                            style={{ width: `${division.avgAttendance}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-text-primary">{division.avgAttendance}%</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full capitalize ${
                        division.status === 'active' ? 'bg-success/10 text-success' :
                        'bg-text-muted/10 text-text-muted'
                      }`}>
                        {division.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card bg-primary/5 border-primary/20 hover:border-primary/40 transition-all cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Users size={20} className="text-primary" />
            </div>
            <div>
              <div className="font-bold text-text-primary">Create Division</div>
              <div className="text-xs text-text-muted">Set up a new bootcamp division</div>
            </div>
          </div>
        </div>

        <div className="card bg-success/5 border-success/20 hover:border-success/40 transition-all cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
              <Shield size={20} className="text-success" />
            </div>
            <div>
              <div className="font-bold text-text-primary">Manage Users</div>
              <div className="text-xs text-text-muted">Add or modify user accounts</div>
            </div>
          </div>
        </div>

        <div className="card bg-info/5 border-info/20 hover:border-info/40 transition-all cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center">
              <Calendar size={20} className="text-info" />
            </div>
            <div>
              <div className="font-bold text-text-primary">View Schedule</div>
              <div className="text-xs text-text-muted">Master schedule overview</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
