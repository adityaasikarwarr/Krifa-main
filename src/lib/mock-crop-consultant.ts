import { CropCombination, Consultant, ConsultationRequest } from './types';

// Mock data for Crop Consultant
export const mockCropCombinations: CropCombination[] = [
  {
    id: "wheat-mustard",
    primaryCrop: "Wheat",
    secondaryCrops: ["Mustard", "Chickpea"],
    benefits: [
      "30% higher land utilization",
      "Additional income from mustard oil",
      "Natural pest control",
      "Soil fertility improvement"
    ],
    soilType: "Loamy",
    season: "Rabi",
    waterRequirement: "Medium",
    expectedYield: "Wheat: 4-5 t/ha, Mustard: 1-1.5 t/ha",
    difficulty: "easy"
  },
  {
    id: "maize-groundnut",
    primaryCrop: "Maize",
    secondaryCrops: ["Groundnut", "Cowpea"],
    benefits: [
      "Complementary root systems",
      "Nitrogen fixation by legumes",
      "Weed suppression",
      "Risk diversification"
    ],
    soilType: "Sandy Loam",
    season: "Kharif",
    waterRequirement: "High",
    expectedYield: "Maize: 6-8 t/ha, Groundnut: 2-3 t/ha",
    difficulty: "medium"
  },
  {
    id: "rice-fish",
    primaryCrop: "Rice",
    secondaryCrops: ["Fish"],
    benefits: [
      "Dual income streams",
      "Natural fertilization from fish waste",
      "Integrated pest management",
      "Higher economic returns"
    ],
    soilType: "Clay Loam",
    season: "Kharif",
    waterRequirement: "High",
    expectedYield: "Rice: 5-6 t/ha, Fish: 2-3 t/ha",
    difficulty: "hard"
  },
  {
    id: "cotton-blackgram",
    primaryCrop: "Cotton",
    secondaryCrops: ["Black Gram", "Green Gram"],
    benefits: [
      "Intercrop provides early income",
      "Nitrogen fixation",
      "Better weed control",
      "Insurance against cotton failure"
    ],
    soilType: "Black Cotton Soil",
    season: "Kharif",
    waterRequirement: "Medium",
    expectedYield: "Cotton: 3-4 t/ha, Black Gram: 0.8-1 t/ha",
    difficulty: "medium"
  },
  {
    id: "sugarcane-pineapple",
    primaryCrop: "Sugarcane",
    secondaryCrops: ["Pineapple", "Ginger"],
    benefits: [
      "Year-round income generation",
      "Efficient space utilization",
      "Disease resistance improvement",
      "Market diversification"
    ],
    soilType: "Well-drained Loam",
    season: "Annual",
    waterRequirement: "High",
    expectedYield: "Sugarcane: 80-100 t/ha, Pineapple: 40-50 t/ha",
    difficulty: "hard"
  },
  {
    id: "banana-papaya",
    primaryCrop: "Banana",
    secondaryCrops: ["Papaya", "Pineapple"],
    benefits: [
      "Multiple harvest cycles",
      "Shade-loving intercrops",
      "Nutrient cycling",
      "Continuous cash flow"
    ],
    soilType: "Fertile Alluvial",
    season: "Annual",
    waterRequirement: "High",
    expectedYield: "Banana: 40-50 t/ha, Papaya: 30-40 t/ha",
    difficulty: "medium"
  }
];

export const mockConsultants: Consultant[] = [
  {
    id: "consultant-1",
    name: "Dr. Rajesh Sharma",
    specialization: "Intercropping & Sustainable Farming",
    experience: "12 years",
    rating: 4.8,
    consultations: 245,
    price: 1500,
    availability: "Mon-Fri",
    languages: ["Hindi", "English"]
  },
  {
    id: "consultant-2",
    name: "Ms. Priya Patel",
    specialization: "Multiple Crop Systems",
    experience: "8 years",
    rating: 4.6,
    consultations: 189,
    price: 1200,
    availability: "Tue-Sat",
    languages: ["Hindi", "Gujarati", "English"]
  },
  {
    id: "consultant-3",
    name: "Mr. Suresh Kumar",
    specialization: "Agroforestry & Mixed Cropping",
    experience: "15 years",
    rating: 4.9,
    consultations: 312,
    price: 1800,
    availability: "Mon-Sat",
    languages: ["Hindi", "Tamil", "English"]
  },
  {
    id: "consultant-4",
    name: "Dr. Meera Singh",
    specialization: "Organic Intercropping",
    experience: "10 years",
    rating: 4.7,
    consultations: 198,
    price: 1600,
    availability: "Wed-Sun",
    languages: ["Hindi", "English", "Bengali"]
  },
  {
    id: "consultant-5",
    name: "Mr. Anil Verma",
    specialization: "Commercial Crop Combinations",
    experience: "14 years",
    rating: 4.5,
    consultations: 267,
    price: 1400,
    availability: "Mon-Sat",
    languages: ["Hindi", "English", "Punjabi"]
  }
];

export const mockConsultationHistory: ConsultationRequest[] = [
  {
    id: "CONS001",
    farmerName: "Rajesh Kumar",
    landSize: "5 acres",
    soilType: "Loamy",
    currentCrops: ["Wheat"],
    goals: ["Increase yield", "Diversify income"],
    consultantId: "consultant-1",
    status: "completed",
    date: "2024-09-10",
    price: 1500
  },
  {
    id: "CONS002",
    farmerName: "Rajesh Kumar",
    landSize: "3 acres",
    soilType: "Sandy Loam",
    currentCrops: ["Rice"],
    goals: ["Sustainable farming", "Water conservation"],
    consultantId: "consultant-2",
    status: "scheduled",
    date: "2024-09-18",
    price: 1200
  },
  {
    id: "CONS003",
    farmerName: "Rajesh Kumar",
    landSize: "8 acres",
    soilType: "Black Cotton",
    currentCrops: ["Cotton"],
    goals: ["Risk management", "Soil health"],
    consultantId: "consultant-3",
    status: "pending",
    date: "2024-09-20",
    price: 1800
  }
];

// Crop options for forms
export const cropOptions = [
  "Rice", "Wheat", "Cotton", "Sugarcane", "Maize", "Soybean", "Groundnut",
  "Banana", "Papaya", "Pineapple", "Tomato", "Potato", "Onion", "Garlic",
  "Chickpea", "Black Gram", "Green Gram", "Lentils", "Mustard", "Sunflower",
  "Other"
];

// Goal options for consultations
export const goalOptions = [
  "Increase yield",
  "Diversify income",
  "Sustainable farming",
  "Water conservation",
  "Soil health improvement",
  "Pest management",
  "Risk reduction",
  "Market diversification",
  "Organic farming",
  "Cost optimization"
];

// Soil type options
export const soilTypeOptions = [
  { value: "loamy", label: "Loamy" },
  { value: "sandy", label: "Sandy" },
  { value: "clay", label: "Clay" },
  { value: "black-cotton", label: "Black Cotton" },
  { value: "red", label: "Red Soil" },
  { value: "alluvial", label: "Alluvial" },
  { value: "laterite", label: "Laterite" },
  { value: "other", label: "Other" }
];

// Season options
export const seasonOptions = [
  { value: "kharif", label: "Kharif" },
  { value: "rabi", label: "Rabi" },
  { value: "zaid", label: "Zaid" },
  { value: "annual", label: "Annual" },
  { value: "perennial", label: "Perennial" }
];

// Difficulty levels
export const difficultyLevels = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Advanced" }
];

// Consultant statistics
export const consultantStats = {
  totalConsultants: 5,
  avgRating: 4.7,
  totalConsultations: 1211,
  avgPrice: 1500,
  satisfactionRate: 94,
  responseTime: "2 hours"
};