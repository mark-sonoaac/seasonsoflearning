import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export function usePermissions() {
  const { currentRole, currentUser } = useAuth();
  const { managerPermissions } = useApp();

  function can(permission) {
    if (currentRole === 'owner') return true;

    if (currentRole === 'employee') {
      const allowed = ['clock', 'view_own_group', 'view_counselors', 'view_calendar'];
      return allowed.includes(permission);
    }

    if (currentRole === 'supervisor') {
      const allowed = ['clock', 'view_own_group', 'view_counselors', 'view_calendar', 'view_dashboard', 'manage_children'];
      return allowed.includes(permission);
    }

    // manager — check per-manager restrictions
    const perms = managerPermissions[currentUser?.id] || {};
    const managerMap = {
      add_users:        perms.addUsers !== false,
      delete_users:     perms.deleteUsers === true,
      edit_activities:  perms.editActivities !== false,
      view_all_logs:    perms.viewAllLogs !== false,
      edit_calendar:    perms.editCalendar !== false,
      view_dashboard:   true,
      manage_children:  true,
      assign_groups:    true,
    };
    return managerMap[permission] !== false;
  }

  return { can };
}
