import { useApp } from '../../context/AppContext';

export default function SystemSettings() {
  const { systemSettings, updateSystemSetting } = useApp();
  const clockoutTime    = systemSettings?.autoClockoutTime     ?? '18:00';
  const lockout         = String(systemSettings?.pinLockoutThreshold ?? '5');
  const childInfoEnabled = systemSettings?.childInfoEnabled ?? true;

  return (
    <div>
      <div className="page-title">
        System Settings{' '}
        <span style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 400 }}>(Owner Only)</span>
      </div>

      <div className="card">
        <div className="card-title">Auto Clock-Out</div>
        <div className="form-row">
          <label className="form-label">Auto Clock-Out Time</label>
          <select
            style={{ maxWidth: 180 }}
            value={clockoutTime}
            onChange={e => updateSystemSetting('autoClockoutTime', e.target.value)}
          >
            <option value="17:00">5:00 PM</option>
            <option value="17:30">5:30 PM</option>
            <option value="18:00">6:00 PM</option>
            <option value="18:30">6:30 PM</option>
            <option value="19:00">7:00 PM</option>
          </select>
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontFamily: 'var(--font-head)' }}>
          If a staff member is still clocked in at this time, the system will clock them out automatically
          and flag the record with <span className="fc-flag">FC</span>.
        </div>
      </div>

      <div className="card">
        <div className="card-title">PIN Lockout</div>
        <div className="form-row">
          <label className="form-label">Failed Attempt Lockout Threshold</label>
          <select
            style={{ maxWidth: 200 }}
            value={lockout}
            onChange={e => updateSystemSetting('pinLockoutThreshold', e.target.value === 'unlimited' ? 'unlimited' : parseInt(e.target.value))}
          >
            <option value="3">3 attempts</option>
            <option value="5">5 attempts</option>
            <option value="unlimited">Unlimited</option>
          </select>
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontFamily: 'var(--font-head)' }}>
          After this many failed PIN attempts, the employee is locked out and must contact an admin.
        </div>
      </div>

      <div className="card">
        <div className="card-title">Child Health &amp; Family Information</div>
        <div className="toggle-row">
          <span className="toggle-label">Allow access to child health &amp; family records</span>
          <div
            className={`toggle-switch${childInfoEnabled ? ' on' : ''}`}
            onClick={() => updateSystemSetting('childInfoEnabled', !childInfoEnabled)}
          />
        </div>
        <div style={{ marginTop: 10, fontSize: '0.78rem', color: 'var(--muted)', fontFamily: 'var(--font-head)' }}>
          When disabled, allergies and family contact details are hidden for all roles except Owner.
        </div>
      </div>

      <div className="card" style={{ border: '2px solid var(--fc-red)' }}>
        <div className="card-title" style={{ color: 'var(--fc-red)' }}>Danger Zone</div>
        <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: 12, fontFamily: 'var(--font-head)' }}>
          These actions are permanent and cannot be undone.
        </p>
        <button
          className="btn btn-sm"
          style={{ background: '#ffe5e5', color: '#b71c1c', border: '2px solid #f5c0c0' }}
          onClick={() => { if (window.confirm('Reset all clock records? This cannot be undone.')) {} }}
        >
          Reset All Clock Records
        </button>
      </div>
    </div>
  );
}
