import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Droplets,
  Bell,
  CreditCard,
  CheckCircle,
  AlertTriangle,
  MapPin,
  Clock,
  Phone,
  Mail,
  Calendar,
  IndianRupee
} from "lucide-react";
import { toast } from "sonner";

interface WaterReminderPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  features: string[];
  popular?: boolean;
}

interface ReminderSettings {
  waterCutOffTime: string;
  reminderFrequency: string;
  notificationMethods: string[];
  emergencyContacts: string[];
  location: string;
  farmSize: string;
}

const WaterReminderService = () => {
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [reminderSettings, setReminderSettings] = useState<ReminderSettings>({
    waterCutOffTime: "18:00",
    reminderFrequency: "daily",
    notificationMethods: ["sms", "app"],
    emergencyContacts: [],
    location: "",
    farmSize: ""
  });

  const plans: WaterReminderPlan[] = [
    {
      id: "basic",
      name: "Basic Plan",
      description: "Essential water reminder service",
      price: 299,
      duration: "monthly",
      features: [
        "Daily water schedule reminders",
        "SMS notifications",
        "Basic weather alerts",
        "Emergency contact support"
      ]
    },
    {
      id: "premium",
      name: "Premium Plan",
      description: "Advanced water management service",
      price: 599,
      duration: "monthly",
      popular: true,
      features: [
        "All Basic features",
        "Real-time water availability alerts",
        "App notifications & calls",
        "Weather-based irrigation advice",
        "Priority customer support",
        "Monthly usage reports"
      ]
    },
    {
      id: "enterprise",
      name: "Enterprise Plan",
      description: "Complete water management solution",
      price: 999,
      duration: "monthly",
      features: [
        "All Premium features",
        "IoT sensor integration",
        "Automated irrigation control",
        "Advanced analytics dashboard",
        "Dedicated account manager",
        "Custom API access",
        "24/7 technical support"
      ]
    }
  ];

  const waterSchedule = [
    { time: "06:00", activity: "Morning water supply starts", status: "completed" },
    { time: "12:00", activity: "Noon water break", status: "upcoming" },
    { time: "18:00", activity: "Evening water cutoff", status: "scheduled" },
    { time: "22:00", activity: "Night maintenance", status: "scheduled" }
  ];

  const emergencyContacts = [
    { name: "Local Water Authority", number: "+91-1800-XXX-XXXX", type: "government" },
    { name: "Emergency Services", number: "112", type: "emergency" },
    { name: "Farm Support Helpline", number: "+91-1800-FARM-HELP", type: "support" }
  ];

  const handleSubscribe = (planId: string) => {
    setSelectedPlan(planId);
    setShowPaymentDialog(true);
  };

  const handlePayment = () => {
    // Mock payment processing
    toast.success("Payment processed successfully!");
    setIsSubscribed(true);
    setShowPaymentDialog(false);
    toast.success("Welcome to Government Water Reminder Service!");
  };

  const updateReminderSettings = (field: string, value: any) => {
    setReminderSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const toggleNotificationMethod = (method: string) => {
    setReminderSettings(prev => ({
      ...prev,
      notificationMethods: prev.notificationMethods.includes(method)
        ? prev.notificationMethods.filter(m => m !== method)
        : [...prev.notificationMethods, method]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Government Water Reminder Service</h1>
          <p className="text-muted-foreground">Stay informed about water supply schedules and emergency alerts</p>
        </div>
        {isSubscribed && (
          <Badge variant="default" className="bg-green-500">
            <CheckCircle className="h-4 w-4 mr-2" />
            Active Subscription
          </Badge>
        )}
      </div>

      {!isSubscribed ? (
        <>
          {/* Subscription Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map(plan => (
              <Card key={plan.id} className={`relative ${plan.popular ? 'border-primary shadow-lg' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {plan.name}
                    <div className="text-right">
                      <div className="text-2xl font-bold">₹{plan.price}</div>
                      <div className="text-sm text-muted-foreground">/{plan.duration}</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    variant={plan.popular ? "default" : "outline"}
                    onClick={() => handleSubscribe(plan.id)}
                  >
                    Subscribe Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Payment Dialog */}
          <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Complete Your Subscription</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {selectedPlan && (
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <h3 className="font-semibold">{plans.find(p => p.id === selectedPlan)?.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      ₹{plans.find(p => p.id === selectedPlan)?.price} / {plans.find(p => p.id === selectedPlan)?.duration}
                    </p>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="card-number">Card Number</Label>
                    <Input id="card-number" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input id="expiry" placeholder="MM/YY" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" placeholder="123" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name">Cardholder Name</Label>
                    <Input id="name" placeholder="John Doe" />
                  </div>
                </div>

                <Button onClick={handlePayment} className="w-full">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pay ₹{plans.find(p => p.id === selectedPlan)?.price}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </>
      ) : (
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="schedule">Water Schedule</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="emergency">Emergency</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Service Status */}
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">98%</div>
                    <div className="text-sm text-muted-foreground">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">24</div>
                    <div className="text-sm text-muted-foreground">Reminders Sent</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">2</div>
                    <div className="text-sm text-muted-foreground">Alerts This Week</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">15min</div>
                    <div className="text-sm text-muted-foreground">Avg Response Time</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Today's Water Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {waterSchedule.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Clock className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{item.activity}</p>
                          <p className="text-sm text-muted-foreground">{item.time}</p>
                        </div>
                      </div>
                      <Badge
                        variant={item.status === 'completed' ? 'default' : 'secondary'}
                        className={item.status === 'completed' ? 'bg-green-500' : ''}
                      >
                        {item.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <Bell className="h-6 w-6 mb-2" />
                    Test Reminder
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Phone className="h-6 w-6 mb-2" />
                    Emergency Call
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <MapPin className="h-6 w-6 mb-2" />
                    Update Location
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Water Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                    <div key={day} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="font-medium">{day}</div>
                      <div className="text-sm text-muted-foreground">
                        06:00 - 18:00 (12 hours)
                      </div>
                      <Badge variant="default" className="bg-green-500">Active</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Reminder Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="cutoff-time">Water Cutoff Time</Label>
                    <Input
                      id="cutoff-time"
                      type="time"
                      value={reminderSettings.waterCutOffTime}
                      onChange={(e) => updateReminderSettings('waterCutOffTime', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="frequency">Reminder Frequency</Label>
                    <Select
                      value={reminderSettings.reminderFrequency}
                      onValueChange={(value) => updateReminderSettings('reminderFrequency', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Every Hour</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Notification Methods</Label>
                  <div className="space-y-2">
                    {['sms', 'app', 'call', 'email'].map(method => (
                      <div key={method} className="flex items-center space-x-2">
                        <Switch
                          checked={reminderSettings.notificationMethods.includes(method)}
                          onCheckedChange={() => toggleNotificationMethod(method)}
                        />
                        <Label className="capitalize">{method} Notifications</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Farm Location</Label>
                  <Input
                    id="location"
                    value={reminderSettings.location}
                    onChange={(e) => updateReminderSettings('location', e.target.value)}
                    placeholder="Enter your farm location"
                  />
                </div>

                <Button>Save Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="emergency" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  Emergency Contacts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emergencyContacts.map((contact, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-red-100 rounded-lg">
                          <Phone className="h-4 w-4 text-red-600" />
                        </div>
                        <div>
                          <p className="font-medium">{contact.name}</p>
                          <p className="text-sm text-muted-foreground">{contact.number}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Badge variant="secondary">{contact.type}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Emergency Procedures</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <h4 className="font-medium text-red-800">Water Supply Emergency</h4>
                    <p className="text-sm text-red-700 mt-1">
                      If water supply is interrupted unexpectedly, contact the local water authority immediately.
                      Our system will automatically send alerts to all registered emergency contacts.
                    </p>
                  </div>
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h4 className="font-medium text-yellow-800">Scheduled Maintenance</h4>
                    <p className="text-sm text-yellow-700 mt-1">
                      During scheduled maintenance, water supply may be affected. You'll receive advance notifications
                      through all your selected channels.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
};

export default WaterReminderService;