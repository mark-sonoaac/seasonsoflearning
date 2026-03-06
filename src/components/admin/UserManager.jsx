import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { getInitials } from '../../utils/clockUtils';

export default function UserManager() {
  const { currentRole } = useAuth();
  const { staff, addStaff, removeStaff } = useApp();
  const [activeTab, setActiveTab] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', employeeId: '', role: 'employee', avatarColor: 'blue', active: true });

  const ownerCount      = staff.filter(s => s.role === 'owner').length;
  const managerCount    = staff.filter(s => s.role === 'manager').length;
  const supervisorCount = staff.filter(s => s.role === 'supervisor').length;

  const filtered = activeTab === 'all'
    ? staff
    : staff.filter(s => s.role === (activeTab === 'counselor' ? 'employee' : activeTab))
        .filter(s => activeTab !== 'counselor' || s.role === 'employee');

  function handleAdd() {
    if (!form.name || form.employeeId.length !== 7) return;
    if (form.role === 'owner'      && ownerCount      >= 2)  { alert('Maximum of 2 Owners allowed. Limit reached.');      return; }
    if (form.role === 'manager'    && managerCount    >= 3)  { alert('Maximum of 3 Managers allowed. Limit reached.');    return; }
    if (form.role === 'supervisor' && supervisorCount >= 10) { alert('Maximum of 10 Supervisors allowed. Limit reached.'); return; }
    addStaff(form);
    setForm({ name: '', employeeId: '', role: 'employee', avatarColor: 'blue', active: true });
    setShowForm(false);
  }

  const ROLE_BADGE = {
    owner:      <span className="badge badge-owner">Owner</span>,
    manager:    <span className="badge badge-manager">Manager</span>,
    supervisor: <span className="badge badge-supervisor">Supervisor</span>,
    employee:   <span className="badge badge-employee">Employee</span>,
  };

  const TABS = [['all','All Staff'], ['counselor','Counselors'], ['supervisor','Supervisors'], ['manager','Managers'], ['owner','Owners']];

  return (
    <div>
      <div className="page-title">User Management</div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        <div className="tab-row" style={{ marginBottom: 0 }}>
          {TABS.map(([key, label]) => (
            <button
              key={key}
              className={`tab-btn${activeTab === key ? ' active' : ''}`}
              onClick={() => setActiveTab(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <button className="btn btn-pink btn-sm" onClick={() => setShowForm(s => !s)}>+ Add User</button>
      </div>

      <div className="alert alert-pink" style={{ fontSize: '0.78rem' }}>
        <strong>Owner limit:</strong> {ownerCount} of 2 used &nbsp;|&nbsp;
        <strong>Manager limit:</strong> {managerCount} of 3 used &nbsp;|&nbsp;
        <strong>Supervisor limit:</strong> {supervisorCount} of 10 used &nbsp;|&nbsp;
        <strong>Employees:</strong> {staff.filter(s => s.role === 'employee').length} (unlimited)
      </div>

      {showForm && (
        <div className="card" style={{ border: '2px solid var(--pink)' }}>
          <div className="card-title">New User</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="form-row">
              <label className="form-label">Full Name</label>
              <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="form-row">
              <label className="form-label">7-Digit Employee ID</label>
              <input
                type="text"
                value={form.employeeId}
                maxLength={7}
                onChange={e => setForm(f => ({ ...f, employeeId: e.target.value.replace(/\D/g, '').slice(0, 7) }))}
              />
            </div>
            <div className="form-row">
              <label className="form-label">Role</label>
              <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
                <option value="employee">Employee</option>
                <option value="supervisor">Supervisor</option>
                <option value="manager">Manager</option>
                {currentRole === 'owner' && <option value="owner">Owner</option>}
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <button className="btn btn-pink btn-sm" onClick={handleAdd}>Save User</button>
            <button className="btn btn-outline btn-sm" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Name</th><th>Employee ID</th><th>Role</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(member => (
                <tr key={member.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className={`avatar av-${member.avatarColor}`} style={{ width: 32, height: 32, fontSize: '0.7rem' }}>
                        {getInitials(member.name)}
                      </div>
                      <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700 }}>{member.name}</span>
                    </div>
                  </td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{member.employeeId}</td>
                  <td>{ROLE_BADGE[member.role]}</td>
                  <td>
                    <span className={`badge ${member.active ? 'status-in' : 'status-out'}`}>
                      {member.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    {member.role !== 'owner' && (
                      <button className="btn btn-outline btn-sm">Edit</button>
                    )}
                    {currentRole === 'owner' && member.role !== 'owner' && (
                      <>
                        {' '}
                        <button
                          className="btn btn-sm"
                          style={{ background: '#ffe5e5', color: '#b71c1c', border: 'none' }}
                          onClick={() => { if (window.confirm(`Delete ${member.name}?`)) removeStaff(member.id); }}
                        >
                          Delete
                        </button>
                      </>
                    )}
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
