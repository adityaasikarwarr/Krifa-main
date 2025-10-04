import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  User, 
  MapPin, 
  Wheat, 
  Settings, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft 
} from "lucide-react";
import { toast } from "sonner";

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding = ({ onComplete }: OnboardingProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: "",
    phoneNumber: "",
    dateOfBirth: "",
    
    // Location & Farm Details
    state: "",
    district: "",
    village: "",
    farmSize: "",
    farmSizeUnit: "acres",
    landOwnership: "",
    
    // Farming Experience
    yearsOfExperience: "",
    primaryCrops: [] as string[],
    farmingType: "",
    irrigationMethod: "",
    
    // Preferences & Goals
    primaryGoals: [] as string[],
    budgetRange: "",
    technologyComfort: "",
    preferredLanguage: "english",
    
    // Notifications
    notifications: {
      weatherAlerts: true,
      pestAlerts: true,
      marketPrices: true,
      governmentSchemes: true,
      expertTips: true,
    }
  });

  const totalSteps = 5;
  const progress = (currentStep / totalSteps) * 100;

  const cropOptions = [
    "Rice", "Wheat", "Cotton", "Sugarcane", "Soybean", "Maize", "Onion", 
    "Tomato", "Potato", "Groundnut", "Bajra", "Jowar", "Other"
  ];

  const goalOptions = [
    "Increase yield", "Reduce costs", "Improve soil health", "Better pest management",
    "Access to markets", "Learn new techniques", "Government scheme assistance"
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayChange = (field: string, value: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked 
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
    }));
  };

  const handleNotificationChange = (field: string, value: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: value
      }
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = async () => {
    try {
      // Update user with onboarding completion
      const { authClient } = await import("@/lib/auth-client");
      const { notifications, ...userData } = formData;
      await authClient.updateUser({
        ...userData,
        name: formData.fullName, // Map fullName to name
        onboardingCompleted: true,
      });
      
      toast.success("Onboarding completed successfully!");
      
      // Small delay to ensure auth state is updated
      setTimeout(() => {
        onComplete();
      }, 100);
    } catch (error) {
      toast.error("Failed to complete onboarding. Please try again.");
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <User className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
              <p className="text-gray-600">Let's start with some basic information about you</p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div>
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phoneNumber">Phone Number *</Label>
                <Input
                  id="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  required
                />
              </div>

              <div>
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <MapPin className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">Location & Farm Details</h2>
              <p className="text-gray-600">Tell us about your farm location and size</p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="state">State *</Label>
                  <Select value={formData.state} onValueChange={(value) => handleInputChange("state", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maharashtra">Maharashtra</SelectItem>
                      <SelectItem value="punjab">Punjab</SelectItem>
                      <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                      <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                      <SelectItem value="karnataka">Karnataka</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="district">District *</Label>
                  <Input
                    id="district"
                    value={formData.district}
                    onChange={(e) => handleInputChange("district", e.target.value)}
                    placeholder="Enter district"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="village">Village/Town</Label>
                <Input
                  id="village"
                  value={formData.village}
                  onChange={(e) => handleInputChange("village", e.target.value)}
                  placeholder="Enter village or town"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="farmSize">Farm Size *</Label>
                  <Input
                    id="farmSize"
                    type="number"
                    value={formData.farmSize}
                    onChange={(e) => handleInputChange("farmSize", e.target.value)}
                    placeholder="Enter farm size"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="farmSizeUnit">Unit</Label>
                  <Select value={formData.farmSizeUnit} onValueChange={(value) => handleInputChange("farmSizeUnit", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="acres">Acres</SelectItem>
                      <SelectItem value="hectares">Hectares</SelectItem>
                      <SelectItem value="bigha">Bigha</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Land Ownership *</Label>
                <RadioGroup 
                  value={formData.landOwnership} 
                  onValueChange={(value) => handleInputChange("landOwnership", value)}
                  className="mt-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="owned" id="owned" />
                      <Label htmlFor="owned">Owned</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="leased" id="leased" />
                      <Label htmlFor="leased">Leased</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="both" id="both" />
                      <Label htmlFor="both">Both Owned & Leased</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Wheat className="h-16 w-16 text-orange-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">Farming Experience</h2>
              <p className="text-gray-600">Share your agricultural background with us</p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div>
                <Label htmlFor="yearsOfExperience">Years of Farming Experience *</Label>
                <Select value={formData.yearsOfExperience} onValueChange={(value) => handleInputChange("yearsOfExperience", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-2">0-2 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="6-10">6-10 years</SelectItem>
                    <SelectItem value="11-20">11-20 years</SelectItem>
                    <SelectItem value="20+">20+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Primary Crops (Select all that apply) *</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                  {cropOptions.map((crop) => (
                    <div key={crop} className="flex items-center space-x-2">
                      <Checkbox
                        id={crop}
                        checked={formData.primaryCrops.includes(crop)}
                        onCheckedChange={(checked) => 
                          handleArrayChange("primaryCrops", crop, checked as boolean)
                        }
                      />
                      <Label htmlFor={crop} className="text-sm">{crop}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Farming Type *</Label>
                <RadioGroup 
                  value={formData.farmingType} 
                  onValueChange={(value) => handleInputChange("farmingType", value)}
                  className="mt-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="traditional" id="traditional" />
                      <Label htmlFor="traditional">Traditional Farming</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="organic" id="organic" />
                      <Label htmlFor="organic">Organic Farming</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="mixed" id="mixed" />
                      <Label htmlFor="mixed">Mixed Approach</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="irrigationMethod">Primary Irrigation Method</Label>
                <Select value={formData.irrigationMethod} onValueChange={(value) => handleInputChange("irrigationMethod", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select irrigation method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rain-fed">Rain-fed</SelectItem>
                    <SelectItem value="bore-well">Bore Well</SelectItem>
                    <SelectItem value="canal">Canal</SelectItem>
                    <SelectItem value="drip">Drip Irrigation</SelectItem>
                    <SelectItem value="sprinkler">Sprinkler</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Settings className="h-16 w-16 text-purple-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">Preferences & Goals</h2>
              <p className="text-gray-600">Help us personalize your experience</p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div>
                <Label>What are your primary farming goals? (Select all that apply)</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  {goalOptions.map((goal) => (
                    <div key={goal} className="flex items-center space-x-2">
                      <Checkbox
                        id={goal}
                        checked={formData.primaryGoals.includes(goal)}
                        onCheckedChange={(checked) => 
                          handleArrayChange("primaryGoals", goal, checked as boolean)
                        }
                      />
                      <Label htmlFor={goal} className="text-sm">{goal}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="budgetRange">Monthly Technology Budget</Label>
                <Select value={formData.budgetRange} onValueChange={(value) => handleInputChange("budgetRange", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-1000">₹0 - ₹1,000</SelectItem>
                    <SelectItem value="1000-5000">₹1,000 - ₹5,000</SelectItem>
                    <SelectItem value="5000-10000">₹5,000 - ₹10,000</SelectItem>
                    <SelectItem value="10000+">₹10,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Technology Comfort Level *</Label>
                <RadioGroup 
                  value={formData.technologyComfort} 
                  onValueChange={(value) => handleInputChange("technologyComfort", value)}
                  className="mt-2"
                >
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="beginner" id="beginner" />
                      <Label htmlFor="beginner">Beginner - I'm new to technology</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="intermediate" id="intermediate" />
                      <Label htmlFor="intermediate">Intermediate - I'm comfortable with basics</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="advanced" id="advanced" />
                      <Label htmlFor="advanced">Advanced - I love using new technology</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="preferredLanguage">Preferred Language</Label>
                <Select value={formData.preferredLanguage} onValueChange={(value) => handleInputChange("preferredLanguage", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="hindi">Hindi</SelectItem>
                    <SelectItem value="marathi">Marathi</SelectItem>
                    <SelectItem value="punjabi">Punjabi</SelectItem>
                    <SelectItem value="tamil">Tamil</SelectItem>
                    <SelectItem value="telugu">Telugu</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">Notification Preferences</h2>
              <p className="text-gray-600">Choose what updates you'd like to receive</p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div className="grid gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg">
                  <div className="mb-3 sm:mb-0">
                    <h4 className="font-medium">Weather Alerts</h4>
                    <p className="text-sm text-gray-600">Get notified about weather changes affecting your crops</p>
                  </div>
                  <Checkbox
                    checked={formData.notifications.weatherAlerts}
                    onCheckedChange={(checked) => 
                      handleNotificationChange("weatherAlerts", checked as boolean)
                    }
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg">
                  <div className="mb-3 sm:mb-0">
                    <h4 className="font-medium">Pest & Disease Alerts</h4>
                    <p className="text-sm text-gray-600">Early warnings about potential pest and disease threats</p>
                  </div>
                  <Checkbox
                    checked={formData.notifications.pestAlerts}
                    onCheckedChange={(checked) => 
                      handleNotificationChange("pestAlerts", checked as boolean)
                    }
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg">
                  <div className="mb-3 sm:mb-0">
                    <h4 className="font-medium">Market Prices</h4>
                    <p className="text-sm text-gray-600">Real-time updates on crop prices and market trends</p>
                  </div>
                  <Checkbox
                    checked={formData.notifications.marketPrices}
                    onCheckedChange={(checked) => 
                      handleNotificationChange("marketPrices", checked as boolean)
                    }
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg">
                  <div className="mb-3 sm:mb-0">
                    <h4 className="font-medium">Government Schemes</h4>
                    <p className="text-sm text-gray-600">Updates about new subsidies and government programs</p>
                  </div>
                  <Checkbox
                    checked={formData.notifications.governmentSchemes}
                    onCheckedChange={(checked) => 
                      handleNotificationChange("governmentSchemes", checked as boolean)
                    }
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg">
                  <div className="mb-3 sm:mb-0">
                    <h4 className="font-medium">Expert Tips</h4>
                    <p className="text-sm text-gray-600">Agricultural tips and best practices from experts</p>
                  </div>
                  <Checkbox
                    checked={formData.notifications.expertTips}
                    onCheckedChange={(checked) => 
                      handleNotificationChange("expertTips", checked as boolean)
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-6 md:py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <img src="./favicon.ico" alt="" height={40} width={40} className="md:h-10 md:w-10"/>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 text-start">Krifa</h1>
              <p className="text-sm text-gray-600">Welcome to Smart Farming</p>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Step {currentStep} of {totalSteps}</span>
              <span className="text-sm text-gray-600">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Content */}
        <Card className="shadow-lg border-0">
          <CardContent className="p-6 md:p-8">
            {renderStep()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row justify-between mt-6 md:mt-8 gap-4">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="w-full sm:w-auto flex items-center justify-center"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          {currentStep < totalSteps ? (
            <Button
              onClick={nextStep}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 flex items-center justify-center"
            >
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 flex items-center justify-center"
            >
              Complete Setup
              <CheckCircle className="h-4 w-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;