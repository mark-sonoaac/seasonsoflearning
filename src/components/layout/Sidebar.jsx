import NavItem from './NavItem';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar({ activeView, onNavigate }) {
  const { currentRole } = useAuth();
  const isAdmin = currentRole === 'manager' || currentRole === 'owner' || currentRole === 'devops';
  const isSupervisor = currentRole === 'supervisor';
  const isOwner = currentRole === 'owner' || currentRole === 'devops';

  if (isAdmin) {
    return (
      <nav className="sidebar">
        <div className="nav-section-label">Overview</div>
        <NavItem label="Dashboard"          viewId="dashboard"    activeView={activeView} onClick={onNavigate} />
        <NavItem label="Clock Log"           viewId="clocklog"     activeView={activeView} onClick={onNavigate} />
        <div className="nav-section-label">Camp Management</div>
        <NavItem label="Children Registry"  viewId="children"     activeView={activeView} onClick={onNavigate} />
        <NavItem label="Groups & Colors"    viewId="groups"       activeView={activeView} onClick={onNavigate} />
        <NavItem label="Activities"          viewId="activities"   activeView={activeView} onClick={onNavigate} />
        <NavItem label="Calendar"            viewId="caladmin"     activeView={activeView} onClick={onNavigate} />
        <div className="nav-section-label">Staff</div>
        <NavItem label="User Management"    viewId="users"        activeView={activeView} onClick={onNavigate} />
        {isOwner && (
          <>
            <div className="nav-section-label">Owner Controls</div>
            <NavItem label="Manager Restrictions" viewId="restrictions" activeView={activeView} onClick={onNavigate} />
            <NavItem label="System Settings"      viewId="settings"     activeView={activeView} onClick={onNavigate} />
          </>
        )}
      </nav>
    );
  }

  if (isSupervisor) {
    return (
      <nav className="sidebar">
        <div className="nav-section-label">My Day</div>
        <NavItem label="Clock In / Out"    viewId="clock"      activeView={activeView} onClick={onNavigate} />
        <NavItem label="My Group"           viewId="mygroup"    activeView={activeView} onClick={onNavigate} />
        <NavItem label="See Counselors"     viewId="counselors" activeView={activeView} onClick={onNavigate} />
        <NavItem label="Weekly Calendar"    viewId="calendar"   activeView={activeView} onClick={onNavigate} />
        <div className="nav-section-label">Supervision</div>
        <NavItem label="Dashboard"          viewId="dashboard"  activeView={activeView} onClick={onNavigate} />
        <NavItem label="Children Registry"  viewId="children"   activeView={activeView} onClick={onNavigate} />
      </nav>
    );
  }

  return (
    <nav className="sidebar">
      <div className="nav-section-label">My Day</div>
      <NavItem label="Clock In / Out"  viewId="clock"      activeView={activeView} onClick={onNavigate} />
      <NavItem label="My Group"         viewId="mygroup"    activeView={activeView} onClick={onNavigate} />
      <NavItem label="See Counselors"   viewId="counselors" activeView={activeView} onClick={onNavigate} />
      <NavItem label="Weekly Calendar"  viewId="calendar"   activeView={activeView} onClick={onNavigate} />
    </nav>
  );
}
