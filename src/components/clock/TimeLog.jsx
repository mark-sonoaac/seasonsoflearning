import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { formatTimeShort, calcHours } from '../../utils/clockUtils';

const WEEK_DAYS = [
  { label: 'Mon Mar 2', date: '2026-03-02' },
  { label: 'Tue Mar 3', date: '2026-03-03' },
  { label: 'Wed Mar 4', date: '2026-03-04' },
  { label: 'Thu Mar 5', date: '2026-03-05' },
  { label: 'Fri Mar 6', date: '2026-03-06' },
];

export default function TimeLog() {
  const { currentUser } = useAuth();
  const { clockRecords } = useApp();
  const myRecords = clockRecords.filter(r => r.userId === currentUser?.id);

  return (
    <div className="card">
      <div className="card-title">My Time Log — This Week</div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Clock In</th>
              <th>Clock Out</th>
              <th>Hours</th>
              <th>Flag</th>
            </tr>
          </thead>
          <tbody>
            {WEEK_DAYS.map(day => {
              const rec = myRecords.find(r => r.date === day.date);
              return (
                <tr key={day.date}>
                  <td>{day.label}</td>
                  <td>{rec ? formatTimeShort(rec.clockIn) : '—'}</td>
                  <td>{rec?.clockOut ? formatTimeShort(rec.clockOut) : '—'}</td>
                  <td>{rec?.clockOut ? calcHours(rec.clockIn, rec.clockOut) : '—'}</td>
                  <td>{rec?.fcFlag ? <span className="fc-flag">FC</span> : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 10, fontSize: '0.75rem', color: 'var(--muted)', fontFamily: 'var(--font-head)' }}>
        <span className="fc-flag">FC</span> = Forgot Clock — auto clock-out was applied at 6:00 PM. Records are locked and cannot be edited.
      </div>
    </div>
  );
}
