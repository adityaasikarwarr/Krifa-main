import { GovernmentScheme } from './types';

// Mock data for Government Schemes
export const mockGovernmentSchemes: GovernmentScheme[] = [
  {
    id: "pm-kisan",
    name: "PM-KISAN",
    description: "Pradhan Mantri Kisan Samman Nidhi provides income support to farmers",
    category: "income-support",
    eligibility: [
      "Small and marginal farmers",
      "Farmers with landholding up to 2 hectares",
      "Must have Aadhaar linked bank account"
    ],
    benefits: [
      "₹6,000 per year in three equal installments",
      "Direct benefit transfer to bank account",
      "No upper age limit for farmers"
    ],
    applicationProcess: [
      "Register through CSC centers",
      "Update Aadhaar and bank details",
      "Verification by state government"
    ],
    documents: [
      "Aadhaar Card",
      "Bank Passbook",
      "Land Documents",
      "Mobile Number"
    ],
    status: "active",
    icon: null, // Will be set in component
    applyUrl: "https://pmkisan.gov.in/"
  },
  {
    id: "crop-insurance",
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    description: "Comprehensive crop insurance scheme covering various risks",
    category: "insurance",
    eligibility: [
      "All farmers growing notified crops",
      "Both loanee and non-loanee farmers",
      "Covers all food & oilseed crops"
    ],
    benefits: [
      "Coverage against natural calamities",
      "Pest attacks and diseases",
      "Localized calamities like hailstorm, landslide"
    ],
    applicationProcess: [
      "Register through bank/CSC",
      "Premium deduction from loan amount",
      "Automatic coverage for loanee farmers"
    ],
    documents: [
      "Aadhaar Card",
      "Bank Account Details",
      "Crop Details",
      "Land Records"
    ],
    status: "active",
    icon: null,
    applyUrl: "https://pmfby.gov.in/"
  },
  {
    id: "kisan-credit-card",
    name: "Kisan Credit Card (KCC)",
    description: "Credit facility for farmers to meet their agricultural needs",
    category: "credit",
    eligibility: [
      "Farmers with cultivable land",
      "Tenant farmers and sharecroppers",
      "Oral lessees and owner cultivators"
    ],
    benefits: [
      "Short-term credit for crop production",
      "Long-term credit for agricultural investments",
      "ATM-cum-Debit card facility",
      "Accident insurance coverage"
    ],
    applicationProcess: [
      "Apply at nearest bank branch",
      "Submit land documents and ID proof",
      "Credit limit assessment"
    ],
    documents: [
      "Aadhaar Card",
      "Land Documents",
      "Bank Account Details",
      "Passport Size Photos"
    ],
    status: "active",
    icon: null,
    applyUrl: "https://www.pmkisan.gov.in/KCCScheme.aspx"
  },
  {
    id: "soil-health-card",
    name: "Soil Health Card Scheme",
    description: "Provides soil health assessment and recommendations",
    category: "soil-health",
    eligibility: [
      "All farmers with cultivable land",
      "Both small and large farmers",
      "Farmers in all states and UTs"
    ],
    benefits: [
      "Free soil testing every 3 years",
      "Crop-wise recommendations",
      "Nutrient management advice",
      "Digital soil health cards"
    ],
    applicationProcess: [
      "Register at local agriculture office",
      "Soil sample collection",
      "Laboratory testing and analysis"
    ],
    documents: [
      "Aadhaar Card",
      "Land Documents",
      "Farm Location Details"
    ],
    status: "active",
    icon: null,
    applyUrl: "https://soilhealth.dac.gov.in/"
  },
  {
    id: "sub-mission-agri-mech",
    name: "Sub-Mission on Agricultural Mechanization (SMAM)",
    description: "Promotes farm mechanization for efficient farming",
    category: "mechanization",
    eligibility: [
      "Individual farmers",
      "Farmers' groups and cooperatives",
      "Agricultural machinery manufacturers"
    ],
    benefits: [
      "50% subsidy on farm equipment",
      "Custom hiring centers support",
      "Training and capacity building"
    ],
    applicationProcess: [
      "Apply through state agriculture department",
      "Technical evaluation of equipment",
      "Subsidy disbursement"
    ],
    documents: [
      "Aadhaar Card",
      "Land Documents",
      "Equipment Details",
      "Bank Account"
    ],
    status: "active",
    icon: null,
    applyUrl: "https://agrimachinery.nic.in/"
  },
  {
    id: "per-drop-more-crop",
    name: "Per Drop More Crop (PDMC)",
    description: "Micro irrigation scheme for efficient water use",
    category: "irrigation",
    eligibility: [
      "Small and marginal farmers",
      "Farmers with irrigation facilities",
      "All categories of farmers"
    ],
    benefits: [
      "75% subsidy for small farmers",
      "50% subsidy for other farmers",
      "Water saving up to 50%",
      "Increased crop productivity"
    ],
    applicationProcess: [
      "Apply through state irrigation department",
      "Technical feasibility assessment",
      "Installation by approved agencies"
    ],
    documents: [
      "Aadhaar Card",
      "Land Documents",
      "Water Source Details",
      "Bank Account"
    ],
    status: "active",
    icon: null,
    applyUrl: "https://pdmc.gov.in/"
  }
];

// Categories for filtering
export const schemeCategories = [
  { value: "all", label: "All Categories" },
  { value: "income-support", label: "Income Support" },
  { value: "insurance", label: "Insurance" },
  { value: "credit", label: "Credit" },
  { value: "soil-health", label: "Soil Health" },
  { value: "mechanization", label: "Mechanization" },
  { value: "irrigation", label: "Irrigation" }
];

// States for filtering
export const indianStates = [
  { value: "all", label: "All States" },
  { value: "andhra-pradesh", label: "Andhra Pradesh" },
  { value: "bihar", label: "Bihar" },
  { value: "gujarat", label: "Gujarat" },
  { value: "haryana", label: "Haryana" },
  { value: "karnataka", label: "Karnataka" },
  { value: "madhya-pradesh", label: "Madhya Pradesh" },
  { value: "maharashtra", label: "Maharashtra" },
  { value: "punjab", label: "Punjab" },
  { value: "rajasthan", label: "Rajasthan" },
  { value: "tamil-nadu", label: "Tamil Nadu" },
  { value: "uttar-pradesh", label: "Uttar Pradesh" },
  { value: "west-bengal", label: "West Bengal" }
];