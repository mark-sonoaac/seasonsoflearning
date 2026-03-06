import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { BAND_COLORS, AGE_GROUPS } from '../../utils/colorBands';
import { getInitials } from '../../utils/clockUtils';
import { ColorBadge } from './ColorBadge';

export default function CounselorGrid() {
  const { currentUser } = useAuth();
  const { staff, groups, getCounselorChildren, isUserClockedIn } = useApp();

  const counselors = staff.filter(s => s.role === 'employee');

  return (
    <div>
      <div className="page-title">See Counselors</div>

      <div className="lost-banner">
        <span>To find a child's counselor — match their <strong>wristband color</strong> to the group color below.</span>
      </div>

      <div className="counselor-grid">
        {counselors.map(counselor => {
          const group = groups.find(g => g.counselorId === counselor.id);
          const band = group ? BAND_COLORS[group.colorBand] : null;
          const ageGroup = group ? AGE_GROUPS[group.ageGroup] : null;
          const childCount = getCounselorChildren(counselor.id).length;
          const clockedIn = isUserClockedIn(counselor.id);
          const isMe = counselor.id === currentUser?.id;

          return (
            <div key={counselor.id} className={`counselor-card${isMe ? ' me' : ''}`}>
              <div className="counselor-card-header">
                <div
                  className="avatar"
                  style={{ background: band?.hex || 'var(--pink)', width: 40, height: 40 }}
                >
                  {getInitials(counselor.name)}
                </div>
                <div>
                  <div className="counselor-name">
                    {counselor.name}
                    {isMe && (
                      <span className="badge badge-pink" style={{ fontSize: '0.62rem', marginLeft: 4 }}>
                        You
                      </span>
                    )}
                  </div>
                  <div className="counselor-id">ID: ···{counselor.employeeId.slice(-4)}</div>
                </div>
              </div>
              <div className="counselor-meta">
                {group && <ColorBadge color={group.colorBand} />}
                {ageGroup && (
                  <span className="badge" style={{ background: ageGroup.bg, color: ageGroup.text }}>
                    {ageGroup.label}
                  </span>
                )}
                {clockedIn ? (
                  <span className="badge badge-green">Clocked In</span>
                ) : (
                  <span className="badge" style={{ background: '#ffe5e5', color: '#b71c1c' }}>Not Clocked In</span>
                )}
              </div>
              <div className="counselor-stat">{childCount} children</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
