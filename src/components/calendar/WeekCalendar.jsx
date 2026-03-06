import { useApp } from '../../context/AppContext';
import ActivityChip from './ActivityChip';
import { ACTIVITY_CATEGORIES } from '../../utils/colorBands';

const WEEK = [
  { day: 'Mon', date: '2026-03-02', label: 'Mar 2' },
  { day: 'Tue', date: '2026-03-03', label: 'Mar 3' },
  { day: 'Wed', date: '2026-03-04', label: 'Mar 4' },
  { day: 'Thu', date: '2026-03-05', label: 'Mar 5', today: true },
  { day: 'Fri', date: '2026-03-06', label: 'Mar 6' },
];

export default function WeekCalendar({ isAdmin = false }) {
  const { schedule, activities, addScheduleItem, removeScheduleItem } = useApp();

  return (
    <div>
      <div className="page-title">
        {isAdmin ? 'Calendar Management' : 'Weekly Calendar — Mar 2-6, 2026'}
      </div>

      {isAdmin ? (
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontFamily: 'var(--font-head)', marginBottom: 14 }}>
          Changes are visible immediately to all employees. Week of March 2–6, 2026.
        </div>
      ) : (
        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontFamily: 'var(--font-head)', marginBottom: 12, fontWeight: 700 }}>
          Week of March 2 — Activities are set by admin. Read-only view.
        </div>
      )}

      <div className="card" style={{ padding: 14 }}>
        <div className="week-calendar">
          {WEEK.map(({ day, date, label, today }) => (
            <div key={date} className={`day-col${today ? ' today' : ''}`}>
              <div className="day-header">
                {day}{today ? ' *' : ''}
                <br />
                <span style={{ fontSize: '0.68rem' }}>{label}</span>
              </div>
              <div className="day-body">
                {(schedule[date] || []).map((item, i) => (
                  <div key={i} style={{ position: 'relative' }}>
                    <ActivityChip name={item.name} category={item.category} />
                    {isAdmin && (
                      <button
                        onClick={() => removeScheduleItem(date, i)}
                        style={{
                          position: 'absolute', top: 1, right: 2,
                          background: 'none', border: 'none', cursor: 'pointer',
                          fontSize: '0.6rem', color: '#aaa', lineHeight: 1,
                        }}
                      >
                        x
                      </button>
                    )}
                  </div>
                ))}
                {isAdmin && (
                  <select
                    style={{ fontSize: '0.7rem', padding: '2px 4px', marginTop: 4, width: '100%', borderRadius: 4, border: '1px solid var(--border)', minHeight: 'auto' }}
                    value=""
                    onChange={e => {
                      const act = activities.find(a => a.id === parseInt(e.target.value));
                      if (act) addScheduleItem(date, { activityId: act.id, name: act.name, category: act.category });
                    }}
                  >
                    <option value="" disabled>+ Add…</option>
                    {activities.map(a => (
                      <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          ))}
        </div>

        {!isAdmin && (
          <>
            <hr className="divider" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {Object.entries(ACTIVITY_CATEGORIES).map(([cat, { className, emoji }]) => (
                <span key={cat} className={`activity-chip ${className}`}>{emoji} {cat}</span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
