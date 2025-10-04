import React, { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  // Personal Information
  fullName?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  // Location & Farm Details
  state?: string;
  district?: string;
  village?: string;
  farmSize?: string;
  farmSizeUnit?: string;
  landOwnership?: string;
  // Farming Experience
  yearsOfExperience?: string;
  primaryCrops?: string[];
  farmingType?: string;
  irrigationMethod?: string;
  // Preferences & Goals
  primaryGoals?: string[];
  budgetRange?: string;
  technologyComfort?: string;
  preferredLanguage?: string;
  // Notifications
  notifications?: {
    weatherAlerts: boolean;
    pestAlerts: boolean;
    marketPrices: boolean;
    governmentSchemes: boolean;
    expertTips: boolean;
  };
  // Legacy fields for backward compatibility
  location?: string;
  experience?: string;
  onboardingCompleted?: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { data: session, isPending } = useSession();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(isPending);
    
    if (session?.user) {
      const sessionUser = session.user as any; // Type assertion for custom fields
      setUser({
        id: sessionUser.id,
        name: sessionUser.name,
        email: sessionUser.email,
        image: sessionUser.image,
        // Personal Information
        fullName: sessionUser.fullName,
        phoneNumber: sessionUser.phoneNumber,
        dateOfBirth: sessionUser.dateOfBirth,
        // Location & Farm Details
        state: sessionUser.state,
        district: sessionUser.district,
        village: sessionUser.village,
        farmSize: sessionUser.farmSize,
        farmSizeUnit: sessionUser.farmSizeUnit,
        landOwnership: sessionUser.landOwnership,
        // Farming Experience
        yearsOfExperience: sessionUser.yearsOfExperience,
        primaryCrops: sessionUser.primaryCrops,
        farmingType: sessionUser.farmingType,
        irrigationMethod: sessionUser.irrigationMethod,
        // Preferences & Goals
        primaryGoals: sessionUser.primaryGoals,
        budgetRange: sessionUser.budgetRange,
        technologyComfort: sessionUser.technologyComfort,
        preferredLanguage: sessionUser.preferredLanguage,
        // Notifications
        notifications: sessionUser.notifications,
        // Legacy fields for backward compatibility
        location: sessionUser.location || `${sessionUser.village}, ${sessionUser.district}, ${sessionUser.state}`,
        experience: sessionUser.experience || sessionUser.yearsOfExperience,
        onboardingCompleted: sessionUser.onboardingCompleted,
      });
    } else {
      setUser(null);
    }
  }, [session, isPending]);

  const isAuthenticated = !!user;
  const hasCompletedOnboarding = user?.onboardingCompleted === true;

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    hasCompletedOnboarding,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};