import { createContext, useContext, useState } from 'react';
import {
  MOCK_STAFF, MOCK_CHILDREN, MOCK_GROUPS, MOCK_ACTIVITIES,
  MOCK_SCHEDULE, MOCK_CLOCK_RECORDS, MOCK_MANAGER_PERMISSIONS, MOCK_SYSTEM_SETTINGS, DEMO_DATE,
} from '../utils/mockData';
import { LOCATIONS } from '../utils/locations';
import { getAgeGroup } from '../utils/colorBands';
import { timeNowStr } from '../utils/clockUtils';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [staff, setStaff] = useState(MOCK_STAFF);
  const [childrenList, setChildrenList] = useState(MOCK_CHILDREN);
  const [groups, setGroups] = useState(MOCK_GROUPS);
  const [activities, setActivities] = useState(MOCK_ACTIVITIES);
  const [schedule, setSchedule] = useState(MOCK_SCHEDULE);
  const [clockRecords, setClockRecords] = useState(MOCK_CLOCK_RECORDS);
  const [managerPermissions, setManagerPermissions] = useState(MOCK_MANAGER_PERMISSIONS);
  const [locations, setLocations] = useState(LOCATIONS);
  const [systemSettings, setSystemSettings] = useState(MOCK_SYSTEM_SETTINGS);

  function isUserClockedIn(userId) {
    return clockRecords.some(r => r.userId === userId && r.date === DEMO_DATE && !r.clockOut);
  }

  function clockIn(userId) {
    const newRecord = {
      id: Date.now(),
      userId,
      date: DEMO_DATE,
      clockIn: timeNowStr(),
      clockOut: null,
      fcFlag: false,
    };
    setClockRecords(prev => [newRecord, ...prev]);
  }

  function clockOut(userId) {
    setClockRecords(prev => prev.map(r =>
      r.userId === userId && r.date === DEMO_DATE && !r.clockOut
        ? { ...r, clockOut: timeNowStr() }
        : r
    ));
  }

  function addChild(child) {
    setChildrenList(prev => [
      ...prev,
      { ...child, id: Date.now(), ageGroup: getAgeGroup(child.age) },
    ]);
  }
  function editChild(id, updates) {
    setChildrenList(prev => prev.map(c =>
      c.id === id ? { ...c, ...updates, ageGroup: getAgeGroup(updates.age ?? c.age) } : c
    ));
  }
  function removeChild(id) {
    setChildrenList(prev => prev.filter(c => c.id !== id));
  }

  function addActivity(activity) {
    setActivities(prev => [...prev, { ...activity, id: Date.now() }]);
  }
  function editActivity(id, updates) {
    setActivities(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }
  function deleteActivity(id) {
    setActivities(prev => prev.filter(a => a.id !== id));
  }

  function assignGroup(counselorId, ageGroup, colorBand) {
    setGroups(prev => {
      const exists = prev.find(g => g.counselorId === counselorId);
      if (exists) return prev.map(g => g.counselorId === counselorId ? { ...g, ageGroup, colorBand } : g);
      return [...prev, { counselorId, ageGroup, colorBand }];
    });
  }

  function addScheduleItem(date, item) {
    setSchedule(prev => ({ ...prev, [date]: [...(prev[date] || []), item] }));
  }
  function removeScheduleItem(date, index) {
    setSchedule(prev => ({ ...prev, [date]: prev[date].filter((_, i) => i !== index) }));
  }

  function addStaff(member) {
    setStaff(prev => [...prev, { ...member, id: Date.now() }]);
  }
  function editStaff(id, updates) {
    setStaff(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }
  function removeStaff(id) {
    setStaff(prev => prev.filter(s => s.id !== id));
  }

  function updateManagerPermission(managerId, key, value) {
    setManagerPermissions(prev => ({
      ...prev,
      [managerId]: { ...prev[managerId], [key]: value },
    }));
  }

  function toggleLocationActive(locationId) {
    setLocations(prev => prev.map(l => l.id === locationId ? { ...l, active: !l.active } : l));
  }

  function updateSystemSetting(key, value) {
    setSystemSettings(prev => ({ ...prev, [key]: value }));
  }

  function getCounselorGroup(counselorId) {
    return groups.find(g => g.counselorId === counselorId);
  }
  function getCounselorChildren(counselorId) {
    return childrenList.filter(c => c.counselorId === counselorId);
  }

  return (
    <AppContext.Provider value={{
      staff, childrenList, groups, activities, schedule, clockRecords, managerPermissions,
      isUserClockedIn, clockIn, clockOut,
      addChild, editChild, removeChild,
      addActivity, editActivity, deleteActivity,
      assignGroup,
      addScheduleItem, removeScheduleItem,
      addStaff, editStaff, removeStaff,
      updateManagerPermission,
      getCounselorGroup, getCounselorChildren,
      locations, toggleLocationActive,
      systemSettings, updateSystemSetting,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
