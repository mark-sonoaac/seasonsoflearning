import { createContext, useContext, useState } from 'react';
import { MOCK_STAFF, DEV_USER } from '../utils/mockData';
import { parseLoginCode } from '../utils/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  function login(loginCode, passcode) {
    const code = loginCode.trim();
    const pass = passcode.trim();

    // Dev/ops hidden admin
    if (code === DEV_USER.loginCode) {
      if (pass !== DEV_USER.passcode) return { success: false, error: 'Incorrect passcode.' };
      setCurrentUser(DEV_USER);
      setIsAuthenticated(true);
      return { success: true };
    }

    const parsed = parseLoginCode(code);
    if (!parsed) return { success: false, error: 'Invalid login code format.' };

    const user = MOCK_STAFF.find(s => s.loginCode === code);
    if (!user) return { success: false, error: 'Login code not found.' };
    if (user.passcode !== pass) return { success: false, error: 'Incorrect passcode.' };
    if (!user.active) return { success: false, error: 'This account is inactive. Contact admin.' };

    setCurrentUser(user);
    setIsAuthenticated(true);
    return { success: true };
  }

  function logout() {
    setCurrentUser(null);
    setIsAuthenticated(false);
  }

  const currentRole = currentUser?.role || null;

  return (
    <AuthContext.Provider value={{ currentUser, currentRole, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
