import { useDispatch } from 'react-redux';
import { addToast } from '../../../../features/ui/uiSlice';
import type { Attendance } from '../../../..//features/bootcamps/types';
import { useAttendance, useMarkAttendance } from '../../../../features/bootcamps/bootcampsApi';

const STATUS_OPTIONS: Attendance['status'][] = ['present', 'absent', 'late', 'excused'];

export default function AttendanceSubTab({ sessionId }: { sessionId: string }) {
  const dispatch = useDispatch();
  const { data: records = [], isLoading } = useAttendance(sessionId);
  const markAttendance = useMarkAttendance(sessionId);

  const handleMark = async (studentId: string, status: Attendance['status']) => {
    try {
      await markAttendance.mutateAsync({ student: studentId, status });
      dispatch(addToast({ message: 'Attendance updated.', type: 'success' }));
    } catch {
      dispatch(addToast({ message: 'Failed to update attendance.', type: 'error' }));
    }
  };

  if (isLoading) return <div className="py-12 text-center text-text-muted text-sm">Loading attendance…</div>;

  return (
    <div className="card">
      <div className="card-header mb-4">
        <h3 className="font-bold text-text-primary">Attendance ({records.length} students)</h3>
      </div>
      {records.length === 0 ? (
        <div className="py-12 text-center text-text-muted text-sm">No attendance records. Students may not be enrolled yet.</div>
      ) : (
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs font-bold text-text-muted border-b border-border">
              <th className="py-2 pr-4">Student</th>
              <th className="py-2 pr-4">Status</th>
              <th className="py-2">Marked At</th>
            </tr>
          </thead>
          <tbody>
            {records.map(r => (
              <tr key={r._id} className="border-b border-border/50 hover:bg-bg-hover transition-colors">
                <td className="py-3 pr-4">
                  <div className="font-semibold text-sm text-text-primary">{r.student.name}</div>
                  <div className="text-xs text-text-muted">{r.student.email}</div>
                </td>
                <td className="py-3 pr-4">
                  <select
                    className="text-xs font-semibold px-2 py-1 rounded-full border-none outline-none cursor-pointer"
                    style={{ background: 'var(--bg-input)' }}
                    value={r.status}
                    onChange={e => handleMark(r.student._id, e.target.value as Attendance['status'])}
                  >
                    {STATUS_OPTIONS.map(s => (
                      <option key={s} value={s} className="capitalize">{s}</option>
                    ))}
                  </select>
                </td>
                <td className="py-3 text-xs text-text-muted">
                  {new Date(r.markedAt).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
