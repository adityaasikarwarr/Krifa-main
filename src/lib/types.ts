// Government Schemes Types
export interface GovernmentScheme {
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

// Pesticide Exchange Types
export interface WasteType {
  id: string;
  name: string;
  description: string;
  pointsPerKg: number;
  icon: any;
}

export interface PesticideType {
  id: string;
  name: string;
  description: string;
  pointsRequired: number;
  category: string;
  stock: number;
  icon: any;
}

export interface ExchangeRequest {
  id: string;
  farmerName: string;
  wasteType: string;
  wasteQuantity: number;
  pesticideType: string;
  status: 'pending' | 'approved' | 'completed' | 'rejected';
  requestDate: string;
  pickupDate?: string;
  pointsEarned: number;
  pointsUsed: number;
}

// Water Reminder Service Types
export interface WaterReminderPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  features: string[];
  popular?: boolean;
}

export interface ReminderSettings {
  waterCutOffTime: string;
  reminderFrequency: string;
  notificationMethods: string[];
  emergencyContacts: string[];
  location: string;
  farmSize: string;
}

export interface WaterScheduleItem {
  time: string;
  activity: string;
  status: 'completed' | 'scheduled' | 'upcoming';
}

export interface EmergencyContact {
  name: string;
  number: string;
  type: 'government' | 'emergency' | 'support';
}

// Crop Consultant Types
export interface CropCombination {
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

export interface Consultant {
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

export interface ConsultationRequest {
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

export interface ConsultationForm {
  landSize: string;
  soilType: string;
  currentCrops: string[];
  goals: string[];
  preferredDate: string;
  additionalNotes: string;
}

// Weather Types
export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  pressure: number;
  visibility: number;
  uvIndex: number;
  lastUpdated: Date;
}

export interface WeatherForecast {
  date: string;
  day: string;
  temp: number;
  tempMin: number;
  tempMax: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  sunrise?: string;
  sunset?: string;
}

export interface WeatherAlert {
  id: string;
  title: string;
  description: string;
  severity: 'minor' | 'moderate' | 'severe' | 'extreme';
  startTime: Date;
  endTime: Date;
  areas: string[];
}

export interface WeatherApiResponse {
  current: WeatherData;
  forecast: WeatherForecast[];
  alerts: WeatherAlert[];
}

// Common Types
export type SchemeStatus = 'active' | 'upcoming' | 'closed';
export type ExchangeStatus = 'pending' | 'approved' | 'completed' | 'rejected';
export type ConsultationStatus = 'pending' | 'scheduled' | 'completed';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type ContactType = 'government' | 'emergency' | 'support';

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Form Types
export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
  subject: string;
}

export interface FeedbackForm {
  rating: number;
  comment: string;
  category: string;
  wouldRecommend: boolean;
}

// Notification Types
export interface NotificationSettings {
  sms: boolean;
  email: boolean;
  push: boolean;
  whatsapp: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

// IoT Types
export interface IoTDevice {
  id: string;
  name: string;
  type: IoTDeviceType;
  location: string;
  status: 'online' | 'offline' | 'maintenance';
  lastSeen: Date;
  batteryLevel?: number;
  firmwareVersion?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IoTSensor {
  id: string;
  deviceId: string;
  name: string;
  type: IoTSensorType;
  unit: string;
  minThreshold?: number;
  maxThreshold?: number;
  alertEnabled: boolean;
  calibrationOffset?: number;
  lastReading?: SensorReading;
}

export interface SensorReading {
  id: string;
  sensorId: string;
  value: number;
  timestamp: Date;
  quality: 'good' | 'moderate' | 'poor';
  metadata?: Record<string, any>;
}

export interface IoTAlert {
  id: string;
  deviceId: string;
  sensorId?: string;
  type: IoTAlertType;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  value?: number;
  threshold?: number;
  acknowledged: boolean;
  acknowledgedAt?: Date;
  acknowledgedBy?: string;
  createdAt: Date;
  resolvedAt?: Date;
}

export interface IoTAutomation {
  id: string;
  name: string;
  description: string;
  triggerType: 'sensor' | 'time' | 'manual';
  triggerCondition: AutomationCondition;
  actions: AutomationAction[];
  enabled: boolean;
  userId: string;
  createdAt: Date;
  lastExecuted?: Date;
}

export interface AutomationCondition {
  sensorId?: string;
  operator: '>' | '<' | '>=' | '<=' | '==' | '!=';
  value: number;
  timeWindow?: number; // minutes
  schedule?: string; // cron expression
}

export interface AutomationAction {
  type: 'irrigation' | 'notification' | 'alert' | 'device_control';
  targetId: string;
  parameters: Record<string, any>;
}

export interface IoTDashboard {
  id: string;
  name: string;
  userId: string;
  widgets: IoTWidget[];
  layout: 'grid' | 'list';
  refreshInterval: number; // seconds
  createdAt: Date;
}

export interface IoTWidget {
  id: string;
  type: IoTWidgetType;
  title: string;
  sensorIds: string[];
  config: Record<string, any>;
  position: { x: number; y: number; w: number; h: number };
}

export interface IoTDeviceConfig {
  id: string;
  deviceId: string;
  config: Record<string, any>;
  appliedAt: Date;
  appliedBy: string;
}

export interface IoTDataExport {
  id: string;
  userId: string;
  sensorIds: string[];
  dateRange: { start: Date; end: Date };
  format: 'csv' | 'json' | 'xlsx';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  downloadUrl?: string;
  createdAt: Date;
  completedAt?: Date;
}

// Enums
export type IoTDeviceType =
  | 'weather_station'
  | 'soil_sensor'
  | 'irrigation_controller'
  | 'crop_monitor'
  | 'drone'
  | 'tractor_tracker'
  | 'greenhouse_controller'
  | 'water_pump'
  | 'solar_monitor'
  | 'livestock_tracker';

export type IoTSensorType =
  | 'temperature'
  | 'humidity'
  | 'soil_moisture'
  | 'soil_ph'
  | 'soil_npk'
  | 'light_intensity'
  | 'wind_speed'
  | 'wind_direction'
  | 'rainfall'
  | 'pressure'
  | 'co2'
  | 'voc'
  | 'ndvi'
  | 'water_level'
  | 'flow_rate'
  | 'battery_voltage'
  | 'signal_strength';

export type IoTAlertType =
  | 'threshold_breached'
  | 'device_offline'
  | 'low_battery'
  | 'sensor_failure'
  | 'maintenance_required'
  | 'irrigation_needed'
  | 'pest_detection'
  | 'weather_warning'
  | 'system_error';

export type IoTWidgetType =
  | 'sensor_chart'
  | 'gauge'
  | 'status_card'
  | 'alert_list'
  | 'map'
  | 'trend_chart'
  | 'comparison_chart'
  | 'automation_status';

// IoT API Types
export interface IoTDeviceRegistration {
  name: string;
  type: IoTDeviceType;
  location: string;
  sensors: Omit<IoTSensor, 'id' | 'deviceId' | 'lastReading'>[];
}

export interface SensorDataBatch {
  deviceId: string;
  readings: Omit<SensorReading, 'id' | 'sensorId'>[];
  timestamp: Date;
}

export interface IoTCommand {
  deviceId: string;
  command: string;
  parameters: Record<string, any>;
  scheduledFor?: Date;
}

export interface IoTStats {
  totalDevices: number;
  onlineDevices: number;
  totalSensors: number;
  activeAlerts: number;
  dataPointsToday: number;
  uptime: number; // percentage
}