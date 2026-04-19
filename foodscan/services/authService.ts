import { User } from '../types';

const USERS_KEY = 'foodscan_users';
const SESSION_KEY = 'foodscan_session';

export const authService = {
  getUsers(): User[] {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  getCurrentUser(): User | null {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  },

  signup(name: string, email: string): User {
    const users = this.getUsers();
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      throw new Error('An account with this email already exists.');
    }

    const newUser: User = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    
    return newUser;
  },

  login(email: string): User {
    const users = this.getUsers();
    const user = users.find(u => u.email === email);

    if (!user) {
      throw new Error('We could not find an account with that email.');
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  },

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
  }
};
