// Custom auth client for our mock auth system
// Replace with better-auth client in production

interface User {
  id: string;
  name: string;
  email: string;
  farmSize?: string;
  location?: string;
  experience?: string;
  onboardingCompleted?: boolean;
}

interface SignInResult {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

interface SignUpResult {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

class AuthClient {
  private baseURL = import.meta.env.VITE_API_URL || "";
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem("auth-token");
  }

  async signIn(credentials: { email?: string; password?: string; phoneNumber?: string; otp?: string }): Promise<SignInResult> {
    try {
      let url = `${this.baseURL}/api/auth/sign-in`;
      let body = credentials;
      
      // If phoneNumber and otp are present, use phone sign-in endpoint
      if (credentials.phoneNumber && credentials.otp) {
        url = `${this.baseURL}/api/auth/sign-in/phone`;
        body = { phoneNumber: credentials.phoneNumber, otp: credentials.otp };
      }
      
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const result = await response.json();

      if (result.success && result.token) {
        this.token = result.token;
        localStorage.setItem("auth-token", result.token);
        // Dispatch auth change event
        window.dispatchEvent(new CustomEvent("auth-change"));
      }

      return result;
    } catch (error) {
      return { success: false, error: "Network error" };
    }
  }

  async signUp(data: { email?: string; password?: string; name?: string; phoneNumber?: string; otp?: string }): Promise<SignUpResult> {
    try {
      let url = `${this.baseURL}/api/auth/sign-up`;
      let body = data;
      
      // If phoneNumber and otp are present, use phone sign-up endpoint
      if (data.phoneNumber && data.otp) {
        url = `${this.baseURL}/api/auth/sign-up/phone`;
        body = { phoneNumber: data.phoneNumber, otp: data.otp, name: data.name };
      }
      
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const result = await response.json();

      if (result.success && result.token) {
        this.token = result.token;
        localStorage.setItem("auth-token", result.token);
        // Dispatch auth change event
        window.dispatchEvent(new CustomEvent("auth-change"));
      }

      return result;
    } catch (error) {
      return { success: false, error: "Network error" };
    }
  }

  // Request OTP for phone number
  async requestPhoneOtp(phoneNumber: string): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await fetch(`${this.baseURL}/api/auth/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber }),
      });
      const result = await response.json();
      return result;
    } catch (error) {
      return { success: false, error: "Network error" };
    }
  }

  async signOut(): Promise<void> {
    try {
      if (this.token) {
        await fetch(`${this.baseURL}/api/auth/sign-out`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${this.token}`,
          },
        });
      }
    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      this.token = null;
      localStorage.removeItem("auth-token");
      // Dispatch auth change event
      window.dispatchEvent(new CustomEvent("auth-change"));
    }
  }

  async getSession(): Promise<{ user: User } | null> {
    if (!this.token) {
      return null;
    }

    try {
      const response = await fetch(`${this.baseURL}/api/auth/session`, {
        headers: {
          "Authorization": `Bearer ${this.token}`,
        },
      });

      const result = await response.json();

      if (result.success) {
        return { user: result.user };
      } else {
        this.token = null;
        localStorage.removeItem("auth-token");
        return null;
      }
    } catch (error) {
      this.token = null;
      localStorage.removeItem("auth-token");
      return null;
    }
  }

  async updateUser(updates: Partial<User>): Promise<User | null> {
    if (!this.token) {
      return null;
    }

    try {
      const response = await fetch(`${this.baseURL}/api/auth/user`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${this.token}`,
        },
        body: JSON.stringify(updates),
      });

      const result = await response.json();

      if (result.success) {
        // Dispatch auth-change event to refresh session
        window.dispatchEvent(new CustomEvent("auth-change"));
        return result.user;
      }
      return null;
    } catch (error) {
      return null;
    }
  }
}

export const authClient = new AuthClient();

// Hook for React components
import { useState, useEffect } from "react";

export const useSession = () => {
  const [session, setSession] = useState<{ user: User } | null>(null);
  const [isPending, setIsPending] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      setIsPending(true);
      const sessionData = await authClient.getSession();
      setSession(sessionData);
      setIsPending(false);
    };

    checkSession();

    // Listen for storage changes (when token is set/removed)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "auth-token") {
        checkSession();
      }
    };

    // Also listen for custom auth events
    const handleAuthChange = () => {
      checkSession();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("auth-change", handleAuthChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("auth-change", handleAuthChange);
    };
  }, []);

  return {
    data: session,
    isPending,
  };
};

export const signIn = {
  email: (data: { email: string; password: string }) => authClient.signIn(data),
  phone: (data: { phoneNumber: string; otp: string }) => authClient.signIn(data),
};

export const signUp = {
  email: (data: { email: string; password: string; name: string }) => authClient.signUp(data),
  phone: (data: { phoneNumber: string; otp: string; name: string }) => authClient.signUp(data),
};

export const requestPhoneOtp = authClient.requestPhoneOtp.bind(authClient);

export const signOut = authClient.signOut.bind(authClient);
export const getSession = authClient.getSession.bind(authClient);