import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { BAND_COLORS, AGE_GROUPS } from '../../utils/colorBands';
import { getInitials } from '../../utils/clockUtils';
import { ColorBadge, BandDot } from './ColorBadge';

export default function MyGroup() {
  const { currentUser } = useAuth();
  const { getCounselorGroup, getCounselorChildren } = useApp();

  const group = getCounselorGroup(currentUser?.id);
  const children = getCounselorChildren(currentUser?.id);
  const band = group ? BAND_COLORS[group.colorBand] : null;
  const ageGroup = group ? AGE_GROUPS[group.ageGroup] : null;

  return (
    <div>
      <div className="page-title">My Group</div>

      <div className="lost-banner">
        <span>
          If a child is found alone — ask their name or check their <strong>color wristband</strong>,
          then use <em>See Counselors</em> to locate the assigned counselor.
        </span>
      </div>

      {group ? (
        <>
          <div className="group-header">
            <div
              className="avatar"
              style={{ background: band?.hex || 'var(--pink)', width: 44, height: 44, fontSize: '1rem' }}
            >
              {getInitials(currentUser.name)}
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1rem' }}>
                {currentUser.name}'s Group
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
                {ageGroup && (
                  <span className="badge" style={{ background: ageGroup.bg, color: ageGroup.text }}>
                    {ageGroup.label}
                  </span>
                )}
                <ColorBadge color={group.colorBand} />
                <span className="badge badge-pink">{children.length} Children</span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">Children in My Group</div>
            {children.map(child => (
              <div key={child.id} className="child-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    className="avatar"
                    style={{ background: band?.hex || '#999', width: 32, height: 32, fontSize: '0.7rem' }}
                  >
                    {getInitials(`${child.firstName} ${child.lastName}`)}
                  </div>
                  <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.88rem' }}>
                    {child.nickname || `${child.firstName} ${child.lastName}`}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {ageGroup && (
                    <span className="badge" style={{ background: ageGroup.bg, color: ageGroup.text }}>
                      Age {child.age}
                    </span>
                  )}
                  <BandDot color={child.colorBand} />
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="card">
          <p style={{ color: 'var(--muted)', fontFamily: 'var(--font-head)' }}>
            No group assigned yet. Contact your admin.
          </p>
        </div>
      )}
    </div>
  );
}
