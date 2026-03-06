import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BAND_COLORS, getAgeGroup } from '../../utils/colorBands';

const EMPTY_ADDRESS = { line1: '', line2: '', city: '', state: 'NJ', zip: '' };
const EMPTY_PARENT  = { firstName: '', lastName: '', employer: '', phone: '', address: { ...EMPTY_ADDRESS } };
const EMPTY_EC      = { firstName: '', lastName: '', relation: '', phone: '' };

function emptyChild() {
  return {
    firstName: '', lastName: '', nickname: '',
    dateOfBirth: '', age: '',
    colorBand: 'blue', counselorId: '',
    address: { ...EMPTY_ADDRESS },
    allergies: '',
    mother: { ...EMPTY_PARENT, address: { ...EMPTY_ADDRESS } },
    father: { ...EMPTY_PARENT, address: { ...EMPTY_ADDRESS } },
    emergencyContacts: [{ ...EMPTY_EC }, { ...EMPTY_EC }],
  };
}

export default function ChildForm({ child, onDone }) {
  const { addChild, editChild, staff } = useApp();
  const counselors = staff.filter(s => s.role === 'employee' || s.role === 'supervisor');
  const isNew = !child;

  const [form, setForm] = useState(isNew ? emptyChild() : {
    ...child,
    mother: child.mother || { ...EMPTY_PARENT, address: { ...EMPTY_ADDRESS } },
    father: child.father || { ...EMPTY_PARENT, address: { ...EMPTY_ADDRESS } },
    emergencyContacts: child.emergencyContacts || [{ ...EMPTY_EC }, { ...EMPTY_EC }],
    address: child.address || { ...EMPTY_ADDRESS },
    counselorId: child.counselorId ?? '',
  });
  const [error, setError] = useState('');

  function setTop(key, val) { setForm(f => ({ ...f, [key]: val })); }
  function setAddr(val)     { setForm(f => ({ ...f, address: { ...f.address, ...val } })); }
  function setParent(parent, key, val) {
    setForm(f => ({ ...f, [parent]: { ...f[parent], [key]: val } }));
  }
  function setParentAddr(parent, val) {
    setForm(f => ({ ...f, [parent]: { ...f[parent], address: { ...f[parent].address, ...val } } }));
  }
  function setEC(index, key, val) {
    setForm(f => {
      const ecs = [...f.emergencyContacts];
      ecs[index] = { ...ecs[index], [key]: val };
      return { ...f, emergencyContacts: ecs };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim()) {
      setError('First name and last name are required.');
      return;
    }
    if (!form.age || isNaN(parseInt(form.age))) {
      setError('A valid age is required.');
      return;
    }
    const data = {
      ...form,
      age: parseInt(form.age),
      counselorId: form.counselorId ? parseInt(form.counselorId) : null,
    };
    if (isNew) {
      addChild(data);
    } else {
      editChild(child.id, data);
    }
    onDone();
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button className="btn btn-outline btn-sm" onClick={onDone}>Back</button>
        <div className="page-title" style={{ margin: 0 }}>{isNew ? 'Add Child' : `Edit — ${child.firstName} ${child.lastName}`}</div>
      </div>

      {error && (
        <div style={{ background: '#ffe5e5', color: '#b71c1c', border: '1px solid #f5c0c0', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontFamily: 'var(--font-head)', fontSize: '0.82rem' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* ── Child Info ── */}
        <Section title="Child Information">
          <Row2>
            <Field label="First Name *" required>
              <input type="text" value={form.firstName} onChange={e => setTop('firstName', e.target.value)} placeholder="First name" />
            </Field>
            <Field label="Last Name *" required>
              <input type="text" value={form.lastName} onChange={e => setTop('lastName', e.target.value)} placeholder="Last name" />
            </Field>
          </Row2>
          <Row2>
            <Field label="Nickname / Preferred Name">
              <input type="text" value={form.nickname} onChange={e => setTop('nickname', e.target.value)} placeholder="Optional" />
            </Field>
            <Field label="Date of Birth">
              <input type="date" value={form.dateOfBirth} onChange={e => setTop('dateOfBirth', e.target.value)} />
            </Field>
          </Row2>
          <Row2>
            <Field label="Age *" required>
              <input type="number" value={form.age} min="0" max="15" onChange={e => setTop('age', e.target.value)} placeholder="0–15" />
            </Field>
            <Field label="Color Band">
              <select value={form.colorBand} onChange={e => setTop('colorBand', e.target.value)}>
                {Object.keys(BAND_COLORS).map(c => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </Field>
          </Row2>
          <Field label="Assigned Counselor">
            <select value={form.counselorId} onChange={e => setTop('counselorId', e.target.value)}>
              <option value="">Unassigned</option>
              {counselors.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <AddressBlock label="Child's Address" addr={form.address} onChange={setAddr} />
          <Field label="Allergies / Medical Notes">
            <textarea
              value={form.allergies}
              onChange={e => setTop('allergies', e.target.value)}
              placeholder="List any allergies, dietary restrictions, or medical needs..."
              rows={3}
              style={{ resize: 'vertical' }}
            />
          </Field>
        </Section>

        {/* ── Mother ── */}
        <Section title="Parent / Guardian — Mother">
          <Row2>
            <Field label="First Name"><input type="text" value={form.mother.firstName} onChange={e => setParent('mother', 'firstName', e.target.value)} /></Field>
            <Field label="Last Name"><input type="text" value={form.mother.lastName} onChange={e => setParent('mother', 'lastName', e.target.value)} /></Field>
          </Row2>
          <Row2>
            <Field label="Employer"><input type="text" value={form.mother.employer} onChange={e => setParent('mother', 'employer', e.target.value)} /></Field>
            <Field label="Phone"><input type="tel" value={form.mother.phone} onChange={e => setParent('mother', 'phone', e.target.value)} placeholder="(XXX) XXX-XXXX" /></Field>
          </Row2>
          <AddressBlock label="Mother's Address" addr={form.mother.address} onChange={v => setParentAddr('mother', v)} />
        </Section>

        {/* ── Father ── */}
        <Section title="Parent / Guardian — Father">
          <Row2>
            <Field label="First Name"><input type="text" value={form.father.firstName} onChange={e => setParent('father', 'firstName', e.target.value)} /></Field>
            <Field label="Last Name"><input type="text" value={form.father.lastName} onChange={e => setParent('father', 'lastName', e.target.value)} /></Field>
          </Row2>
          <Row2>
            <Field label="Employer"><input type="text" value={form.father.employer} onChange={e => setParent('father', 'employer', e.target.value)} /></Field>
            <Field label="Phone"><input type="tel" value={form.father.phone} onChange={e => setParent('father', 'phone', e.target.value)} placeholder="(XXX) XXX-XXXX" /></Field>
          </Row2>
          <AddressBlock label="Father's Address" addr={form.father.address} onChange={v => setParentAddr('father', v)} />
        </Section>

        {/* ── Emergency Contacts ── */}
        <Section title="Emergency Contacts">
          {[0, 1].map(i => (
            <div key={i} style={{ marginBottom: i === 0 ? 20 : 0 }}>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.78rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>Contact {i + 1}</div>
              <Row2>
                <Field label="First Name"><input type="text" value={form.emergencyContacts[i].firstName} onChange={e => setEC(i, 'firstName', e.target.value)} /></Field>
                <Field label="Last Name"><input type="text" value={form.emergencyContacts[i].lastName} onChange={e => setEC(i, 'lastName', e.target.value)} /></Field>
              </Row2>
              <Row2>
                <Field label="Relationship"><input type="text" value={form.emergencyContacts[i].relation} onChange={e => setEC(i, 'relation', e.target.value)} placeholder="e.g. Aunt, Grandparent" /></Field>
                <Field label="Phone"><input type="tel" value={form.emergencyContacts[i].phone} onChange={e => setEC(i, 'phone', e.target.value)} placeholder="(XXX) XXX-XXXX" /></Field>
              </Row2>
            </div>
          ))}
        </Section>

        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          <button type="submit" className="btn btn-pink">{isNew ? 'Add Child' : 'Save Changes'}</button>
          <button type="button" className="btn btn-outline" onClick={onDone}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="card" style={{ marginBottom: 16 }}>
      <div className="card-title" style={{ marginBottom: 16 }}>{title}</div>
      {children}
    </div>
  );
}

function Row2({ children }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="form-row" style={{ marginBottom: 0 }}>
      <label className="form-label">{label}</label>
      {children}
    </div>
  );
}

function AddressBlock({ label, addr, onChange }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>{label}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Field label="Street Address">
          <input type="text" value={addr.line1} onChange={e => onChange({ line1: e.target.value })} placeholder="Street address" />
        </Field>
        <Field label="Apt / Suite">
          <input type="text" value={addr.line2} onChange={e => onChange({ line2: e.target.value })} placeholder="Apt, Suite, etc." />
        </Field>
        <Field label="City">
          <input type="text" value={addr.city} onChange={e => onChange({ city: e.target.value })} placeholder="City" />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <Field label="State">
            <input type="text" value={addr.state} onChange={e => onChange({ state: e.target.value })} placeholder="NJ" maxLength={2} />
          </Field>
          <Field label="ZIP">
            <input type="text" value={addr.zip} onChange={e => onChange({ zip: e.target.value })} placeholder="07101" maxLength={10} />
          </Field>
        </div>
      </div>
    </div>
  );
}
