import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ACTIVITY_CATEGORIES, AGE_GROUPS } from '../../utils/colorBands';
import ActivityChip from '../calendar/ActivityChip';

export default function ActivityManager() {
  const { activities, addActivity, deleteActivity } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', category: 'Art', duration: 45, ageGroups: ['6-7', '8-15'] });

  function toggleAgeGroup(ag) {
    setForm(f => ({
      ...f,
      ageGroups: f.ageGroups.includes(ag) ? f.ageGroups.filter(x => x !== ag) : [...f.ageGroups, ag],
    }));
  }

  function handleSave() {
    if (!form.name) return;
    addActivity(form);
    setForm({ name: '', category: 'Art', duration: 45, ageGroups: ['6-7', '8-15'] });
    setShowForm(false);
  }

  return (
    <div>
      <div className="page-title">Activity Management</div>

      <div className="fab-area">
        <button className="btn btn-pink" onClick={() => setShowForm(s => !s)}>+ Add Activity</button>
      </div>

      {showForm && (
        <div className="card" style={{ border: '2px solid var(--pink)' }}>
          <div className="card-title">New Activity</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="form-row">
              <label className="form-label">Activity Name</label>
              <input
                type="text"
                value={form.name}
                placeholder="e.g. Watercolor Painting"
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              />
            </div>
            <div className="form-row">
              <label className="form-label">Category</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {Object.keys(ACTIVITY_CATEGORIES).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-row">
              <label className="form-label">Duration (minutes)</label>
              <input
                type="number"
                value={form.duration}
                min="15" max="120"
                onChange={e => setForm(f => ({ ...f, duration: parseInt(e.target.value) }))}
              />
            </div>
            <div className="form-row">
              <label className="form-label">Suitable Age Groups</label>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', paddingTop: 8 }}>
                {Object.entries(AGE_GROUPS).map(([k, v]) => (
                  <label key={k} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.82rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.ageGroups.includes(k)} onChange={() => toggleAgeGroup(k)} />
                    {v.label}
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <button className="btn btn-pink btn-sm" onClick={handleSave}>Save Activity</button>
            <button className="btn btn-outline btn-sm" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Activity</th><th>Category</th><th>Age Groups</th><th>Duration</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {activities.map(act => (
                <tr key={act.id}>
                  <td><strong>{act.name}</strong></td>
                  <td><ActivityChip name={act.category} category={act.category} /></td>
                  <td>
                    {act.ageGroups.map(ag => {
                      const g = AGE_GROUPS[ag];
                      return g ? (
                        <span key={ag} className="badge" style={{ background: g.bg, color: g.text, marginRight: 4 }}>
                          {ag}
                        </span>
                      ) : null;
                    })}
                  </td>
                  <td>{act.duration} min</td>
                  <td>
                    <button className="btn btn-outline btn-sm">Edit</button>
                    {' '}
                    <button
                      className="btn btn-sm"
                      style={{ background: '#ffe5e5', color: '#b71c1c', border: 'none' }}
                      onClick={() => deleteActivity(act.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
