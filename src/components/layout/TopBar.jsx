import { useAuth } from '../../context/AuthContext';

const ROLE_LABELS = {
  owner:      'Owner',
  manager:    'Manager',
  supervisor: 'Supervisor',
  employee:   'Counselor',
  devops:     'System',
};

export default function TopBar() {
  const { currentUser, currentRole, logout } = useAuth();

  const roleLabel = ROLE_LABELS[currentRole] || '';
  const isDevops  = currentRole === 'devops';

  return (
    <div className="topbar">
      <div>
        <div className="logo">Seasons of Learning</div>
        <span style={{ fontFamily: 'var(--font-head)', fontSize: '0.7rem', color: 'var(--muted)' }}>
          {roleLabel}{currentUser?.title ? ` — ${currentUser.title}` : ''}
          {' '}&middot;{' '}
          {isDevops ? currentUser.loginCode : `#${currentUser?.employeeId}`}
          {isDevops && (
            <span style={{ marginLeft: 6, background: '#2d1a26', color: '#fff', fontSize: '0.6rem', padding: '1px 6px', borderRadius: 4, fontWeight: 700 }}>
              DEV
            </span>
          )}
        </span>
      </div>
      <button
        onClick={logout}
        style={{
          fontFamily: 'var(--font-head)',
          fontWeight: 700,
          fontSize: '0.78rem',
          background: 'var(--pink-light)',
          color: 'var(--pink)',
          border: '2px solid var(--pink)',
          borderRadius: 'var(--pill)',
          padding: '6px 16px',
          cursor: 'pointer',
          minHeight: 36,
        }}
      >
        Sign Out
      </button>
    </div>
  );
}
