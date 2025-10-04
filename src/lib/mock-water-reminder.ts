import { WaterReminderPlan, WaterScheduleItem, EmergencyContact } from './types';

// Mock data for Water Reminder Service
export const mockWaterPlans: WaterReminderPlan[] = [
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

// Mock water schedule
export const mockWaterSchedule: WaterScheduleItem[] = [
  { time: "06:00", activity: "Morning water supply starts", status: "completed" },
  { time: "08:00", activity: "Peak irrigation hours begin", status: "completed" },
  { time: "12:00", activity: "Noon water break", status: "upcoming" },
  { time: "14:00", activity: "Afternoon irrigation slot", status: "scheduled" },
  { time: "18:00", activity: "Evening water cutoff", status: "scheduled" },
  { time: "20:00", activity: "Emergency maintenance window", status: "scheduled" },
  { time: "22:00", activity: "Night maintenance", status: "scheduled" }
];

// Mock emergency contacts
export const mockEmergencyContacts: EmergencyContact[] = [
  { name: "Local Water Authority", number: "+91-1800-XXX-XXXX", type: "government" },
  { name: "Emergency Services", number: "112", type: "emergency" },
  { name: "Farm Support Helpline", number: "+91-1800-FARM-HELP", type: "support" },
  { name: "District Agriculture Office", number: "+91-1800-AGRI-HELP", type: "government" },
  { name: "Water Board Control Room", number: "+91-1800-WATER-HELP", type: "support" }
];

// Service statistics
export const waterServiceStats = {
  uptime: 98.5,
  totalReminders: 1247,
  alertsSent: 23,
  avgResponseTime: "15 minutes",
  activeUsers: 1250,
  waterSaved: "2.3 million liters",
  satisfaction: 4.7
};

// Weekly schedule template
export const weeklyScheduleTemplate = [
  { day: "Monday", schedule: mockWaterSchedule },
  { day: "Tuesday", schedule: mockWaterSchedule },
  { day: "Wednesday", schedule: mockWaterSchedule },
  { day: "Thursday", schedule: mockWaterSchedule },
  { day: "Friday", schedule: mockWaterSchedule },
  { day: "Saturday", schedule: mockWaterSchedule },
  { day: "Sunday", schedule: mockWaterSchedule }
];

// Notification preferences
export const notificationPreferences = {
  sms: true,
  email: false,
  push: true,
  call: false,
  whatsapp: true
};

// Weather-based alerts
export const weatherAlerts = [
  {
    id: "alert1",
    type: "heavy-rain",
    message: "Heavy rainfall expected. Water supply may be affected.",
    severity: "high",
    timestamp: "2024-09-15T10:00:00Z"
  },
  {
    id: "alert2",
    type: "maintenance",
    message: "Scheduled maintenance on water pipeline tomorrow 2-4 AM",
    severity: "medium",
    timestamp: "2024-09-15T08:00:00Z"
  }
];

// Subscription details
export const subscriptionDetails = {
  planId: "premium",
  startDate: "2024-09-01",
  endDate: "2024-09-30",
  autoRenew: true,
  paymentMethod: "card",
  nextBilling: "2024-10-01"
};