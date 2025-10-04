import { WeatherData, WeatherForecast, WeatherAlert, WeatherApiResponse } from './types';

// Weather API configuration - using local API endpoints
const WEATHER_API_BASE_URL = '/api/weather';

// Fallback mock data for development
const mockWeatherData: WeatherApiResponse = {
  current: {
    location: 'Nashik, Maharashtra',
    temperature: 28,
    condition: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 12,
    rainfall: 2.5,
    pressure: 1013,
    visibility: 10,
    uvIndex: 6,
    lastUpdated: new Date()
  },
  forecast: [
    {
      date: new Date().toISOString().split('T')[0],
      day: 'Today',
      temp: 28,
      tempMin: 22,
      tempMax: 32,
      condition: 'Partly cloudy',
      icon: 'partly-cloudy',
      humidity: 65,
      windSpeed: 12,
      rainfall: 2.5
    },
    {
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      day: 'Tomorrow',
      temp: 26,
      tempMin: 20,
      tempMax: 30,
      condition: 'Cloudy',
      icon: 'cloudy',
      humidity: 70,
      windSpeed: 15,
      rainfall: 5.2
    },
    {
      date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
      day: 'Wed',
      temp: 24,
      tempMin: 18,
      tempMax: 28,
      condition: 'Rainy',
      icon: 'rainy',
      humidity: 80,
      windSpeed: 18,
      rainfall: 12.5
    },
    {
      date: new Date(Date.now() + 259200000).toISOString().split('T')[0],
      day: 'Thu',
      temp: 27,
      tempMin: 21,
      tempMax: 31,
      condition: 'Sunny',
      icon: 'sunny',
      humidity: 55,
      windSpeed: 10,
      rainfall: 0
    }
  ],
  alerts: []
};

class WeatherService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = WEATHER_API_BASE_URL;
  }

  // Get current weather and forecast for a location
  async getWeatherData(location: string = 'Nashik'): Promise<WeatherApiResponse> {
    try {
      // Fetch current weather from our local API
      const currentResponse = await fetch(
        `${this.baseUrl}/current?location=${encodeURIComponent(location)}`
      );

      if (!currentResponse.ok) {
        throw new Error(`Weather API error: ${currentResponse.status}`);
      }

      const currentData = await currentResponse.json();

      // Fetch forecast from our local API
      const forecastResponse = await fetch(
        `${this.baseUrl}/forecast?location=${encodeURIComponent(location)}&days=7`
      );

      if (!forecastResponse.ok) {
        throw new Error(`Forecast API error: ${forecastResponse.status}`);
      }

      const forecastData = await forecastResponse.json();

      // Fetch alerts from our local API
      const alertsResponse = await fetch(`${this.baseUrl}/alerts`);
      const alertsData = alertsResponse.ok ? await alertsResponse.json() : { data: [] };

      return {
        current: {
          location: currentData.data.location,
          temperature: Math.round(currentData.data.temperature),
          condition: currentData.data.condition,
          humidity: Math.round(currentData.data.humidity),
          windSpeed: Math.round(currentData.data.windSpeed),
          rainfall: currentData.data.rainfall || 0,
          pressure: Math.round(currentData.data.pressure),
          visibility: Math.round(currentData.data.visibility),
          uvIndex: currentData.data.uvIndex || 0,
          lastUpdated: new Date(currentData.data.lastUpdated)
        },
        forecast: forecastData.data.map((day: any) => ({
          date: day.date,
          day: day.day,
          temp: Math.round(day.temp),
          tempMin: Math.round(day.tempMin),
          tempMax: Math.round(day.tempMax),
          condition: day.condition,
          icon: day.icon || this.getWeatherIcon(day.condition),
          humidity: Math.round(day.humidity),
          windSpeed: Math.round(day.windSpeed),
          rainfall: day.rainfall || 0,
          chanceOfRain: day.chanceOfRain || 0
        })),
        alerts: alertsData.data.map((alert: any) => ({
          id: alert.id,
          title: alert.title,
          description: alert.description,
          severity: alert.severity,
          startTime: new Date(alert.startTime),
          endTime: new Date(alert.endTime),
          areas: alert.affectedAreas || []
        }))
      };
    } catch (error) {
      console.error('Weather API error:', error);
      // Return mock data as fallback
      return mockWeatherData;
    }
  }

  // Get weather alerts for a location
  async getWeatherAlerts(location: string = 'Nashik'): Promise<WeatherAlert[]> {
    try {
      const response = await fetch(`${this.baseUrl}/alerts`);

      if (!response.ok) {
        return [];
      }

      const data = await response.json();
      return data.data.map((alert: any) => ({
        id: alert.id,
        title: alert.title,
        description: alert.description,
        severity: alert.severity,
        startTime: new Date(alert.startTime),
        endTime: new Date(alert.endTime),
        areas: alert.affectedAreas || []
      }));
    } catch (error) {
      console.error('Weather alerts API error:', error);
      return [];
    }
  }

  // Get weather icon based on condition
  private getWeatherIcon(condition: string): string {
    const iconMap: { [key: string]: string } = {
      'sunny': 'sun',
      'clear': 'sun',
      'partly cloudy': 'cloud-sun',
      'cloudy': 'cloud',
      'overcast': 'cloud',
      'rain': 'cloud-rain',
      'light rain': 'cloud-rain',
      'moderate rain': 'cloud-rain',
      'heavy rain': 'cloud-showers-heavy',
      'thunderstorm': 'bolt',
      'snow': 'snowflake',
      'fog': 'smog',
      'mist': 'smog'
    };

    return iconMap[condition.toLowerCase()] || 'cloud';
  }

  // Get weather stations
  async getWeatherStations(): Promise<any[]> {
    try {
      const response = await fetch(`${this.baseUrl}/stations`);

      if (!response.ok) {
        return [];
      }

      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Weather stations API error:', error);
      return [];
    }
  }
}

export const weatherService = new WeatherService();
export default weatherService;