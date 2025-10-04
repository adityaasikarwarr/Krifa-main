import { betterAuth } from "better-auth";

export const auth = betterAuth({
  database: {
    provider: "sqlite",
    url: ":memory:", // Use in-memory database for development
  },
  emailAndPassword: {
    enabled: true,
  },
  phoneAndOtp: {
    enabled: true,
    otpLength: 6,
    otpExpirySeconds: 300, // 5 minutes
    requirePhoneVerification: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  user: {
    additionalFields: {
      farmSize: {
        type: "string",
        required: false,
      },
      location: {
        type: "string", 
        required: false,
      },
      experience: {
        type: "string",
        required: false,
      },
      onboardingCompleted: {
        type: "boolean",
        required: false,
        defaultValue: false,
      },
      // Additional farming-specific fields stored as JSON strings
      fullName: {
        type: "string",
        required: false,
      },
      phoneNumber: {
        type: "string",
        required: false,
      },
      dateOfBirth: {
        type: "string",
        required: false,
      },
      state: {
        type: "string",
        required: false,
      },
      district: {
        type: "string",
        required: false,
      },
      village: {
        type: "string",
        required: false,
      },
      farmSizeUnit: {
        type: "string",
        required: false,
      },
      landOwnership: {
        type: "string",
        required: false,
      },
      yearsOfExperience: {
        type: "string",
        required: false,
      },
      primaryCrops: {
        type: "string", // Stored as JSON string
        required: false,
      },
      farmingType: {
        type: "string",
        required: false,
      },
      irrigationMethod: {
        type: "string",
        required: false,
      },
      primaryGoals: {
        type: "string", // Stored as JSON string
        required: false,
      },
      budgetRange: {
        type: "string",
        required: false,
      },
      technologyComfort: {
        type: "string",
        required: false,
      },
      preferredLanguage: {
        type: "string",
        required: false,
      },
      notifications: {
        type: "string", // Stored as JSON string
        required: false,
      },
    },
    fieldTransformer: {
      primaryCrops: {
        serialize: (value: string[] | null) => value ? JSON.stringify(value) : null,
        deserialize: (value: string | null) => value ? JSON.parse(value) : null,
      },
      primaryGoals: {
        serialize: (value: string[] | null) => value ? JSON.stringify(value) : null,
        deserialize: (value: string | null) => value ? JSON.parse(value) : null,
      },
      notifications: {
        serialize: (value: object | null) => value ? JSON.stringify(value) : null,
        deserialize: (value: string | null) => value ? JSON.parse(value) : null,
      },
    },
  },
});