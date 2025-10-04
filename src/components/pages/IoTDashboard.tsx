import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  Activity,
  Wifi,
  WifiOff,
  Battery,
  AlertTriangle,
  TrendingUp,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Eye,
  Zap,
  CheckCircle,
  Clock
} from "lucide-react";
import { IoTDevice, IoTSensor, SensorReading, IoTAlert, IoTStats } from "@/lib/types";

interface SensorWidgetProps {
  sensor: IoTSensor;
  reading?: SensorReading;
}

const SensorWidget = ({ sensor, reading }: SensorWidgetProps) => {
  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'temperature': return <Thermometer className="h-5 w-5" />;
      case 'humidity': return <Droplets className="h-5 w-5" />;
      case 'soil_moisture': return <Droplets className="h-5 w-5" />;
      case 'wind_speed': return <Wind className="h-5 w-5" />;
      case 'light_intensity': return <Sun className="h-5 w-5" />;
      default: return <Activity className="h-5 w-5" />;
    }
  };

  const getStatusColor = () => {
    if (!reading) return 'text-gray-500';
    if (sensor.minThreshold && reading.value < sensor.minThreshold) return 'text-red-500';
    if (sensor.maxThreshold && reading.value > sensor.maxThreshold) return 'text-red-500';
    return 'text-green-500';
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            {getSensorIcon(sensor.type)}
            <span className="font-medium">{sensor.name}</span>
          </div>
          {sensor.alertEnabled && (
            <Badge variant="outline" className="text-xs">
              Alerts On
            </Badge>
          )}
        </div>

        <div className="space-y-2">
          {reading ? (
            <>
              <div className={`text-2xl font-bold ${getStatusColor()}`}>
                {reading.value.toFixed(1)} {sensor.unit}
              </div>
              <div className="text-xs text-muted-foreground">
                {reading.timestamp.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground">
                Quality: {reading.quality}
              </div>
            </>
          ) : (
            <div className="text-muted-foreground text-sm">
              No recent data
            </div>
          )}

          {(sensor.minThreshold || sensor.maxThreshold) && (
            <div className="space-y-1">
              {sensor.minThreshold && (
                <div className="flex justify-between text-xs">
                  <span>Min:</span>
                  <span>{sensor.minThreshold} {sensor.unit}</span>
                </div>
              )}
              {sensor.maxThreshold && (
                <div className="flex justify-between text-xs">
                  <span>Max:</span>
                  <span>{sensor.maxThreshold} {sensor.unit}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

const IoTDashboard = () => {
  const [devices, setDevices] = useState<IoTDevice[]>([]);
  const [sensors, setSensors] = useState<IoTSensor[]>([]);
  const [alerts, setAlerts] = useState<IoTAlert[]>([]);
  const [stats, setStats] = useState<IoTStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h');

  const { toast } = useToast();

  useEffect(() => {
    loadDashboardData();
    // Set up real-time updates (would use WebSocket in production)
    const interval = setInterval(loadDashboardData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, [selectedTimeRange]);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);

      // Load devices
      const devicesResponse = await fetch('/api/iot/devices', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (devicesResponse.ok) {
        const devicesData = await devicesResponse.json();
        setDevices(devicesData.data || []);

        // Load sensors for all devices
        const allSensors: IoTSensor[] = [];
        for (const device of devicesData.data || []) {
          const sensorsResponse = await fetch(`/api/iot/devices/${device.id}/sensors`, {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
            }
          });

          if (sensorsResponse.ok) {
            const sensorsData = await sensorsResponse.json();
            allSensors.push(...(sensorsData.data || []));
          }
        }
        setSensors(allSensors);
      }

      // Load alerts
      const alertsResponse = await fetch('/api/iot/alerts', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (alertsResponse.ok) {
        const alertsData = await alertsResponse.json();
        setAlerts(alertsData.data || []);
      }

      // Load stats
      const statsResponse = await fetch('/api/iot/stats', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData.data);
      }

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load IoT dashboard data",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const acknowledgeAlert = async (alertId: string) => {
    try {
      const response = await fetch(`/api/iot/alerts/${alertId}/acknowledge`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "Alert acknowledged"
        });
        loadDashboardData();
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to acknowledge alert",
        variant: "destructive"
      });
    }
  };

  const getDeviceStatusSummary = () => {
    const online = devices.filter(d => d.status === 'online').length;
    const offline = devices.filter(d => d.status === 'offline').length;
    const maintenance = devices.filter(d => d.status === 'maintenance').length;

    return { online, offline, maintenance, total: devices.length };
  };

  const statusSummary = getDeviceStatusSummary();

  if (isLoading && devices.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Activity className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading IoT Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">IoT Dashboard</h1>
          <p className="text-muted-foreground">Real-time monitoring of your smart farming devices</p>
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedTimeRange('1h')}
            className={selectedTimeRange === '1h' ? 'bg-primary text-primary-foreground' : ''}
          >
            1H
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedTimeRange('24h')}
            className={selectedTimeRange === '24h' ? 'bg-primary text-primary-foreground' : ''}
          >
            24H
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedTimeRange('7d')}
            className={selectedTimeRange === '7d' ? 'bg-primary text-primary-foreground' : ''}
          >
            7D
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      {stats && (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Activity className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Devices</p>
                  <p className="text-2xl font-bold">{stats.totalDevices}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Wifi className="h-8 w-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Online Devices</p>
                  <p className="text-2xl font-bold">{stats.onlineDevices}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Eye className="h-8 w-8 text-purple-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Sensors</p>
                  <p className="text-2xl font-bold">{stats.totalSensors}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-red-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Alerts</p>
                  <p className="text-2xl font-bold">{stats.activeAlerts}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Device Status */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Device Status Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Online</span>
                <span className="text-sm text-muted-foreground">{statusSummary.online}/{statusSummary.total}</span>
              </div>
              <Progress value={(statusSummary.online / statusSummary.total) * 100} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Uptime</span>
                <span className="text-sm text-muted-foreground">{stats?.uptime || 0}%</span>
              </div>
              <Progress value={stats?.uptime || 0} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Data Points Today</span>
                <span className="text-sm text-muted-foreground">{stats?.dataPointsToday || 0}</span>
              </div>
              <Progress value={Math.min((stats?.dataPointsToday || 0) / 1000 * 100, 100)} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="sensors" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sensors">Sensor Readings</TabsTrigger>
          <TabsTrigger value="devices">Device Status</TabsTrigger>
          <TabsTrigger value="alerts">Alerts ({alerts.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="sensors" className="space-y-4">
          {sensors.length > 0 ? (
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sensors.map(sensor => (
                <SensorWidget
                  key={sensor.id}
                  sensor={sensor}
                  reading={sensor.lastReading}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Activity className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Sensors Found</h3>
                <p className="text-muted-foreground text-center">
                  Register IoT devices and sensors to start monitoring your farm
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="devices" className="space-y-4">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {devices.map(device => (
              <Card key={device.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{device.name}</CardTitle>
                    {device.status === 'online' ? (
                      <Wifi className="h-5 w-5 text-green-500" />
                    ) : (
                      <WifiOff className="h-5 w-5 text-red-500" />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Status:</span>
                    <Badge variant={device.status === 'online' ? 'default' : 'destructive'}>
                      {device.status}
                    </Badge>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm">Location:</span>
                    <span className="text-sm font-medium">{device.location}</span>
                  </div>

                  {device.batteryLevel && (
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-sm">Battery:</span>
                        <span className="text-sm font-medium">{device.batteryLevel}%</span>
                      </div>
                      <Progress value={device.batteryLevel} className="h-2" />
                    </div>
                  )}

                  {device.lastSeen && (
                    <div className="flex justify-between">
                      <span className="text-sm">Last Seen:</span>
                      <span className="text-sm font-medium">
                        {new Date(device.lastSeen).toLocaleString()}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          {alerts.length > 0 ? (
            <div className="space-y-4">
              {alerts.map(alert => (
                <Alert key={alert.id} className={alert.acknowledged ? 'opacity-60' : ''}>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{alert.title}</div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {alert.message}
                      </div>
                      <div className="text-xs text-muted-foreground mt-2">
                        {alert.createdAt.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={
                        alert.severity === 'critical' ? 'destructive' :
                        alert.severity === 'high' ? 'destructive' :
                        alert.severity === 'medium' ? 'secondary' : 'outline'
                      }>
                        {alert.severity}
                      </Badge>
                      {!alert.acknowledged && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => acknowledgeAlert(alert.id)}
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Acknowledge
                        </Button>
                      )}
                    </div>
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="text-lg font-semibold mb-2">All Clear</h3>
                <p className="text-muted-foreground text-center">
                  No active alerts at this time
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default IoTDashboard;