import React, { useState, useEffect, useCallback } from "react";
import { Cloud, CloudRain, Sun, Wind, Droplets, Thermometer, RefreshCw, AlertTriangle, Eye, Gauge } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { weatherService } from "@/lib/weather-api";
import { WeatherApiResponse, WeatherAlert } from "@/lib/types";

const WeatherWidget = () => {
  const [weatherData, setWeatherData] = useState<WeatherApiResponse | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [location, setLocation] = useState("Nashik");
  const [error, setError] = useState<string | null>(null);

  const refreshWeather = useCallback(async () => {
    setIsRefreshing(true);
    setError(null);
    try {
      const data = await weatherService.getWeatherData(location);
      setWeatherData(data);
    } catch (err) {
      setError("Failed to fetch weather data");
      console.error("Weather fetch error:", err);
    } finally {
      setIsRefreshing(false);
    }
  }, [location]);

  // Initial load
  useEffect(() => {
    refreshWeather();
  }, [refreshWeather]);

  // Auto-refresh every 15 minutes
  useEffect(() => {
    const interval = setInterval(refreshWeather, 900000);
    return () => clearInterval(interval);
  }, [refreshWeather]);

  if (!weatherData) {
    return (
      <Card className="bg-gradient-earth border-border shadow-soft">
        <CardContent className="p-6 text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2 text-primary" />
          <p className="text-sm text-muted-foreground">Loading weather data...</p>
        </CardContent>
      </Card>
    );
  }

  const current = weatherData.current;
  const forecast = weatherData.forecast.slice(0, 4); // Show next 4 days
  const alerts = weatherData.alerts || [];

  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('sunny') || lowerCondition.includes('clear')) return Sun;
    if (lowerCondition.includes('rain')) return CloudRain;
    if (lowerCondition.includes('cloud')) return Cloud;
    return Sun; // Default
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'extreme': return 'destructive';
      case 'severe': return 'destructive';
      case 'moderate': return 'secondary';
      case 'minor': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <Card className="bg-gradient-earth border-border shadow-soft">
      <CardHeader className="pb-2 md:pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base md:text-lg font-semibold text-foreground flex items-center space-x-2">
            <Cloud className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            <span>Weather Forecast</span>
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={refreshWeather} disabled={isRefreshing}>
            <RefreshCw className={`h-3 w-3 md:h-4 md:w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </Button>
        </div>
        <p className="text-xs md:text-sm text-muted-foreground">{current.location}</p>
        <p className="text-xs text-muted-foreground">
          Last updated: {current.lastUpdated.toLocaleTimeString()}
        </p>
        {error && (
          <p className="text-xs text-destructive mt-1">{error}</p>
        )}
      </CardHeader>

      <CardContent className="space-y-3 md:space-y-4">
        {/* Weather Alerts */}
        {alerts.length > 0 && (
          <div className="space-y-2">
            {alerts.slice(0, 2).map((alert: WeatherAlert) => (
              <div key={alert.id} className="flex items-start space-x-2 p-2 bg-destructive/10 rounded-lg border border-destructive/20">
                <AlertTriangle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-destructive">{alert.title}</p>
                  <p className="text-xs text-destructive/80">{alert.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Current Weather */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl md:text-3xl font-bold text-foreground">{current.temperature}°C</p>
            <p className="text-sm text-muted-foreground">{current.condition}</p>
          </div>
          {React.createElement(getWeatherIcon(current.condition), {
            className: "h-10 w-10 md:h-12 md:w-12 text-accent"
          })}
        </div>

        {/* Weather Details */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 pt-2 md:pt-3 border-t border-border">
          <div className="text-center">
            <Droplets className="h-3 w-3 md:h-4 md:w-4 text-primary mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="text-sm font-semibold text-foreground">{current.humidity}%</p>
          </div>
          <div className="text-center">
            <Wind className="h-3 w-3 md:h-4 md:w-4 text-primary mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Wind</p>
            <p className="text-sm font-semibold text-foreground">{current.windSpeed} km/h</p>
          </div>
          <div className="text-center">
            <Eye className="h-3 w-3 md:h-4 md:w-4 text-primary mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Visibility</p>
            <p className="text-sm font-semibold text-foreground">{current.visibility} km</p>
          </div>
          <div className="text-center">
            <Gauge className="h-3 w-3 md:h-4 md:w-4 text-primary mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Pressure</p>
            <p className="text-sm font-semibold text-foreground">{current.pressure} mb</p>
          </div>
        </div>

        {/* 4-Day Forecast */}
        <div className="space-y-2 pt-2 md:pt-3 border-t border-border">
          <p className="text-sm font-medium text-foreground">4-Day Forecast</p>
          <div className="grid grid-cols-4 gap-1 md:gap-2">
            {forecast.map((day, index) => {
              const IconComponent = getWeatherIcon(day.condition);
              return (
                <div key={index} className="text-center p-1 md:p-2 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground mb-1">{day.day}</p>
                  <IconComponent className="h-3 w-3 md:h-4 md:w-4 text-primary mx-auto mb-1" />
                  <p className="text-xs font-semibold text-foreground">{day.temp}°C</p>
                  <p className="text-xs text-muted-foreground">{day.rainfall > 0 ? `${day.rainfall}mm` : ''}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* UV Index & Additional Info */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center space-x-2">
            <Sun className="h-4 w-4 text-accent" />
            <span className="text-xs text-muted-foreground">UV Index:</span>
            <Badge variant="outline" className="text-xs">
              {current.uvIndex}
            </Badge>
          </div>
          <div className="text-xs text-muted-foreground">
            {current.rainfall > 0 && `Rainfall: ${current.rainfall}mm`}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WeatherWidget;