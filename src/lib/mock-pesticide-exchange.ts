import { WasteType, PesticideType, ExchangeRequest } from './types';

// Mock data for Pesticide Exchange
export const mockWasteTypes: WasteType[] = [
  {
    id: "crop-residue",
    name: "Crop Residue",
    description: "Rice straw, wheat stalks, maize husks, etc.",
    pointsPerKg: 5,
    icon: null // Will be set in component
  },
  {
    id: "fruit-waste",
    name: "Fruit & Vegetable Waste",
    description: "Rotten fruits, vegetable peels, stems",
    pointsPerKg: 8,
    icon: null
  },
  {
    id: "animal-manure",
    name: "Animal Manure",
    description: "Cow dung, poultry waste, compost materials",
    pointsPerKg: 10,
    icon: null
  },
  {
    id: "biodegradable-packaging",
    name: "Biodegradable Packaging",
    description: "Paper waste, natural fiber bags, compostable plastics",
    pointsPerKg: 3,
    icon: null
  }
];

export const mockPesticideTypes: PesticideType[] = [
  {
    id: "organic-pesticide",
    name: "Organic Pesticide Mix",
    description: "Neem-based organic pesticide solution",
    pointsRequired: 50,
    category: "organic",
    stock: 25,
    icon: null
  },
  {
    id: "bio-fungicide",
    name: "Bio-Fungicide",
    description: "Trichoderma-based fungicide",
    pointsRequired: 75,
    category: "biological",
    stock: 15,
    icon: null
  },
  {
    id: "insect-repellent",
    name: "Natural Insect Repellent",
    description: "Essential oil-based insect repellent",
    pointsRequired: 40,
    category: "organic",
    stock: 30,
    icon: null
  },
  {
    id: "soil-conditioner",
    name: "Microbial Soil Conditioner",
    description: "Beneficial bacteria for soil health",
    pointsRequired: 60,
    category: "biological",
    stock: 20,
    icon: null
  }
];

export const mockExchangeHistory: ExchangeRequest[] = [
  {
    id: "EX001",
    farmerName: "Rajesh Kumar",
    wasteType: "Crop Residue",
    wasteQuantity: 50,
    pesticideType: "Organic Pesticide Mix",
    status: "completed",
    requestDate: "2024-09-10",
    pickupDate: "2024-09-12",
    pointsEarned: 250,
    pointsUsed: 50
  },
  {
    id: "EX002",
    farmerName: "Rajesh Kumar",
    wasteType: "Animal Manure",
    wasteQuantity: 20,
    pesticideType: "Bio-Fungicide",
    status: "approved",
    requestDate: "2024-09-14",
    pointsEarned: 200,
    pointsUsed: 75
  },
  {
    id: "EX003",
    farmerName: "Rajesh Kumar",
    wasteType: "Fruit & Vegetable Waste",
    wasteQuantity: 30,
    pesticideType: "Natural Insect Repellent",
    status: "pending",
    requestDate: "2024-09-15",
    pointsEarned: 240,
    pointsUsed: 40
  }
];

// Exchange statistics
export const exchangeStats = {
  totalPointsEarned: 1250,
  totalPointsUsed: 450,
  availablePoints: 800,
  exchangesCompleted: 15,
  wasteRecycled: 85, // percentage
  activeRequests: 3
};

// Pickup locations
export const pickupLocations = [
  { id: "loc1", name: "Village Center Collection Point", distance: "2 km", available: true },
  { id: "loc2", name: "Agricultural Cooperative", distance: "5 km", available: true },
  { id: "loc3", name: "Farmers Market", distance: "8 km", available: false }
];

// Pesticide categories
export const pesticideCategories = [
  { value: "all", label: "All Categories" },
  { value: "organic", label: "Organic" },
  { value: "biological", label: "Biological" },
  { value: "chemical", label: "Chemical" }
];