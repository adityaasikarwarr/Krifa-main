import { useState } from "react";
import Sidebar from "@/components/navigation/Sidebar";
import CropManagement from "@/components/pages/CropManagement";
import Analytics from "@/components/pages/Analytics";
import Marketplace from "@/components/pages/Marketplace";
import Notifications from "@/components/pages/Notifications";
import ExpenseTracking from "@/components/pages/ExpenseTracking";
import TaskScheduler from "@/components/pages/TaskScheduler";
import SoilHealth from "@/components/pages/SoilHealth";
import Reports from "@/components/pages/Reports";
import AIFeatures from "@/components/pages/AIFeatures";
import Sustainability from "@/components/pages/Sustainability";
import Community from "@/components/pages/Community";
import GovernmentSchemes from "@/components/pages/GovernmentSchemes";
import PesticideExchange from "@/components/pages/PesticideExchange";
import WaterReminderService from "@/components/pages/WaterReminderService";
import PestDetection from "@/components/pages/PestDetection";
import InventoryManagement from "@/components/pages/InventoryManagement";
import IoTDeviceManagement from "@/components/pages/IoTDeviceManagement";
import IoTDashboard from "@/components/pages/IoTDashboard";
import IoTAlerts from "@/components/pages/IoTAlerts";
import IoTAutomations from "@/components/pages/IoTAutomations";
import SmartIrrigationControl from "@/components/pages/SmartIrrigationControl";
import { Wheat, BarChart3, Camera, Package, TrendingUp, Users, User, Shield } from "lucide-react";
import StatsCard from "@/components/dashboard/StatsCard";
import WeatherWidget from "@/components/dashboard/WeatherWidget";
import CropAdvisory from "@/components/dashboard/CropAdvisory";
import MarketPrices from "@/components/dashboard/MarketPrices";
import CropLossMonetization from "@/components/dashboard/CropLossMonetization";
import CropInsurance from "@/components/dashboard/CropInsurance";
import CropInsurancePage from "@/components/pages/CropInsurancePage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import heroImage from "@/assets/hero.jpg";
import CropConsultant from "@/components/pages/CropConsultant";
import WeatherMonitoring from "@/components/pages/WeatherMonitoring";

// Placeholder components for pages not yet implemented
const ProfilePage = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    // Personal Information
    fullName: user?.fullName || user?.name || "",
    phoneNumber: user?.phoneNumber || "",
    dateOfBirth: user?.dateOfBirth || "",
    // Location & Farm Details
    state: user?.state || "",
    district: user?.district || "",
    village: user?.village || "",
    farmSize: user?.farmSize || "",
    farmSizeUnit: user?.farmSizeUnit || "acres",
    landOwnership: user?.landOwnership || "",
    // Farming Experience
    yearsOfExperience: user?.yearsOfExperience || "",
    primaryCrops: user?.primaryCrops || [],
    farmingType: user?.farmingType || "",
    irrigationMethod: user?.irrigationMethod || "",
    // Preferences & Goals
    primaryGoals: user?.primaryGoals || [],
    budgetRange: user?.budgetRange || "",
    technologyComfort: user?.technologyComfort || "",
    preferredLanguage: user?.preferredLanguage || "english",
    // Notifications
    notifications: user?.notifications || {
      weatherAlerts: true,
      pestAlerts: true,
      marketPrices: true,
      governmentSchemes: true,
      expertTips: true,
    }
  });

  const cropOptions = [
    "Rice", "Wheat", "Cotton", "Sugarcane", "Soybean", "Maize", "Onion",
    "Tomato", "Potato", "Groundnut", "Bajra", "Jowar", "Other"
  ];

  const goalOptions = [
    "Increase yield", "Reduce costs", "Improve soil health", "Better pest management",
    "Access to markets", "Learn new techniques", "Government scheme assistance"
  ];

  const handleInputChange = (field: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayChange = (field: string, value: string, checked: boolean) => {
    setProfile(prev => ({
      ...prev,
      [field]: checked
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
    }));
  };

  const handleNotificationChange = (field: string, value: boolean) => {
    setProfile(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: value
      }
    }));
  };

  const handleLogout = async () => {
    try {
      const { signOut } = await import("@/lib/auth-client");
      await signOut();
      toast.success("Logged out successfully!");
      // Redirect to landing page
      window.location.href = "/";
    } catch (error) {
      toast.error("Failed to logout. Please try again.");
    }
  };

  const handleSave = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    
    try {
      // Validate required fields
      if (!profile.fullName.trim()) {
        toast.error("Full name is required");
        return;
      }
      
      // Prepare data for API call
      const updatedProfile = {
        ...profile,
        // Convert arrays to proper format if needed
        primaryCrops: profile.primaryCrops,
        primaryGoals: profile.primaryGoals,
      };
      
      // TODO: Replace with actual API call to update user profile
      // const response = await fetch('/api/user/profile', {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(updatedProfile),
      // });
      // if (!response.ok) throw new Error('Failed to update profile');
      
      // For now, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update auth context if available
      // Assuming useAuth has an updateUser function
      // updateUser(updatedProfile);
      
      toast.success("Profile updated successfully!");
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Failed to update profile. Please try again.");
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Profile Management</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage your farmer profile and account settings</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <Button className="w-full sm:w-auto" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? "Cancel" : "Edit Profile"}
          </Button>
          <Button variant="destructive" className="w-full sm:w-auto" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Photo & Basic Info */}
        <Card className="md:col-span-1">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-col items-center md:items-center space-y-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <User className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 text-primary" />
              </div>
              <div className="text-center">
                <h3 className="text-lg sm:text-xl font-semibold text-foreground truncate">{profile.fullName || user?.name}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">Premium Farmer</p>
                <div className="mt-2">
                  <Badge variant="default">Verified</Badge>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full sm:w-auto flex items-center justify-center">
                <Camera className="h-4 w-4 mr-2" />
                Change Photo
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                {isEditing ? (
                  <Input
                    id="fullName"
                    value={profile.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                  />
                ) : (
                  <p className="text-foreground font-medium">{profile.fullName || "Not provided"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Phone Number</Label>
                {isEditing ? (
                  <Input
                    id="phoneNumber"
                    value={profile.phoneNumber}
                    onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                  />
                ) : (
                  <p className="text-foreground font-medium">{profile.phoneNumber || "Not provided"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                {isEditing ? (
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={profile.dateOfBirth}
                    onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  />
                ) : (
                  <p className="text-foreground font-medium">{profile.dateOfBirth || "Not provided"}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="preferredLanguage">Preferred Language</Label>
                {isEditing ? (
                  <Select value={profile.preferredLanguage} onValueChange={(value) => handleInputChange("preferredLanguage", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="hindi">Hindi</SelectItem>
                      <SelectItem value="marathi">Marathi</SelectItem>
                      <SelectItem value="gujarati">Gujarati</SelectItem>
                      <SelectItem value="punjabi">Punjabi</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-foreground font-medium capitalize">{profile.preferredLanguage}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Location & Farm Details */}
      <Card>
        <CardHeader>
          <CardTitle>Location & Farm Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              {isEditing ? (
                <Input
                  id="state"
                  value={profile.state}
                  onChange={(e) => handleInputChange("state", e.target.value)}
                />
              ) : (
                <p className="text-foreground font-medium">{profile.state || "Not provided"}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="district">District</Label>
              {isEditing ? (
                <Input
                  id="district"
                  value={profile.district}
                  onChange={(e) => handleInputChange("district", e.target.value)}
                />
              ) : (
                <p className="text-foreground font-medium">{profile.district || "Not provided"}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="village">Village</Label>
              {isEditing ? (
                <Input
                  id="village"
                  value={profile.village}
                  onChange={(e) => handleInputChange("village", e.target.value)}
                />
              ) : (
                <p className="text-foreground font-medium">{profile.village || "Not provided"}</p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="farmSize">Farm Size</Label>
              {isEditing ? (
                <div className="flex space-x-2">
                  <Input
                    id="farmSize"
                    value={profile.farmSize}
                    onChange={(e) => handleInputChange("farmSize", e.target.value)}
                  />
                  <Select value={profile.farmSizeUnit} onValueChange={(value) => handleInputChange("farmSizeUnit", value)}>
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="acres">Acres</SelectItem>
                      <SelectItem value="hectares">Hectares</SelectItem>
                      <SelectItem value="bigha">Bigha</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              ) : (
                <p className="text-foreground font-medium">{profile.farmSize ? `${profile.farmSize} ${profile.farmSizeUnit}` : "Not provided"}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="landOwnership">Land Ownership</Label>
              {isEditing ? (
                <Select value={profile.landOwnership} onValueChange={(value) => handleInputChange("landOwnership", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="owned">Owned</SelectItem>
                    <SelectItem value="leased">Leased</SelectItem>
                    <SelectItem value="shared">Shared</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-foreground font-medium capitalize">{profile.landOwnership || "Not provided"}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="yearsOfExperience">Years of Experience</Label>
              {isEditing ? (
                <Input
                  id="yearsOfExperience"
                  value={profile.yearsOfExperience}
                  onChange={(e) => handleInputChange("yearsOfExperience", e.target.value)}
                />
              ) : (
                <p className="text-foreground font-medium">{profile.yearsOfExperience ? `${profile.yearsOfExperience} years` : "Not provided"}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Farming Information */}
      <Card>
        <CardHeader>
          <CardTitle>Farming Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="farmingType">Farming Type</Label>
              {isEditing ? (
                <Select value={profile.farmingType} onValueChange={(value) => handleInputChange("farmingType", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="traditional">Traditional</SelectItem>
                    <SelectItem value="organic">Organic</SelectItem>
                    <SelectItem value="mixed">Mixed Cropping</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="sustainable">Sustainable</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-foreground font-medium capitalize">{profile.farmingType || "Not provided"}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="irrigationMethod">Irrigation Method</Label>
              {isEditing ? (
                <Select value={profile.irrigationMethod} onValueChange={(value) => handleInputChange("irrigationMethod", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rainfed">Rainfed</SelectItem>
                    <SelectItem value="canal">Canal</SelectItem>
                    <SelectItem value="borewell">Borewell</SelectItem>
                    <SelectItem value="drip">Drip Irrigation</SelectItem>
                    <SelectItem value="sprinkler">Sprinkler</SelectItem>
                    <SelectItem value="mixed">Mixed</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-foreground font-medium capitalize">{profile.irrigationMethod || "Not provided"}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Primary Crops</Label>
            {isEditing ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {cropOptions.map((crop) => (
                  <div key={crop} className="flex items-center space-x-2">
                    <Checkbox
                      id={crop}
                      checked={profile.primaryCrops.includes(crop)}
                      onCheckedChange={(checked) => handleArrayChange("primaryCrops", crop, checked as boolean)}
                    />
                    <Label htmlFor={crop} className="text-sm">{crop}</Label>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {profile.primaryCrops.length > 0 ? (
                  profile.primaryCrops.map((crop) => (
                    <Badge key={crop} variant="secondary">{crop}</Badge>
                  ))
                ) : (
                  <p className="text-muted-foreground">No crops selected</p>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Preferences & Goals */}
      <Card>
        <CardHeader>
          <CardTitle>Preferences & Goals</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budgetRange">Budget Range</Label>
              {isEditing ? (
                <Select value={profile.budgetRange} onValueChange={(value) => handleInputChange("budgetRange", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-1l">Under ₹1 Lakh</SelectItem>
                    <SelectItem value="1l-5l">₹1-5 Lakhs</SelectItem>
                    <SelectItem value="5l-10l">₹5-10 Lakhs</SelectItem>
                    <SelectItem value="10l-25l">₹10-25 Lakhs</SelectItem>
                    <SelectItem value="above-25l">Above ₹25 Lakhs</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-foreground font-medium">{profile.budgetRange || "Not provided"}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="technologyComfort">Technology Comfort</Label>
              {isEditing ? (
                <Select value={profile.technologyComfort} onValueChange={(value) => handleInputChange("technologyComfort", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                    <SelectItem value="expert">Expert</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-foreground font-medium capitalize">{profile.technologyComfort || "Not provided"}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Primary Goals</Label>
            {isEditing ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {goalOptions.map((goal) => (
                  <div key={goal} className="flex items-center space-x-2">
                    <Checkbox
                      id={goal}
                      checked={profile.primaryGoals.includes(goal)}
                      onCheckedChange={(checked) => handleArrayChange("primaryGoals", goal, checked as boolean)}
                    />
                    <Label htmlFor={goal} className="text-sm">{goal}</Label>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {profile.primaryGoals.length > 0 ? (
                  profile.primaryGoals.map((goal) => (
                    <Badge key={goal} variant="outline">{goal}</Badge>
                  ))
                ) : (
                  <p className="text-muted-foreground">No goals selected</p>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(profile.notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <Label htmlFor={key} className="text-sm">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </Label>
                <Switch
                  id={key}
                  checked={value}
                  onCheckedChange={(checked) => handleNotificationChange(key, checked)}
                  disabled={!isEditing}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Account Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-success/10 border-success/20">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-success">{profile.farmSize || "0"}</p>
              <p className="text-sm text-muted-foreground">Farm Size ({profile.farmSizeUnit})</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-primary/10 border-primary/20">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{profile.primaryCrops.length}</p>
              <p className="text-sm text-muted-foreground">Active Crops</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-accent/10 border-accent/20">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-accent-foreground">{profile.yearsOfExperience || "0"}</p>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-destructive/10 border-destructive/20">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-destructive">{profile.primaryGoals.length}</p>
              <p className="text-sm text-muted-foreground">Active Goals</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {isEditing && (
        <div className="flex justify-end space-x-2">
          <Button onClick={handleSave}>Save Changes</Button>
          <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
        </div>
      )}
    </div>
  );
};

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    notifications: {
      pestAlerts: true,
      weatherUpdates: true,
      marketPrices: true,
      cropReminders: true,
      governmentSchemes: true,
      emailNotifications: false,
      smsNotifications: true
    },
    privacy: {
      profileVisibility: "public",
      dataSharing: false,
      analyticsTracking: true
    },
    preferences: {
      language: "English",
      currency: "INR",
      timezone: "Asia/Kolkata",
      theme: "light"
    }
  });

  const handleNotificationChange = (key: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value
      }
    }));
  };

  const handlePrivacyChange = (key: string, value: string | boolean) => {
    setSettings(prev => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [key]: value
      }
    }));
  };

  const handlePreferenceChange = (key: string, value: string) => {
    setSettings(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: value
      }
    }));
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-sm md:text-base text-muted-foreground">Configure your app preferences and account settings</p>
        </div>
        <Button className="w-full sm:w-auto">Save Changes</Button>
      </div>

      <Tabs defaultValue="notifications" className="space-y-4 md:space-y-6">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto p-1">
          <TabsTrigger value="notifications" className="text-xs sm:text-sm">Notifications</TabsTrigger>
          <TabsTrigger value="privacy" className="text-xs sm:text-sm">Privacy</TabsTrigger>
          <TabsTrigger value="preferences" className="text-xs sm:text-sm">Preferences</TabsTrigger>
          <TabsTrigger value="account" className="text-xs sm:text-sm">Account</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <p className="text-sm text-muted-foreground">Customize what notifications you receive</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Notification Types</h4>
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-sm sm:text-base">Pest & Disease Alerts</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">Get notified about crop health issues</p>
                    </div>
                    <Switch
                      checked={settings.notifications.pestAlerts}
                      onCheckedChange={(checked) => handleNotificationChange('pestAlerts', checked)}
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-sm sm:text-base">Weather Updates</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">Receive weather forecasts and advisories</p>
                    </div>
                    <Switch
                      checked={settings.notifications.weatherUpdates}
                      onCheckedChange={(checked) => handleNotificationChange('weatherUpdates', checked)}
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-sm sm:text-base">Market Price Alerts</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">Price changes and market opportunities</p>
                    </div>
                    <Switch
                      checked={settings.notifications.marketPrices}
                      onCheckedChange={(checked) => handleNotificationChange('marketPrices', checked)}
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-sm sm:text-base">Crop Care Reminders</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">Irrigation, fertilizer, and activity reminders</p>
                    </div>
                    <Switch
                      checked={settings.notifications.cropReminders}
                      onCheckedChange={(checked) => handleNotificationChange('cropReminders', checked)}
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-sm sm:text-base">Government Schemes</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">Updates on subsidies and government programs</p>
                    </div>
                    <Switch
                      checked={settings.notifications.governmentSchemes}
                      onCheckedChange={(checked) => handleNotificationChange('governmentSchemes', checked)}
                    />
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-6">
                <h4 className="font-medium text-foreground mb-4">Delivery Methods</h4>
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-sm sm:text-base">SMS Notifications</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">Receive alerts via text message</p>
                    </div>
                    <Switch
                      checked={settings.notifications.smsNotifications}
                      onCheckedChange={(checked) => handleNotificationChange('smsNotifications', checked)}
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-sm sm:text-base">Email Notifications</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">Receive detailed reports via email</p>
                    </div>
                    <Switch
                      checked={settings.notifications.emailNotifications}
                      onCheckedChange={(checked) => handleNotificationChange('emailNotifications', checked)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Privacy Settings</CardTitle>
              <p className="text-sm text-muted-foreground">Control your data and privacy preferences</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Profile Visibility</p>
                    <p className="text-sm text-muted-foreground">Who can see your profile information</p>
                  </div>
                  <select
                    value={settings.privacy.profileVisibility}
                    onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                    className="px-3 py-2 border border-border rounded-md bg-background"
                  >
                    <option value="public">Public</option>
                    <option value="farmers">Farmers Only</option>
                    <option value="private">Private</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Data Sharing</p>
                    <p className="text-sm text-muted-foreground">Share anonymized data for research</p>
                  </div>
                  <Switch
                    checked={settings.privacy.dataSharing}
                    onCheckedChange={(checked) => handlePrivacyChange('dataSharing', checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Analytics Tracking</p>
                    <p className="text-sm text-muted-foreground">Help improve the app with usage analytics</p>
                  </div>
                  <Switch
                    checked={settings.privacy.analyticsTracking}
                    onCheckedChange={(checked) => handlePrivacyChange('analyticsTracking', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>App Preferences</CardTitle>
              <p className="text-sm text-muted-foreground">Customize your app experience</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <select
                    id="language"
                    value={settings.preferences.language}
                    onChange={(e) => handlePreferenceChange('language', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  >
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Marathi">Marathi</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <select
                    id="currency"
                    value={settings.preferences.currency}
                    onChange={(e) => handlePreferenceChange('currency', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <select
                    id="timezone"
                    value={settings.preferences.timezone}
                    onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  >
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="UTC">UTC</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="theme">Theme</Label>
                  <select
                    id="theme"
                    value={settings.preferences.theme}
                    onChange={(e) => handlePreferenceChange('theme', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="system">System</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Account Management</CardTitle>
              <p className="text-sm text-muted-foreground">Manage your account security and data</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg">
                  <h4 className="font-medium text-foreground mb-2">Change Password</h4>
                  <p className="text-sm text-muted-foreground mb-4">Update your account password</p>
                  <Button variant="outline">Change Password</Button>
                </div>
                <div className="p-4 border border-border rounded-lg">
                  <h4 className="font-medium text-foreground mb-2">Two-Factor Authentication</h4>
                  <p className="text-sm text-muted-foreground mb-4">Add an extra layer of security</p>
                  <Button variant="outline">Enable 2FA</Button>
                </div>
                <div className="p-4 border border-destructive/20 bg-destructive/5 rounded-lg">
                  <h4 className="font-medium text-destructive mb-2">Danger Zone</h4>
                  <p className="text-sm text-muted-foreground mb-4">Irreversible actions</p>
                  <Button variant="destructive">Delete Account</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

const HelpPage = () => {
  const faqs = [
    {
      question: "How do I add a new crop to my farm?",
      answer: "Go to the Crop Management page and click 'Add New Crop'. Fill in the crop details including name, variety, area, and planting date."
    },
    {
      question: "How does the AI crop advisory work?",
      answer: "Upload a photo of your crop or soil using the camera in the dashboard. Our AI will analyze the image and provide recommendations for pest control, irrigation, and fertilization."
    },
    {
      question: "How can I monetize damaged crops?",
      answer: "Use the Crop Loss Monetization feature in the Marketplace. List your damaged crops and connect with buyers who process them into animal feed or other products."
    },
    {
      question: "What government schemes am I eligible for?",
      answer: "Check the Government Schemes section in Marketplace. Based on your location and farm details, you'll see relevant subsidies and insurance programs."
    },
    {
      question: "How do I receive notifications?",
      answer: "Configure your notification preferences in Settings. You can choose to receive alerts for pest detection, weather updates, market prices, and more."
    }
  ];

  const supportOptions = [
    {
      title: "Documentation",
      description: "Comprehensive guides and tutorials",
      icon: "📚",
      action: "View Docs"
    },
    {
      title: "Video Tutorials",
      description: "Step-by-step video guides",
      icon: "🎥",
      action: "Watch Videos"
    },
    {
      title: "Community Forum",
      description: "Connect with other farmers",
      icon: "👥",
      action: "Join Forum"
    },
    {
      title: "Live Support",
      description: "Chat with our support team",
      icon: "💬",
      action: "Start Chat"
    }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Help & Support</h1>
          <p className="text-sm md:text-base text-muted-foreground">Get help with using the Smart Farming platform</p>
        </div>
        <Button className="w-full sm:w-auto">Contact Support</Button>
      </div>

      {/* Quick Help */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Help</CardTitle>
          <p className="text-sm text-muted-foreground">Common questions and answers</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-border pb-4 last:border-b-0">
                <h4 className="font-medium text-foreground mb-2">{faq.question}</h4>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Support Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {supportOptions.map((option, index) => (
          <Card key={index} className="text-center hover:shadow-medium transition-shadow">
            <CardContent className="p-4 md:p-6">
              <div className="text-3xl md:text-4xl mb-3 md:mb-4">{option.icon}</div>
              <h3 className="font-semibold text-foreground mb-2 text-sm md:text-base">{option.title}</h3>
              <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4">{option.description}</p>
              <Button variant="outline" size="sm" className="w-full sm:w-auto">{option.action}</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
          <p className="text-sm text-muted-foreground">Get in touch with our support team</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="text-center">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl md:text-2xl">📞</span>
              </div>
              <h4 className="font-medium text-foreground mb-1 text-sm md:text-base">Phone Support</h4>
              <p className="text-xs md:text-sm text-muted-foreground">+91 1800-XXX-XXXX</p>
              <p className="text-xs text-muted-foreground">Mon-Fri, 9AM-6PM IST</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl md:text-2xl">✉️</span>
              </div>
              <h4 className="font-medium text-foreground mb-1 text-sm md:text-base">Email Support</h4>
              <p className="text-xs md:text-sm text-muted-foreground">support@krifa.com</p>
              <p className="text-xs text-muted-foreground">Response within 24 hours</p>
            </div>
            <div className="text-center sm:col-span-2 lg:col-span-1">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl md:text-2xl">📍</span>
              </div>
              <h4 className="font-medium text-foreground mb-1 text-sm md:text-base">Office Address</h4>
              <p className="text-xs md:text-sm text-muted-foreground">Krifa HQ<br />Punjab, Mohali</p>
              <p className="text-xs text-muted-foreground">Visit by appointment</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
          <p className="text-sm text-muted-foreground">Current status of our services</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="font-medium text-foreground">AI Advisory System</span>
              </div>
              <span className="text-sm text-success">Operational</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="font-medium text-foreground">Marketplace</span>
              </div>
              <span className="text-sm text-success">Operational</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="font-medium text-foreground">Weather Service</span>
              </div>
              <span className="text-sm text-success">Operational</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-warning/10 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-warning rounded-full"></div>
                <span className="font-medium text-foreground">SMS Notifications</span>
              </div>
              <span className="text-sm text-warning">Maintenance</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const DashboardPage = () => (
  <div className="space-y-6 md:space-y-8">
    {/* Hero Section */}
    <div className="relative">
      <div 
        className="h-32 sm:h-40 md:h-48 bg-cover bg-center relative rounded-xl overflow-hidden"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl text-white">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-3 leading-tight">
                Smart Farming with AI-Powered Insights
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed">
                Maximize your crop yield and minimize losses with intelligent recommendations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Stats Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      <StatsCard
        title="Total Land"
        value="15.5 acres"
        change="+2.3 acres"
        trend="up"
        icon={<Wheat className="h-5 w-5 md:h-6 md:w-6" />}
        color="success"
      />
      <StatsCard
        title="Monthly Revenue"
        value="₹2.8L"
        change="+18.5%"
        trend="up"
        icon={<TrendingUp className="h-5 w-5 md:h-6 md:w-6" />}
        color="success"
      />
      <StatsCard
        title="Crop Health Score"
        value="87%"
        change="+5.2%"
        trend="up"
        icon={<BarChart3 className="h-5 w-5 md:h-6 md:w-6" />}
        color="default"
      />
      <StatsCard
        title="Recovery Saved"
        value="₹45K"
        change="+₹12K"
        trend="up"
        icon={<Package className="h-5 w-5 md:h-6 md:w-6" />}
        color="warning"
      />
      <StatsCard
        title="Insurance Coverage"
        value="₹4.3L"
        change="+15.2%"
        trend="up"
        icon={<Shield className="h-5 w-5 md:h-6 md:w-6" />}
        color="success"
      />
    </div>

    {/* Main Content Grid */}
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 md:gap-8">
      {/* Left Column */}
      <div className="xl:col-span-2 space-y-6 md:space-y-8">
        <CropAdvisory />
        <CropLossMonetization />
        <CropInsurance />
      </div>

      {/* Right Column */}
      <div className="space-y-6 md:space-y-8">
        <WeatherWidget />
        <MarketPrices />
      </div>
    </div>

    {/* Impact Section */}
    <div className="bg-gradient-harvest rounded-xl p-6 md:p-8 lg:p-10 text-white">
      <div className="text-center space-y-4 md:space-y-6">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold">Your Farming Impact</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mt-4 md:mt-6">
          <div className="text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold">40%</div>
            <div className="text-sm md:text-base text-white/90">Income Increase</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold">25%</div>
            <div className="text-sm md:text-base text-white/90">Crop Loss Reduction</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold">₹3.2L</div>
            <div className="text-sm md:text-base text-white/90">Total Recovery</div>
          </div>
        </div>
        <p className="text-sm md:text-base lg:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
          Join thousands of farmers who are transforming their agriculture with smart technology 
          and data-driven decisions.
        </p>
      </div>
    </div>
  </div>
);

const Index = () => {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />;
      case "crops":
        return <CropManagement />;
      case "analytics":
        return <Analytics />;
      case "marketplace":
        return <Marketplace />;
      case "notifications":
        return <Notifications />;
      case "expenses":
        return <ExpenseTracking />;
      case "scheduler":
        return <TaskScheduler />;
      case "soil-health":
        return <SoilHealth />;
      case "reports":
        return <Reports />;
      case "crop-insurance":
        return <CropInsurancePage />;
      case "ai-features":
        return <AIFeatures />;
      case "sustainability":
        return <Sustainability />;
      case "government-schemes":
        return <GovernmentSchemes />;
      case "inventory-management":
        return <InventoryManagement />;
      case "water-reminder":
        return <WaterReminderService />;
      case "crop-consultant":
        return <CropConsultant />;
      case "community":
        return <Community />;
      case "profile":
        return <ProfilePage />;
      case "settings":
        return <SettingsPage />;
      case "help":
        return <HelpPage />;
      case "iot-devices":
        return <IoTDeviceManagement />;
      case "iot-dashboard":
        return <IoTDashboard />;
      case "iot-alerts":
        return <IoTAlerts />;
      case "iot-automations":
        return <IoTAutomations />;
      case "smart-irrigation":
        return <SmartIrrigationControl />;
      case "weather-monitoring":
        return <WeatherMonitoring />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 md:p-8">
            {renderCurrentPage()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;