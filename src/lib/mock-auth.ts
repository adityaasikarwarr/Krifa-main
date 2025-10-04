// Simple mock auth system for development
// Replace with better-auth in production

interface User {
  id: string;
  name: string;
  email: string;
  farmSize?: string;
  location?: string;
  experience?: string;
  onboardingCompleted?: boolean;
}

interface Session {
  user: User;
  token: string;
}

// In-memory storage (replace with database in production)
const users: Map<string, User> = new Map();
const sessions: Map<string, Session> = new Map();

export const mockAuth = {
  signUp: async (email: string, password: string, name: string) => {
    if (users.has(email)) {
      throw new Error("User already exists");
    }

    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      onboardingCompleted: false,
    };

    users.set(email, user);
    
    const token = Math.random().toString(36).substr(2, 15);
    const session: Session = { user, token };
    sessions.set(token, session);

    return { user, token };
  },

  signIn: async (email: string, password: string) => {
    const user = users.get(email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const token = Math.random().toString(36).substr(2, 15);
    const session: Session = { user, token };
    sessions.set(token, session);

    return { user, token };
  },

  getSession: async (token: string) => {
    return sessions.get(token) || null;
  },

  signOut: async (token: string) => {
    sessions.delete(token);
    return true;
  },

  updateUser: async (token: string, updates: Partial<User>) => {
    const session = sessions.get(token);
    if (!session) {
      throw new Error("Invalid session");
    }

    const updatedUser = { ...session.user, ...updates };
    users.set(session.user.email, updatedUser);
    session.user = updatedUser;
    sessions.set(token, session);

    return updatedUser;
  },
};

// CommonJS export for server compatibility
if (typeof module !== "undefined" && module.exports) {
  module.exports = { mockAuth };
}