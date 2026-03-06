import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BAND_COLORS, AGE_GROUPS } from '../../utils/colorBands';
import { getInitials } from '../../utils/clockUtils';

export default function GroupColorAssign() {
  const { staff, groups, assignGroup, getCounselorChildren } = useApp();
  const counselors = staff.filter(s => s.role === 'employee');

  const [localGroups, setLocalGroups] = useState(() => {
    const map = {};
    groups.forEach(g => { map[g.counselorId] = { ageGroup: g.ageGroup, colorBand: g.colorBand }; });
    return map;
  });

  const usedColors = groups.map(g => g.colorBand);

  function handleSave(counselorId) {
    const lg = localGroups[counselorId];
    if (lg) assignGroup(counselorId, lg.ageGroup, lg.colorBand);
  }

  return (
    <div>
      <div className="page-title">Groups &amp; Colors</div>
      <div className="alert alert-pink">
        Each color band must be unique per counselor. No two groups may share the same color.
      </div>

      <div className="card">
        <div className="card-title">Assign Groups &amp; Color Bands</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Counselor</th><th>Age Group</th><th>Color Band</th><th>Children</th><th>Save</th></tr>
            </thead>
            <tbody>
              {counselors.map(c => {
                const lg = localGroups[c.id] || { ageGroup: '6-7', colorBand: 'blue' };
                const childCount = getCounselorChildren(c.id).length;
                return (
                  <tr key={c.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className={`avatar av-${c.avatarColor}`} style={{ width: 28, height: 28, fontSize: '0.62rem' }}>
                          {getInitials(c.name)}
                        </div>
                        {c.name}
                      </div>
                    </td>
                    <td>
                      <select
                        style={{ width: 130 }}
                        value={lg.ageGroup}
                        onChange={e => setLocalGroups(prev => ({ ...prev, [c.id]: { ...lg, ageGroup: e.target.value } }))}
                      >
                        {Object.entries(AGE_GROUPS).map(([k, v]) => (
                          <option key={k} value={k}>{v.label}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select
                        style={{ width: 130 }}
                        value={lg.colorBand}
                        onChange={e => setLocalGroups(prev => ({ ...prev, [c.id]: { ...lg, colorBand: e.target.value } }))}
                      >
                        {Object.entries(BAND_COLORS).map(([color, band]) => {
                          const taken = usedColors.includes(color) && color !== lg.colorBand;
                          return (
                            <option key={color} value={color} disabled={taken}>
                              {color.charAt(0).toUpperCase() + color.slice(1)}{taken ? ' (taken)' : ''}
                            </option>
                          );
                        })}
                      </select>
                    </td>
                    <td>{childCount}</td>
                    <td>
                      <button className="btn btn-pink btn-sm" onClick={() => handleSave(c.id)}>Save</button>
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
