import { useState } from 'react';
import { Calendar, Clock, MapPin, Monitor, Users, QrCode, ClipboardList } from 'lucide-react';

// Placeholder - will need API endpoint for instructor's assigned sessions
export default function MySessionsPage() {
  const [sessions] = useState<any[]>([]);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-5">
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-black text-text-primary">My Sessions</h2>
            <p className="text-sm text-text-secondary">Sessions you are assigned to teach</p>
          </div>
        </div>

        {sessions.length === 0 ? (
          <div className="py-16 text-center text-text-muted">
            <Calendar size={48} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">No sessions assigned yet.</p>
            <p className="text-xs mt-1">Contact your division admin to get assigned to sessions.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {sessions.map((session: any) => (
              <div
                key={session._id}
                className="card hover:border-primary/40 transition-all cursor-pointer"
                onClick={() => setSelectedSession(session._id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-text-primary">{session.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                        session.status === 'completed' ? 'bg-text-muted/10 text-text-muted' :
                        session.status === 'ongoing' ? 'bg-success/10 text-success' :
                        'bg-primary/10 text-primary'
                      }`}>
                        {session.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-text-muted">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(session.startTime).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {new Date(session.startTime).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {session.location && (
                        <span className="flex items-center gap-1">
                          <MapPin size={12} />
                          {session.location}
                        </span>
                      )}
                      {session.onlineLink && (
                        <span className="flex items-center gap-1">
                          <Monitor size={12} />
                          Online
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="action-btn bg-primary/10 text-primary hover:bg-primary hover:text-white">
                      <QrCode size={14} />
                    </button>
                    <button className="action-btn bg-success/10 text-success hover:bg-success hover:text-white">
                      <ClipboardList size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
