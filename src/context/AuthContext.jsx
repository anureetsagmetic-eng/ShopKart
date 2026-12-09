import { createContext, useEffect, useState } from 'react';

export const AuthContext = createContext(null);

const USERS_KEY = 'shopkart_users';
const SESSION_KEY = 'shopkart_current_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  const getUsers = () => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const signup = ({ name, email, password, role = 'customer' }) => {
    const trimmedEmail = email.trim().toLowerCase();
    const users = getUsers();
    if (users.some((u) => u.email === trimmedEmail)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const assignedRole =
      trimmedEmail === 'admin@shopkart.com' ? 'admin' : role;

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: trimmedEmail,
      password,
      role: assignedRole,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    };
    setUser(sessionUser);
    return { ok: true, user: sessionUser };
  };

  const login = ({ email, password }) => {
    const trimmedEmail = email.trim().toLowerCase();
    const users = getUsers();
    const matched = users.find(
      (u) => u.email === trimmedEmail && u.password === password
    );

    if (!matched) {
      return { ok: false, error: 'Invalid email or password.' };
    }

    const sessionUser = {
      id: matched.id,
      name: matched.name,
      email: matched.email,
      role: matched.role || 'customer',
    };
    setUser(sessionUser);
    return { ok: true, user: sessionUser };
  };

  const loginAsDemoAdmin = () => {
    const sessionUser = {
      id: 'demo-admin',
      name: 'Store Admin',
      email: 'admin@shopkart.com',
      role: 'admin',
    };
    setUser(sessionUser);
    return { ok: true, user: sessionUser };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, signup, login, loginAsDemoAdmin, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
