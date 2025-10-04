import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Shield,
  CreditCard,
  Sprout,
  TestTube,
  Tractor,
  Droplets,
  Search,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react";
import { toast } from "sonner";

interface GovernmentScheme {
  id: string;
  name: string;
  description: string;
  category: string;
  eligibility: string[];
  benefits: string[];
  applicationProcess: string[];
  documents: string[];
  status: 'active' | 'upcoming' | 'closed';
  icon: any;
  applyUrl?: string;
  deadline?: string;
}

const GovernmentSchemes = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedState, setSelectedState] = useState("all");

  const schemes: GovernmentScheme[] = [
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
      icon: Sprout,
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
      icon: Shield,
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
      icon: CreditCard,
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
      icon: TestTube,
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
      icon: Tractor,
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
      icon: Droplets,
      applyUrl: "https://pdmc.gov.in/"
    }
  ];

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "income-support", label: "Income Support" },
    { value: "insurance", label: "Insurance" },
    { value: "credit", label: "Credit" },
    { value: "soil-health", label: "Soil Health" },
    { value: "mechanization", label: "Mechanization" },
    { value: "irrigation", label: "Irrigation" }
  ];

  const states = [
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

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || scheme.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge variant="default" className="bg-green-500"><CheckCircle className="h-3 w-3 mr-1" />Active</Badge>;
      case "upcoming":
        return <Badge variant="secondary"><Info className="h-3 w-3 mr-1" />Upcoming</Badge>;
      case "closed":
        return <Badge variant="destructive"><AlertCircle className="h-3 w-3 mr-1" />Closed</Badge>;
      default:
        return null;
    }
  };

  const handleApply = (scheme: GovernmentScheme) => {
    if (scheme.applyUrl) {
      window.open(scheme.applyUrl, '_blank');
    } else {
      toast.info("Application process will be available soon. Please contact your local agriculture office.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Government Schemes</h1>
          <p className="text-muted-foreground">Explore and apply for various government schemes for farmers</p>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search schemes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                {states.map(state => (
                  <SelectItem key={state.value} value={state.value}>
                    {state.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map((scheme) => {
          const IconComponent = scheme.icon;
          return (
            <Card key={scheme.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{scheme.name}</CardTitle>
                      {getStatusBadge(scheme.status)}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{scheme.description}</p>

                <Tabs defaultValue="eligibility" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="eligibility" className="text-xs">Eligibility</TabsTrigger>
                    <TabsTrigger value="benefits" className="text-xs">Benefits</TabsTrigger>
                    <TabsTrigger value="documents" className="text-xs">Documents</TabsTrigger>
                  </TabsList>
                  <TabsContent value="eligibility" className="mt-3">
                    <ul className="text-sm space-y-1">
                      {scheme.eligibility.map((item, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                  <TabsContent value="benefits" className="mt-3">
                    <ul className="text-sm space-y-1">
                      {scheme.benefits.map((item, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                  <TabsContent value="documents" className="mt-3">
                    <ul className="text-sm space-y-1">
                      {scheme.documents.map((item, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-3 w-3 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                </Tabs>

                <div className="flex space-x-2">
                  <Button
                    onClick={() => handleApply(scheme)}
                    className="flex-1"
                    disabled={scheme.status !== 'active'}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Apply Now
                  </Button>
                  <Button variant="outline" size="sm">
                    <Info className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredSchemes.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No schemes found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria or filters.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default GovernmentSchemes;