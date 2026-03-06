import { useApp } from '../../context/AppContext';
import { getInitials } from '../../utils/clockUtils';

const PERMISSION_KEYS = [
  { key: 'addUsers',       label: 'Add Users' },
  { key: 'deleteUsers',    label: 'Delete Users' },
  { key: 'editActivities', label: 'Edit Activities' },
  { key: 'viewAllLogs',    label: 'View All Clock Logs' },
  { key: 'editCalendar',   label: 'Edit Calendar' },
];

export default function ManagerRestrictions() {
  const { staff, managerPermissions, updateManagerPermission } = useApp();
  const managers = staff.filter(s => s.role === 'manager');

  return (
    <div>
      <div className="page-title">
        Manager Restrictions{' '}
        <span style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 400 }}>(Owner Only)</span>
      </div>
      <div className="alert alert-pink">Changes take effect immediately on the manager's active session.</div>

      {managers.map(mgr => {
        const perms = managerPermissions[mgr.id] || {};
        return (
          <div key={mgr.id} className="card" style={{ marginBottom: 14 }}>
            <div className="card-title">
              <div className={`avatar av-${mgr.avatarColor}`} style={{ width: 34, height: 34, fontSize: '0.72rem' }}>
                {getInitials(mgr.name)}
              </div>
              {mgr.name}
              <span className="badge badge-manager" style={{ marginLeft: 4 }}>Manager</span>
            </div>
            {PERMISSION_KEYS.map(({ key, label }) => (
              <div key={key} className="toggle-row">
                <span className="toggle-label">{label}</span>
                <div
                  className={`toggle-switch${perms[key] ? ' on' : ''}`}
                  onClick={() => updateManagerPermission(mgr.id, key, !perms[key])}
                />
              </div>
            ))}
            <div style={{ marginTop: 14 }}>
              <button className="btn btn-pink btn-sm">Save Restrictions</button>
            </div>
          </div>
        );
      })}

      {managers.length === 0 && (
        <div className="card" style={{ background: 'var(--pink-soft)', border: '1px dashed var(--border)' }}>
          <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--muted)' }}>
            No managers to configure.
          </div>
        </div>
      )}
    </div>
  );
}
