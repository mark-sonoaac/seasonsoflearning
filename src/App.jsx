import { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import LoginPage from './components/login/LoginPage';
import TopBar from './components/layout/TopBar';
import Sidebar from './components/layout/Sidebar';
import ClockPanel from './components/clock/ClockPanel';
import MyGroup from './components/groups/MyGroup';
import CounselorGrid from './components/groups/CounselorGrid';
import WeekCalendar from './components/calendar/WeekCalendar';
import Dashboard from './components/admin/Dashboard';
import ClockLog from './components/admin/ClockLog';
import ChildrenRegistry from './components/admin/ChildrenRegistry';
import GroupColorAssign from './components/admin/GroupColorAssign';
import ActivityManager from './components/admin/ActivityManager';
import UserManager from './components/admin/UserManager';
import ManagerRestrictions from './components/admin/ManagerRestrictions';
import SystemSettings from './components/admin/SystemSettings';

export default function App() {
  const { currentRole, isAuthenticated } = useAuth();
  const isAdmin = currentRole === 'manager' || currentRole === 'owner' || currentRole === 'devops';
  const [currentView, setCurrentView] = useState('clock');

  useEffect(() => {
    setCurrentView(isAdmin ? 'dashboard' : 'clock');
  }, [isAdmin, currentRole]);

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  function renderView() {
    switch (currentView) {
      case 'clock':        return <ClockPanel />;
      case 'mygroup':      return <MyGroup />;
      case 'counselors':   return <CounselorGrid />;
      case 'calendar':     return <WeekCalendar />;
      case 'dashboard':    return <Dashboard />;
      case 'clocklog':     return <ClockLog />;
      case 'children':     return <ChildrenRegistry />;
      case 'groups':       return <GroupColorAssign />;
      case 'activities':   return <ActivityManager />;
      case 'caladmin':     return <WeekCalendar isAdmin />;
      case 'users':        return <UserManager />;
      case 'restrictions': return <ManagerRestrictions />;
      case 'settings':     return <SystemSettings />;
      default:             return null;
    }
  }

  return (
    <>
      <TopBar />
      <div className="app-body">
        <Sidebar activeView={currentView} onNavigate={setCurrentView} />
        <main className="main">
          {renderView()}
        </main>
      </div>
    </>
  );
}
