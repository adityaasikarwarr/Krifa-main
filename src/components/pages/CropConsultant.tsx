import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Sprout,
  Users,
  Calendar,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  MessageSquare,
  Star,
  MapPin,
  Clock,
  IndianRupee,
  BookOpen
} from "lucide-react";
import { toast } from "sonner";

interface CropCombination {
  id: string;
  primaryCrop: string;
  secondaryCrops: string[];
  benefits: string[];
  soilType: string;
  season: string;
  waterRequirement: string;
  expectedYield: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface Consultant {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  rating: number;
  consultations: number;
  price: number;
  availability: string;
  languages: string[];
}

interface ConsultationRequest {
  id: string;
  farmerName: string;
  landSize: string;
  soilType: string;
  currentCrops: string[];
  goals: string[];
  consultantId: string;
  status: 'pending' | 'scheduled' | 'completed';
  date: string;
  price: number;
}

const CropConsultant = () => {
  const [selectedCombination, setSelectedCombination] = useState<string>("");
  const [selectedConsultant, setSelectedConsultant] = useState<string>("");
  const [showConsultationDialog, setShowConsultationDialog] = useState(false);
  const [consultationForm, setConsultationForm] = useState({
    landSize: "",
    soilType: "",
    currentCrops: [] as string[],
    goals: [] as string[],
    preferredDate: "",
    additionalNotes: ""
  });

  const cropCombinations: CropCombination[] = [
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
    }
  ];

  const consultants: Consultant[] = [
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
    }
  ];

  const consultationHistory: ConsultationRequest[] = [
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
    }
  ];

  const handleBookConsultation = (consultantId: string) => {
    setSelectedConsultant(consultantId);
    setShowConsultationDialog(true);
  };

  const handleConsultationSubmit = () => {
    if (!consultationForm.landSize || !consultationForm.soilType || consultationForm.currentCrops.length === 0) {
      toast.error("Please fill all required fields");
      return;
    }

    // Mock API call
    toast.success("Consultation request submitted successfully!");
    setShowConsultationDialog(false);
    setConsultationForm({
      landSize: "",
      soilType: "",
      currentCrops: [],
      goals: [],
      preferredDate: "",
      additionalNotes: ""
    });
  };

  const updateFormField = (field: string, value: any) => {
    setConsultationForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const toggleArrayField = (field: string, value: string) => {
    setConsultationForm(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as string[]).includes(value)
        ? (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
        : [...(prev[field as keyof typeof prev] as string[]), value]
    }));
  };

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return <Badge variant="default" className="bg-green-500">Easy</Badge>;
      case "medium":
        return <Badge variant="default" className="bg-yellow-500">Medium</Badge>;
      case "hard":
        return <Badge variant="default" className="bg-red-500">Advanced</Badge>;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="default" className="bg-green-500"><CheckCircle className="h-3 w-3 mr-1" />Completed</Badge>;
      case "scheduled":
        return <Badge variant="default" className="bg-blue-500"><Calendar className="h-3 w-3 mr-1" />Scheduled</Badge>;
      case "pending":
        return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Multiple Crop Consultant</h1>
          <p className="text-muted-foreground text-sm md:text-base">Expert guidance for intercropping and multiple crop management</p>
        </div>
      </div>

      <Tabs defaultValue="combinations" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="combinations">Crop Combinations</TabsTrigger>
          <TabsTrigger value="consultants">Consultants</TabsTrigger>
          <TabsTrigger value="book">Book Consultation</TabsTrigger>
          <TabsTrigger value="history">My Consultations</TabsTrigger>
        </TabsList>

        <TabsContent value="combinations" className="space-y-6">
          {/* Search and Filter */}
          <Card>
            <CardContent className="p-4 md:p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input placeholder="Search crop combinations..." />
                </div>
                <Select>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Season" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kharif">Kharif</SelectItem>
                    <SelectItem value="rabi">Rabi</SelectItem>
                    <SelectItem value="zaid">Zaid</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Crop Combinations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cropCombinations.map(combination => (
              <Card key={combination.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Sprout className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{combination.primaryCrop} + Intercrops</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {combination.secondaryCrops.join(", ")}
                        </p>
                      </div>
                    </div>
                    {getDifficultyBadge(combination.difficulty)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Season:</span> {combination.season}
                    </div>
                    <div>
                      <span className="font-medium">Soil:</span> {combination.soilType}
                    </div>
                    <div>
                      <span className="font-medium">Water:</span> {combination.waterRequirement}
                    </div>
                    <div>
                      <span className="font-medium">Yield:</span> {combination.expectedYield}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Benefits:</h4>
                    <ul className="text-sm space-y-1">
                      {combination.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                    <Button variant="outline" className="flex-1">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Learn More
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={() => setSelectedCombination(combination.id)}
                    >
                      <Users className="h-4 w-4 mr-2" />
                      Get Advice
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="consultants" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {consultants.map(consultant => (
              <Card key={consultant.id}>
                <CardContent className="p-6">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{consultant.name}</h3>
                      <p className="text-sm text-muted-foreground">{consultant.specialization}</p>
                      <p className="text-xs text-muted-foreground">{consultant.experience} experience</p>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{consultant.rating}</span>
                      <span className="text-xs text-muted-foreground">({consultant.consultations})</span>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm">
                        <span className="font-medium">₹{consultant.price}</span> per consultation
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Available: {consultant.availability}
                      </p>
                      <div className="flex flex-wrap gap-1 justify-center">
                        {consultant.languages.map(lang => (
                          <Badge key={lang} variant="secondary" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button
                      className="w-full"
                      onClick={() => handleBookConsultation(consultant.id)}
                    >
                      Book Consultation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="book" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Book a Consultation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="land-size">Land Size</Label>
                  <Input
                    id="land-size"
                    value={consultationForm.landSize}
                    onChange={(e) => updateFormField('landSize', e.target.value)}
                    placeholder="e.g., 5 acres"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="soil-type">Soil Type</Label>
                  <Select
                    value={consultationForm.soilType}
                    onValueChange={(value) => updateFormField('soilType', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select soil type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="loamy">Loamy</SelectItem>
                      <SelectItem value="sandy">Sandy</SelectItem>
                      <SelectItem value="clay">Clay</SelectItem>
                      <SelectItem value="black-cotton">Black Cotton</SelectItem>
                      <SelectItem value="red">Red Soil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Current Crops</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {["Rice", "Wheat", "Cotton", "Sugarcane", "Maize", "Soybean", "Groundnut", "Other"].map(crop => (
                    <div key={crop} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={crop}
                        checked={consultationForm.currentCrops.includes(crop)}
                        onChange={() => toggleArrayField('currentCrops', crop)}
                        className="rounded"
                      />
                      <Label htmlFor={crop} className="text-sm">{crop}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Goals & Objectives</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {[
                    "Increase yield",
                    "Diversify income",
                    "Sustainable farming",
                    "Water conservation",
                    "Soil health improvement",
                    "Pest management"
                  ].map(goal => (
                    <div key={goal} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={goal}
                        checked={consultationForm.goals.includes(goal)}
                        onChange={() => toggleArrayField('goals', goal)}
                        className="rounded"
                      />
                      <Label htmlFor={goal} className="text-sm">{goal}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="preferred-date">Preferred Date</Label>
                  <Input
                    id="preferred-date"
                    type="date"
                    value={consultationForm.preferredDate}
                    onChange={(e) => updateFormField('preferredDate', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consultant">Select Consultant</Label>
                  <Select
                    value={selectedConsultant}
                    onValueChange={setSelectedConsultant}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose consultant" />
                    </SelectTrigger>
                    <SelectContent>
                      {consultants.map(consultant => (
                        <SelectItem key={consultant.id} value={consultant.id}>
                          {consultant.name} - ₹{consultant.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={consultationForm.additionalNotes}
                  onChange={(e) => updateFormField('additionalNotes', e.target.value)}
                  placeholder="Any specific questions or requirements..."
                  rows={3}
                />
              </div>

              {selectedConsultant && (
                <div className="p-4 bg-primary/10 rounded-lg">
                  <h4 className="font-medium">Consultation Summary</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Consultant: {consultants.find(c => c.id === selectedConsultant)?.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Fee: ₹{consultants.find(c => c.id === selectedConsultant)?.price}
                  </p>
                </div>
              )}

              <Button
                onClick={handleConsultationSubmit}
                className="w-full"
                disabled={!selectedConsultant}
              >
                Book Consultation
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Consultation History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {consultationHistory.map(request => (
                  <div key={request.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {consultants.find(c => c.id === request.consultantId)?.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {request.landSize} • {request.currentCrops.join(", ")} • {request.date}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Goals: {request.goals.join(", ")}
                        </p>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      {getStatusBadge(request.status)}
                      <p className="text-sm text-muted-foreground mt-1">
                        ₹{request.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Consultation Dialog */}
      <Dialog open={showConsultationDialog} onOpenChange={setShowConsultationDialog}>
        <DialogContent className="max-w-md mx-auto">
          <DialogHeader>
            <DialogTitle>Confirm Consultation Booking</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {selectedConsultant && (
              <div className="p-4 bg-primary/10 rounded-lg">
                <h3 className="font-semibold">
                  {consultants.find(c => c.id === selectedConsultant)?.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {consultants.find(c => c.id === selectedConsultant)?.specialization}
                </p>
                <p className="text-sm font-medium mt-2">
                  Consultation Fee: ₹{consultants.find(c => c.id === selectedConsultant)?.price}
                </p>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="quick-land-size">Land Size</Label>
              <Input
                id="quick-land-size"
                value={consultationForm.landSize}
                onChange={(e) => updateFormField('landSize', e.target.value)}
                placeholder="e.g., 5 acres"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quick-date">Preferred Date</Label>
              <Input
                id="quick-date"
                type="date"
                value={consultationForm.preferredDate}
                onChange={(e) => updateFormField('preferredDate', e.target.value)}
              />
            </div>

            <Button onClick={handleConsultationSubmit} className="w-full">
              Confirm Booking
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CropConsultant;