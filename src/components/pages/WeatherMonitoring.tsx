import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  Wind,
  Droplets,
  Thermometer,
  Eye,
  Gauge,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  MapPin,
  Calendar,
  Clock
} from "lucide-react";
import { WeatherData, WeatherForecast, WeatherAlert } from "@/lib/types";

interface WeatherStation {
  id: string;
  name: string;
  location: string;
  latitude: number;
  longitude: number;
  isActive: boolean;
  lastUpdate: Date;
  sensors: {
    temperature: boolean;
    humidity: boolean;
    windSpeed: boolean;
    windDirection: boolean;
    rainfall: boolean;
    pressure: boolean;
    visibility: boolean;
    uvIndex: boolean;
  };
}

interface WeatherMetrics {
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  rainfall: number;
  pressure: number;
  visibility: number;
  uvIndex: number;
  condition: string;
  icon: string;
}

const WeatherMonitoring = () => {
  const [stations, setStations] = useState<WeatherStation[]>([]);
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<WeatherForecast[]>([]);
  const [alerts, setAlerts] = useState<WeatherAlert[]>([]);
  const [selectedStation, setSelectedStation] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [timeRange, setTimeRange] = useState('24h');

  const { toast } = useToast();

  useEffect(() => {
    loadWeatherStations();
    loadWeatherData();
    // Set up real-time updates
    const interval = setInterval(loadWeatherData, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, [selectedStation]);

  const loadWeatherStations = async () => {
    try {
      // Mock weather stations - in real app, this would come from API
      const mockStations: WeatherStation[] = [
        {
          id: 'station-1',
          name: 'North Field Station',
          location: 'North Field, Plot A',
          latitude: 28.6139,
          longitude: 77.2090,
          isActive: true,
          lastUpdate: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
          sensors: {
            temperature: true,
            humidity: true,
            windSpeed: true,
            windDirection: true,
            rainfall: true,
            pressure: true,
            visibility: true,
            uvIndex: true
          }
        },
        {
          id: 'station-2',
          name: 'South Field Station',
          location: 'South Field, Plot B',
          latitude: 28.6139,
          longitude: 77.2090,
          isActive: true,
          lastUpdate: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
          sensors: {
            temperature: true,
            humidity: true,
            windSpeed: true,
            windDirection: false,
            rainfall: true,
            pressure: true,
            visibility: false,
            uvIndex: false
          }
        },
        {
          id: 'station-3',
          name: 'Central Weather Hub',
          location: 'Farm Center',
          latitude: 28.6139,
          longitude: 77.2090,
          isActive: false,
          lastUpdate: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
          sensors: {
            temperature: true,
            humidity: true,
            windSpeed: true,
            windDirection: true,
            rainfall: true,
            pressure: true,
            visibility: true,
            uvIndex: true
          }
        }
      ];

      setStations(mockStations);
      if (!selectedStation && mockStations.length > 0) {
        setSelectedStation(mockStations[0].id);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load weather stations",
        variant: "destructive"
      });
    }
  };

  const loadWeatherData = async () => {
    if (!selectedStation) return;

    setIsLoading(true);
    try {
      // Mock weather data - in real app, this would integrate with weather APIs
      const mockCurrentWeather: WeatherData = {
        location: stations.find(s => s.id === selectedStation)?.location || 'Unknown',
        temperature: 28 + Math.random() * 10, // 28-38°C
        condition: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain'][Math.floor(Math.random() * 4)],
        humidity: 40 + Math.random() * 40, // 40-80%
        windSpeed: Math.random() * 15, // 0-15 km/h
        rainfall: Math.random() * 5, // 0-5 mm
        pressure: 1000 + Math.random() * 50, // 1000-1050 hPa
        visibility: 5 + Math.random() * 10, // 5-15 km
        uvIndex: Math.floor(Math.random() * 11), // 0-10
        lastUpdated: new Date()
      };

      const mockForecast: WeatherForecast[] = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() + i);

        return {
          date: date.toISOString().split('T')[0],
          day: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][date.getDay()],
          temp: 25 + Math.random() * 15,
          tempMin: 20 + Math.random() * 10,
          tempMax: 30 + Math.random() * 10,
          condition: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Thunderstorm'][Math.floor(Math.random() * 5)],
          icon: 'sun',
          humidity: 40 + Math.random() * 40,
          windSpeed: Math.random() * 20,
          rainfall: Math.random() * 10
        };
      });

      const mockAlerts: WeatherAlert[] = [
        {
          id: 'alert-1',
          title: 'High Temperature Warning',
          description: 'Temperatures expected to exceed 35°C tomorrow. Take precautions for heat-sensitive crops.',
          severity: 'moderate',
          startTime: new Date(Date.now() + 1000 * 60 * 60 * 24),
          endTime: new Date(Date.now() + 1000 * 60 * 60 * 48),
          areas: ['North Field', 'South Field']
        }
      ];

      setCurrentWeather(mockCurrentWeather);
      setForecast(mockForecast);
      setAlerts(mockAlerts);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load weather data",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
      case 'clear':
        return <Sun className="h-8 w-8 text-yellow-500" />;
      case 'partly cloudy':
        return <Cloud className="h-8 w-8 text-gray-500" />;
      case 'cloudy':
      case 'overcast':
        return <Cloud className="h-8 w-8 text-gray-600" />;
      case 'light rain':
      case 'rain':
        return <CloudRain className="h-8 w-8 text-blue-500" />;
      case 'snow':
        return <CloudSnow className="h-8 w-8 text-blue-200" />;
      default:
        return <Cloud className="h-8 w-8 text-gray-500" />;
    }
  };

  const getUVIndexColor = (uvIndex: number) => {
    if (uvIndex <= 2) return 'text-green-500';
    if (uvIndex <= 5) return 'text-yellow-500';
    if (uvIndex <= 7) return 'text-orange-500';
    if (uvIndex <= 10) return 'text-red-500';
    return 'text-purple-500';
  };

  const getUVIndexLabel = (uvIndex: number) => {
    if (uvIndex <= 2) return 'Low';
    if (uvIndex <= 5) return 'Moderate';
    if (uvIndex <= 7) return 'High';
    if (uvIndex <= 10) return 'Very High';
    return 'Extreme';
  };

  const getWindDirection = (degrees: number) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions[Math.round(degrees / 22.5) % 16];
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'minor': return 'border-yellow-500 bg-yellow-50';
      case 'moderate': return 'border-orange-500 bg-orange-50';
      case 'severe': return 'border-red-500 bg-red-50';
      case 'extreme': return 'border-purple-500 bg-purple-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  const selectedStationData = stations.find(s => s.id === selectedStation);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Weather Monitoring</h1>
          <p className="text-muted-foreground">Real-time weather data and forecasts for your farm</p>
        </div>

        <div className="flex gap-2">
          <Select value={selectedStation} onValueChange={setSelectedStation}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Select weather station" />
            </SelectTrigger>
            <SelectContent>
              {stations.map(station => (
                <SelectItem key={station.id} value={station.id}>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {station.name}
                    <Badge variant={station.isActive ? "default" : "secondary"} className="ml-2">
                      {station.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button onClick={loadWeatherData} disabled={isLoading}>
            {isLoading ? "Loading..." : "Refresh"}
          </Button>
        </div>
      </div>

      {/* Current Weather */}
      {currentWeather && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                {currentWeather.location}
              </CardTitle>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                Updated {currentWeather.lastUpdated.toLocaleTimeString()}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* Temperature */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Thermometer className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{currentWeather.temperature.toFixed(1)}°C</div>
                  <div className="text-sm text-muted-foreground">Temperature</div>
                </div>
              </div>

              {/* Humidity */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-cyan-100 rounded-full">
                  <Droplets className="h-6 w-6 text-cyan-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{currentWeather.humidity.toFixed(0)}%</div>
                  <div className="text-sm text-muted-foreground">Humidity</div>
                </div>
              </div>

              {/* Wind */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <Wind className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{currentWeather.windSpeed.toFixed(1)} km/h</div>
                  <div className="text-sm text-muted-foreground">Wind Speed</div>
                </div>
              </div>

              {/* Pressure */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 rounded-full">
                  <Gauge className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{currentWeather.pressure.toFixed(0)} hPa</div>
                  <div className="text-sm text-muted-foreground">Pressure</div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {/* Weather Condition */}
              <div className="flex items-center gap-3">
                {getWeatherIcon(currentWeather.condition)}
                <div>
                  <div className="font-medium">{currentWeather.condition}</div>
                  <div className="text-sm text-muted-foreground">Current Condition</div>
                </div>
              </div>

              {/* Rainfall */}
              <div className="flex items-center gap-3">
                <CloudRain className="h-6 w-6 text-blue-500" />
                <div>
                  <div className="font-medium">{currentWeather.rainfall.toFixed(1)} mm</div>
                  <div className="text-sm text-muted-foreground">Rainfall (24h)</div>
                </div>
              </div>

              {/* UV Index */}
              <div className="flex items-center gap-3">
                <Sun className={`h-6 w-6 ${getUVIndexColor(currentWeather.uvIndex)}`} />
                <div>
                  <div className="font-medium">{currentWeather.uvIndex}</div>
                  <div className="text-sm text-muted-foreground">{getUVIndexLabel(currentWeather.uvIndex)}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="forecast" className="space-y-4">
        <TabsList>
          <TabsTrigger value="forecast">7-Day Forecast</TabsTrigger>
          <TabsTrigger value="stations">Weather Stations</TabsTrigger>
          <TabsTrigger value="alerts">Weather Alerts ({alerts.length})</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="forecast" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7">
            {forecast.map((day, index) => (
              <Card key={day.date} className={index === 0 ? 'ring-2 ring-primary' : ''}>
                <CardContent className="p-4">
                  <div className="text-center space-y-2">
                    <div className="font-medium">{day.day}</div>
                    <div className="text-2xl">{getWeatherIcon(day.condition)}</div>
                    <div className="space-y-1">
                      <div className="text-lg font-bold">{day.temp.toFixed(0)}°C</div>
                      <div className="text-sm text-muted-foreground">
                        {day.tempMin.toFixed(0)}° / {day.tempMax.toFixed(0)}°
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">{day.condition}</div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>💧 {day.humidity.toFixed(0)}%</span>
                      <span>💨 {day.windSpeed.toFixed(0)} km/h</span>
                    </div>
                    {day.rainfall > 0 && (
                      <div className="text-xs text-blue-600">
                        🌧️ {day.rainfall.toFixed(1)} mm
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="stations" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stations.map(station => (
              <Card key={station.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{station.name}</CardTitle>
                    <Badge variant={station.isActive ? "default" : "secondary"}>
                      {station.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4" />
                    {station.location}
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4" />
                    Last update: {station.lastUpdate.toLocaleString()}
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium">Active Sensors:</div>
                    <div className="grid grid-cols-2 gap-1 text-xs">
                      {Object.entries(station.sensors).map(([sensor, active]) => (
                        active && (
                          <Badge key={sensor} variant="outline" className="justify-center">
                            {sensor.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </Badge>
                        )
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedStation(station.id)}
                      disabled={selectedStation === station.id}
                    >
                      {selectedStation === station.id ? "Selected" : "Select"}
                    </Button>
                    <Button variant="outline" size="sm">
                      Configure
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          {alerts.length > 0 ? (
            alerts.map(alert => (
              <Alert key={alert.id} className={getSeverityColor(alert.severity)}>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-2">
                    <div className="font-medium">{alert.title}</div>
                    <div className="text-sm">{alert.description}</div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>From: {alert.startTime.toLocaleString()}</span>
                      <span>To: {alert.endTime.toLocaleString()}</span>
                      <span>Areas: {alert.areas.join(', ')}</span>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
            ))
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Sun className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="text-lg font-semibold mb-2">All Clear</h3>
                <p className="text-muted-foreground text-center">
                  No weather alerts at this time
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Temperature Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Average (24h)</span>
                    <span className="font-medium">28.5°C</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">High</span>
                    <span className="font-medium text-red-500">32.1°C</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Low</span>
                    <span className="font-medium text-blue-500">24.8°C</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-sm">+2.1°C from yesterday</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Rainfall Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Today</span>
                    <span className="font-medium">2.3 mm</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">This Week</span>
                    <span className="font-medium">15.7 mm</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">This Month</span>
                    <span className="font-medium">67.2 mm</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CloudRain className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Light showers expected</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Weather Impact on Crops</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Rice Paddy - North Field</div>
                    <div className="text-sm text-muted-foreground">Optimal conditions maintained</div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Good</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Wheat Field - South</div>
                    <div className="text-sm text-muted-foreground">Monitor for heat stress</div>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">Caution</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">Mango Orchard - East</div>
                    <div className="text-sm text-muted-foreground">Adequate moisture levels</div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Good</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default WeatherMonitoring;