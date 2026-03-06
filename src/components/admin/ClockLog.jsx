import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatTimeShort, calcHours } from '../../utils/clockUtils';

export default function ClockLog() {
  const { clockRecords, staff } = useApp();
  const [search, setSearch] = useState('');

  const filtered = clockRecords.filter(r => {
    const member = staff.find(s => s.id === r.userId);
    return !search || member?.name.toLowerCase().includes(search.toLowerCase());
  });

  function handleExport() {
    const rows = [['Staff', 'Date', 'Clock In', 'Clock Out', 'Hours', 'FC Flag']];
    filtered.forEach(r => {
      const member = staff.find(s => s.id === r.userId);
      rows.push([
        member?.name || '',
        r.date,
        formatTimeShort(r.clockIn),
        r.clockOut ? formatTimeShort(r.clockOut) : '',
        r.clockOut ? calcHours(r.clockIn, r.clockOut) : '',
        r.fcFlag ? 'FC' : '',
      ]);
    });
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'clock-log.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="page-title">Clock Log</div>
      <div className="alert alert-pink">
        All clock records are locked and immutable. No edits are permitted by any role.
      </div>

      <div className="filter-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Search by staff name..."
          style={{ maxWidth: 220 }}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button className="btn btn-outline btn-sm" onClick={handleExport}>Export CSV</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Staff</th><th>Date</th><th>Clock In</th><th>Clock Out</th><th>Hours</th><th>FC Flag</th></tr>
            </thead>
            <tbody>
              {filtered.map(r => {
                const member = staff.find(s => s.id === r.userId);
                return (
                  <tr key={r.id}>
                    <td>{member?.name || '—'}</td>
                    <td>{r.date}</td>
                    <td>{formatTimeShort(r.clockIn)}</td>
                    <td>{r.clockOut ? formatTimeShort(r.clockOut) : '—'}</td>
                    <td>{r.clockOut ? calcHours(r.clockIn, r.clockOut) : '—'}</td>
                    <td>{r.fcFlag ? <span className="fc-flag">FC</span> : '—'}</td>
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
