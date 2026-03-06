import { useApp } from '../../context/AppContext';
import { BAND_COLORS, AGE_GROUPS } from '../../utils/colorBands';
import { formatTimeShort, getInitials } from '../../utils/clockUtils';
import { DEMO_DATE } from '../../utils/mockData';

export default function Dashboard() {
  const { staff, childrenList, clockRecords, groups } = useApp();

  const todayRecords = clockRecords.filter(r => r.date === DEMO_DATE);
  const clockedInNow = todayRecords.filter(r => !r.clockOut);
  const fcThisWeek = clockRecords.filter(r => r.fcFlag && r.date >= '2026-03-02').length;
  const counselorsOnSite = clockedInNow.filter(r => {
    const s = staff.find(u => u.id === r.userId);
    return s?.role === 'employee';
  }).length;

  return (
    <div>
      <div className="page-title">Admin Dashboard</div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-val">{childrenList.length}</div>
          <div className="stat-label">Children Enrolled</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{counselorsOnSite}</div>
          <div className="stat-label">Counselors On-Site</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ color: 'var(--fc-red)' }}>{fcThisWeek}</div>
          <div className="stat-label">FC Flags This Week</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{clockedInNow.length}</div>
          <div className="stat-label">Clocked In Now</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Today's Clock Status — Thu Mar 5</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Staff</th><th>Role</th><th>Clock In</th><th>Status</th></tr>
            </thead>
            <tbody>
              {staff.filter(s => s.role !== 'owner').map(member => {
                const rec = todayRecords.find(r => r.userId === member.id);
                return (
                  <tr key={member.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className={`avatar av-${member.avatarColor}`} style={{ width: 28, height: 28, fontSize: '0.65rem' }}>
                          {getInitials(member.name)}
                        </div>
                        {member.name}
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${member.role}`}>
                        {member.role === 'manager' ? 'Manager' : member.role === 'supervisor' ? 'Supervisor' : 'Employee'}
                      </span>
                    </td>
                    <td>{rec ? formatTimeShort(rec.clockIn) : '—'}</td>
                    <td>
                      {rec && !rec.clockOut
                        ? <span className="badge status-in">In</span>
                        : <span className="badge status-out">Out</span>
                      }
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Group Snapshot</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Counselor</th><th>Age Group</th><th>Color Band</th><th>Children</th></tr>
            </thead>
            <tbody>
              {groups.map(g => {
                const counselor = staff.find(s => s.id === g.counselorId);
                const band = BAND_COLORS[g.colorBand];
                const ageG = AGE_GROUPS[g.ageGroup];
                const count = childrenList.filter(c => c.counselorId === g.counselorId).length;
                return (
                  <tr key={g.counselorId}>
                    <td>{counselor?.name}</td>
                    <td>
                      <span className="badge" style={{ background: ageG?.bg, color: ageG?.text }}>
                        {ageG?.label}
                      </span>
                    </td>
                    <td>
                      <span className="band-dot" style={{ background: band?.hex }} />
                      <span className="badge" style={{ background: band?.bg, color: band?.text }}>
                        {g.colorBand.charAt(0).toUpperCase() + g.colorBand.slice(1)}
                      </span>
                    </td>
                    <td>{count}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
