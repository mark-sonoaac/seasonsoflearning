import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { BAND_COLORS, AGE_GROUPS, getAgeGroup } from '../../utils/colorBands';
import ChildForm from './ChildForm';

export default function ChildrenRegistry() {
  const { childrenList, staff, removeChild, systemSettings } = useApp();
  const { currentRole } = useAuth();
  const [search, setSearch] = useState('');
  const [ageFilter, setAgeFilter] = useState('');
  const [colorFilter, setColorFilter] = useState('');
  const [editingChild, setEditingChild] = useState(null); // null | 'new' | child object
  const [viewingChild, setViewingChild] = useState(null);

  const childInfoEnabled = systemSettings?.childInfoEnabled ?? true;
  const canSeeHealthInfo = childInfoEnabled && (currentRole === 'owner' || currentRole === 'manager' || currentRole === 'devops');

  const filtered = childrenList.filter(c => {
    const fullName = `${c.firstName} ${c.lastName}`.toLowerCase();
    const ag = getAgeGroup(c.age);
    return (
      (!search || fullName.includes(search.toLowerCase())) &&
      (!ageFilter || ag === ageFilter) &&
      (!colorFilter || c.colorBand === colorFilter)
    );
  });

  if (editingChild !== null) {
    return (
      <ChildForm
        child={editingChild === 'new' ? null : editingChild}
        onDone={() => setEditingChild(null)}
      />
    );
  }

  if (viewingChild) {
    return <ChildDetail child={viewingChild} staff={staff} canSeeHealthInfo={canSeeHealthInfo} onBack={() => setViewingChild(null)} />;
  }

  return (
    <div>
      <div className="page-title">Children Registry</div>

      <div className="filter-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Search by name..."
          style={{ maxWidth: 220 }}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select style={{ maxWidth: 150 }} value={ageFilter} onChange={e => setAgeFilter(e.target.value)}>
          <option value="">All Age Groups</option>
          <option value="0-5">Ages 0-5</option>
          <option value="6-7">Ages 6-7</option>
          <option value="8-15">Ages 8-15</option>
        </select>
        <select style={{ maxWidth: 150 }} value={colorFilter} onChange={e => setColorFilter(e.target.value)}>
          <option value="">All Colors</option>
          {Object.keys(BAND_COLORS).map(c => (
            <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
          ))}
        </select>
        <button className="btn btn-pink btn-sm" onClick={() => setEditingChild('new')}>+ Add Child</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Age Group</th>
                <th>Color Band</th>
                <th>Counselor</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--muted)', padding: '24px' }}>No children found.</td></tr>
              )}
              {filtered.map(child => {
                const ag = AGE_GROUPS[getAgeGroup(child.age)];
                const band = BAND_COLORS[child.colorBand];
                const counselor = staff.find(s => s.id === child.counselorId);
                return (
                  <tr key={child.id}>
                    <td>
                      <button
                        onClick={() => setViewingChild(child)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--pink)', fontFamily: 'var(--font-body)', fontWeight: 700, padding: 0 }}
                      >
                        {child.firstName} {child.lastName}
                        {child.nickname ? ` (${child.nickname})` : ''}
                      </button>
                    </td>
                    <td>{child.age}</td>
                    <td>
                      <span className="badge" style={{ background: ag?.bg, color: ag?.text }}>{ag?.label}</span>
                    </td>
                    <td>
                      <span className="badge" style={{ background: band?.bg, color: band?.text }}>
                        {child.colorBand.charAt(0).toUpperCase() + child.colorBand.slice(1)}
                      </span>
                    </td>
                    <td>{counselor?.name || '—'}</td>
                    <td style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => setEditingChild(child)}>Edit</button>
                      <button
                        className="btn btn-sm"
                        style={{ background: '#ffe5e5', color: '#b71c1c', border: 'none' }}
                        onClick={() => removeChild(child.id)}
                      >
                        Remove
                      </button>
                    </td>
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

function ChildDetail({ child, staff, canSeeHealthInfo, onBack }) {
  const counselor = staff.find(s => s.id === child.counselorId);
  const ag = AGE_GROUPS[getAgeGroup(child.age)];
  const band = BAND_COLORS[child.colorBand];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button className="btn btn-outline btn-sm" onClick={onBack}>Back</button>
        <div className="page-title" style={{ margin: 0 }}>
          {child.firstName} {child.lastName}
          {child.nickname ? <span style={{ fontWeight: 400, fontSize: '0.9rem', marginLeft: 8 }}>({child.nickname})</span> : ''}
        </div>
        {band && (
          <span className="badge" style={{ background: band.bg, color: band.text }}>
            {child.colorBand.charAt(0).toUpperCase() + child.colorBand.slice(1)} Band
          </span>
        )}
        {ag && (
          <span className="badge" style={{ background: ag.bg, color: ag.text }}>{ag.label}</span>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="card">
          <div className="card-title">Child Information</div>
          <InfoRow label="Full Name" value={`${child.firstName} ${child.lastName}`} />
          {child.nickname && <InfoRow label="Nickname" value={child.nickname} />}
          <InfoRow label="Age" value={child.age} />
          {child.dateOfBirth && <InfoRow label="Date of Birth" value={child.dateOfBirth} />}
          <InfoRow label="Color Band" value={child.colorBand} />
          <InfoRow label="Counselor" value={counselor?.name || 'Unassigned'} />
          {child.address?.line1 && <InfoRow label="Address" value={`${child.address.line1}${child.address.line2 ? ', ' + child.address.line2 : ''}, ${child.address.city}, ${child.address.state} ${child.address.zip}`} />}
          {canSeeHealthInfo && child.allergies && (
            <InfoRow label="Allergies / Medical" value={child.allergies} highlight />
          )}
          {!canSeeHealthInfo && (
            <div style={{ marginTop: 8, padding: '8px 12px', background: '#fff3e0', color: '#bf360c', borderRadius: 8, fontSize: '0.78rem', fontFamily: 'var(--font-head)' }}>
              Health information access is restricted.
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-title">Parent / Guardian — Mother</div>
          {child.mother ? (
            <>
              <InfoRow label="Name" value={`${child.mother.firstName} ${child.mother.lastName}`} />
              {child.mother.employer && <InfoRow label="Employer" value={child.mother.employer} />}
              {child.mother.phone && <InfoRow label="Phone" value={child.mother.phone} />}
              {child.mother.address?.line1 && <InfoRow label="Address" value={`${child.mother.address.line1}, ${child.mother.address.city}, ${child.mother.address.state} ${child.mother.address.zip}`} />}
            </>
          ) : <span style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>No information on file.</span>}
        </div>

        <div className="card">
          <div className="card-title">Parent / Guardian — Father</div>
          {child.father ? (
            <>
              <InfoRow label="Name" value={`${child.father.firstName} ${child.father.lastName}`} />
              {child.father.employer && <InfoRow label="Employer" value={child.father.employer} />}
              {child.father.phone && <InfoRow label="Phone" value={child.father.phone} />}
              {child.father.address?.line1 && <InfoRow label="Address" value={`${child.father.address.line1}, ${child.father.address.city}, ${child.father.address.state} ${child.father.address.zip}`} />}
            </>
          ) : <span style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>No information on file.</span>}
        </div>

        <div className="card">
          <div className="card-title">Emergency Contacts</div>
          {(child.emergencyContacts || []).map((ec, i) => (
            ec.firstName ? (
              <div key={i} style={{ marginBottom: 10 }}>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.82rem' }}>Contact {i + 1}</div>
                <InfoRow label="Name" value={`${ec.firstName} ${ec.lastName}`} />
                {ec.relation && <InfoRow label="Relation" value={ec.relation} />}
                {ec.phone && <InfoRow label="Phone" value={ec.phone} />}
              </div>
            ) : null
          ))}
          {!(child.emergencyContacts || []).some(ec => ec.firstName) && (
            <span style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>No emergency contacts on file.</span>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value, highlight }) {
  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 6, alignItems: 'flex-start' }}>
      <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', minWidth: 90, paddingTop: 1 }}>{label}</span>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: highlight ? '#b71c1c' : 'var(--text)', background: highlight ? '#ffe5e5' : 'transparent', borderRadius: highlight ? 4 : 0, padding: highlight ? '0 6px' : 0 }}>{value}</span>
    </div>
  );
}
