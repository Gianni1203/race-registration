import { createContext, useContext, useState } from 'react';
import { currentUser } from '../data/mock.js';

// 示意用的登入狀態。串接後端後改成呼叫 M01 的登入 API。
// role：guest（未登入）、runner（報名者）、organizer（主辦方）、admin（平台管理員）
// 同一個帳號可以在報名者與主辦方之間切換（M01）。
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [role, setRole] = useState('guest');
  const user = role === 'guest' ? null : role === 'admin' ? { name: '平台管理員', email: 'admin@example.com' } : currentUser;

  const value = {
    role,
    user,
    login: (asRole = 'runner') => setRole(asRole),
    logout: () => setRole('guest'),
    switchRole: () => setRole((r) => (r === 'organizer' ? 'runner' : 'organizer')),
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
