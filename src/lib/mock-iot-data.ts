// Mock IoT Data Services for Development and Testing

export interface MockIoTDevice {
  id: string;
  name: string;
  type: string;
  location: string;
  status: 'online' | 'offline' | 'maintenance';
  batteryLevel?: number;
  firmwareVersion?: string;
  sensors: MockIoTSensor[];
}

export interface MockIoTSensor {
  id: string;
  name: string;
  type: string;
  unit: string;
  minThreshold?: number;
  maxThreshold?: number;
  alertEnabled: boolean;
}

export interface MockSensorReading {
  sensorId: string;
  value: number;
  timestamp: Date;
  quality: 'good' | 'moderate' | 'poor';
}

// Mock Devices Data
export const mockDevices: MockIoTDevice[] = [
  {
    id: 'weather-station-1',
    name: 'North Field Weather Station',
    type: 'weather_station',
    location: 'North Field, Plot A',
    status: 'online',
    batteryLevel: 85,
    firmwareVersion: '2.1.0',
    sensors: [
      {
        id: 'temp-1',
        name: 'Air Temperature',
        type: 'temperature',
        unit: '°C',
        minThreshold: 5,
        maxThreshold: 40,
        alertEnabled: true
      },
      {
        id: 'humidity-1',
        name: 'Air Humidity',
        type: 'humidity',
        unit: '%',
        minThreshold: 30,
        maxThreshold: 90,
        alertEnabled: true
      },
      {
        id: 'wind-speed-1',
        name: 'Wind Speed',
        type: 'wind_speed',
        unit: 'km/h',
        maxThreshold: 50,
        alertEnabled: true
      },
      {
        id: 'rainfall-1',
        name: 'Rainfall',
        type: 'rainfall',
        unit: 'mm',
        maxThreshold: 100,
        alertEnabled: true
      }
    ]
  },
  {
    id: 'soil-sensor-1',
    name: 'Soil Sensor Cluster A',
    type: 'soil_sensor',
    location: 'South Field, Row 1-5',
    status: 'online',
    batteryLevel: 92,
    firmwareVersion: '1.8.2',
    sensors: [
      {
        id: 'soil-moisture-1',
        name: 'Soil Moisture',
        type: 'soil_moisture',
        unit: '%',
        minThreshold: 20,
        maxThreshold: 80,
        alertEnabled: true
      },
      {
        id: 'soil-ph-1',
        name: 'Soil pH',
        type: 'soil_ph',
        unit: 'pH',
        minThreshold: 5.5,
        maxThreshold: 7.5,
        alertEnabled: true
      },
      {
        id: 'soil-temp-1',
        name: 'Soil Temperature',
        type: 'temperature',
        unit: '°C',
        minThreshold: 10,
        maxThreshold: 35,
        alertEnabled: true
      }
    ]
  },
  {
    id: 'irrigation-controller-1',
    name: 'Smart Irrigation Controller',
    type: 'irrigation_controller',
    location: 'Irrigation Hub, Central',
    status: 'online',
    batteryLevel: 78,
    firmwareVersion: '3.0.1',
    sensors: [
      {
        id: 'water-flow-1',
        name: 'Water Flow Rate',
        type: 'flow_rate',
        unit: 'L/min',
        maxThreshold: 500,
        alertEnabled: true
      },
      {
        id: 'water-pressure-1',
        name: 'Water Pressure',
        type: 'pressure',
        unit: 'bar',
        minThreshold: 1.5,
        maxThreshold: 4.0,
        alertEnabled: true
      },
      {
        id: 'valve-status-1',
        name: 'Valve Status',
        type: 'battery_voltage',
        unit: 'V',
        minThreshold: 2.5,
        alertEnabled: true
      }
    ]
  },
  {
    id: 'crop-monitor-1',
    name: 'Crop Health Monitor',
    type: 'crop_monitor',
    location: 'Rice Field, Section B',
    status: 'maintenance',
    batteryLevel: 45,
    firmwareVersion: '1.5.0',
    sensors: [
      {
        id: 'ndvi-1',
        name: 'NDVI Index',
        type: 'ndvi',
        unit: 'index',
        minThreshold: 0.3,
        maxThreshold: 0.9,
        alertEnabled: true
      },
      {
        id: 'light-intensity-1',
        name: 'Light Intensity',
        type: 'light_intensity',
        unit: 'lux',
        minThreshold: 10000,
        alertEnabled: true
      }
    ]
  },
  {
    id: 'solar-monitor-1',
    name: 'Solar Panel Monitor',
    type: 'solar_monitor',
    location: 'Solar Farm, East Wing',
    status: 'offline',
    batteryLevel: 0,
    firmwareVersion: '2.2.0',
    sensors: [
      {
        id: 'solar-voltage-1',
        name: 'Solar Voltage',
        type: 'battery_voltage',
        unit: 'V',
        minThreshold: 10,
        alertEnabled: true
      },
      {
        id: 'solar-current-1',
        name: 'Solar Current',
        type: 'battery_voltage',
        unit: 'A',
        minThreshold: 5,
        alertEnabled: true
      }
    ]
  }
];

// Generate mock sensor readings
export const generateMockReadings = (sensor: MockIoTSensor): MockSensorReading => {
  const now = new Date();
  let value: number;

  // Generate realistic values based on sensor type
  switch (sensor.type) {
    case 'temperature':
      value = Math.random() * 35 + 5; // 5-40°C
      break;
    case 'humidity':
      value = Math.random() * 60 + 30; // 30-90%
      break;
    case 'soil_moisture':
      value = Math.random() * 60 + 20; // 20-80%
      break;
    case 'soil_ph':
      value = Math.random() * 2 + 5.5; // 5.5-7.5 pH
      break;
    case 'wind_speed':
      value = Math.random() * 30; // 0-30 km/h
      break;
    case 'rainfall':
      value = Math.random() * 20; // 0-20 mm
      break;
    case 'light_intensity':
      value = Math.random() * 50000 + 10000; // 10k-60k lux
      break;
    case 'ndvi':
      value = Math.random() * 0.6 + 0.3; // 0.3-0.9
      break;
    case 'flow_rate':
      value = Math.random() * 400 + 100; // 100-500 L/min
      break;
    case 'pressure':
      value = Math.random() * 2.5 + 1.5; // 1.5-4.0 bar
      break;
    case 'battery_voltage':
      value = Math.random() * 3 + 2; // 2-5V
      break;
    default:
      value = Math.random() * 100;
  }

  // Occasionally generate readings that trigger alerts
  if (Math.random() < 0.1) { // 10% chance
    if (sensor.minThreshold && Math.random() < 0.5) {
      value = sensor.minThreshold * (0.5 + Math.random() * 0.4); // Below threshold
    } else if (sensor.maxThreshold) {
      value = sensor.maxThreshold * (1.1 + Math.random() * 0.4); // Above threshold
    }
  }

  return {
    sensorId: sensor.id,
    value: Math.round(value * 100) / 100, // Round to 2 decimal places
    timestamp: now,
    quality: Math.random() > 0.9 ? 'poor' : Math.random() > 0.7 ? 'moderate' : 'good'
  };
};

// Mock alerts data
export const mockAlerts = [
  {
    id: 'alert-1',
    deviceId: 'soil-sensor-1',
    sensorId: 'soil-moisture-1',
    type: 'threshold_breached',
    severity: 'high' as const,
    title: 'Soil Moisture Critical',
    message: 'Soil moisture in South Field has dropped below 20%. Immediate irrigation recommended.',
    value: 15.2,
    threshold: 20,
    acknowledged: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
  },
  {
    id: 'alert-2',
    deviceId: 'weather-station-1',
    sensorId: 'temp-1',
    type: 'threshold_breached',
    severity: 'medium' as const,
    title: 'High Temperature Warning',
    message: 'Air temperature in North Field has exceeded 35°C. Monitor crops for heat stress.',
    value: 37.8,
    threshold: 35,
    acknowledged: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
  },
  {
    id: 'alert-3',
    deviceId: 'crop-monitor-1',
    sensorId: 'ndvi-1',
    type: 'maintenance_required',
    severity: 'low' as const,
    title: 'Device Maintenance Required',
    message: 'Crop Health Monitor battery is low (45%). Schedule maintenance soon.',
    acknowledged: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
  }
];

// Mock automations
export const mockAutomations = [
  {
    id: 'auto-1',
    name: 'Automatic Irrigation',
    description: 'Start irrigation when soil moisture drops below 25%',
    triggerType: 'sensor' as const,
    triggerCondition: {
      sensorId: 'soil-moisture-1',
      operator: '<' as const,
      value: 25,
      timeWindow: 15 // 15 minutes
    },
    actions: [
      {
        type: 'irrigation' as const,
        targetId: 'irrigation-controller-1',
        parameters: { duration: 30, zone: 'south-field' }
      },
      {
        type: 'notification' as const,
        targetId: 'user',
        parameters: { message: 'Automatic irrigation started due to low soil moisture' }
      }
    ],
    enabled: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 1 week ago
    lastExecuted: new Date(Date.now() - 1000 * 60 * 60 * 12) // 12 hours ago
  },
  {
    id: 'auto-2',
    name: 'Heat Stress Alert',
    description: 'Alert when temperature exceeds 35°C for more than 30 minutes',
    triggerType: 'sensor' as const,
    triggerCondition: {
      sensorId: 'temp-1',
      operator: '>' as const,
      value: 35,
      timeWindow: 30 // 30 minutes
    },
    actions: [
      {
        type: 'alert' as const,
        targetId: 'system',
        parameters: { severity: 'high', message: 'Heat stress conditions detected' }
      }
    ],
    enabled: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
    lastExecuted: new Date(Date.now() - 1000 * 60 * 60 * 2) // 2 hours ago
  }
];

// Utility functions for mock data
export const getMockDeviceById = (id: string): MockIoTDevice | undefined => {
  return mockDevices.find(device => device.id === id);
};

export const getMockSensorById = (id: string): MockIoTSensor | undefined => {
  for (const device of mockDevices) {
    const sensor = device.sensors.find(s => s.id === id);
    if (sensor) return sensor;
  }
  return undefined;
};

export const getAllMockSensors = (): MockIoTSensor[] => {
  return mockDevices.flatMap(device => device.sensors);
};

export const generateMockSensorDataBatch = () => {
  const allSensors = getAllMockSensors();
  const readings: MockSensorReading[] = [];

  allSensors.forEach(sensor => {
    // Generate 1-3 readings per sensor to simulate recent activity
    const numReadings = Math.floor(Math.random() * 3) + 1;
    for (let i = 0; i < numReadings; i++) {
      const reading = generateMockReadings(sensor);
      // Adjust timestamp to be within the last hour
      reading.timestamp = new Date(Date.now() - Math.random() * 60 * 60 * 1000);
      readings.push(reading);
    }
  });

  return readings;
};

// Simulate real-time data updates
export const startMockDataSimulation = (callback: (readings: MockSensorReading[]) => void) => {
  const interval = setInterval(() => {
    const readings = generateMockSensorDataBatch();
    callback(readings);
  }, 30000); // Update every 30 seconds

  return () => clearInterval(interval);
};