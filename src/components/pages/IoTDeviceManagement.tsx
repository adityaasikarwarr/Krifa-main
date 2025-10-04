import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import {
  Plus,
  Wifi,
  WifiOff,
  Battery,
  Settings,
  Trash2,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Thermometer,
  Droplets,
  Sun,
  Wind,
  Eye
} from "lucide-react";
import { IoTDevice, IoTSensor, IoTDeviceType, IoTSensorType } from "@/lib/types";

const DEVICE_TYPES: { value: IoTDeviceType; label: string; icon: React.ComponentType<any> }[] = [
  { value: 'weather_station', label: 'Weather Station', icon: Sun },
  { value: 'soil_sensor', label: 'Soil Sensor', icon: Droplets },
  { value: 'irrigation_controller', label: 'Irrigation Controller', icon: Droplets },
  { value: 'crop_monitor', label: 'Crop Monitor', icon: Eye },
  { value: 'drone', label: 'Drone', icon: Activity },
  { value: 'tractor_tracker', label: 'Tractor Tracker', icon: Activity },
  { value: 'greenhouse_controller', label: 'Greenhouse Controller', icon: Thermometer },
  { value: 'water_pump', label: 'Water Pump', icon: Droplets },
  { value: 'solar_monitor', label: 'Solar Monitor', icon: Sun },
  { value: 'livestock_tracker', label: 'Livestock Tracker', icon: Activity }
];

const SENSOR_TYPES: { value: IoTSensorType; label: string; unit: string }[] = [
  { value: 'temperature', label: 'Temperature', unit: '°C' },
  { value: 'humidity', label: 'Humidity', unit: '%' },
  { value: 'soil_moisture', label: 'Soil Moisture', unit: '%' },
  { value: 'soil_ph', label: 'Soil pH', unit: 'pH' },
  { value: 'light_intensity', label: 'Light Intensity', unit: 'lux' },
  { value: 'wind_speed', label: 'Wind Speed', unit: 'km/h' },
  { value: 'rainfall', label: 'Rainfall', unit: 'mm' },
  { value: 'pressure', label: 'Pressure', unit: 'hPa' },
  { value: 'co2', label: 'CO2 Level', unit: 'ppm' },
  { value: 'battery_voltage', label: 'Battery Voltage', unit: 'V' }
];

const IoTDeviceManagement = () => {
  const [devices, setDevices] = useState<IoTDevice[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<IoTDevice | null>(null);
  const [sensors, setSensors] = useState<IoTSensor[]>([]);
  const [isRegisterDialogOpen, setIsRegisterDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [newDevice, setNewDevice] = useState({
    name: '',
    type: '' as IoTDeviceType,
    location: '',
    sensors: [] as { name: string; type: IoTSensorType; unit: string; minThreshold?: number; maxThreshold?: number }[]
  });

  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    try {
      const response = await fetch('/api/iot/devices', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setDevices(data.data || []);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load IoT devices",
        variant: "destructive"
      });
    }
  };

  const registerDevice = async () => {
    if (!newDevice.name || !newDevice.type || !newDevice.location) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/iot/devices', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        },
        body: JSON.stringify(newDevice)
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "IoT device registered successfully"
        });
        setIsRegisterDialogOpen(false);
        setNewDevice({ name: '', type: '' as IoTDeviceType, location: '', sensors: [] });
        loadDevices();
      } else {
        throw new Error('Failed to register device');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to register IoT device",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const deleteDevice = async (deviceId: string) => {
    if (!confirm('Are you sure you want to delete this device? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch(`/api/iot/devices/${deviceId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "IoT device deleted successfully"
        });
        loadDevices();
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete IoT device",
        variant: "destructive"
      });
    }
  };

  const loadDeviceSensors = async (deviceId: string) => {
    try {
      const response = await fetch(`/api/iot/devices/${deviceId}/sensors`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSensors(data.data || []);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load device sensors",
        variant: "destructive"
      });
    }
  };

  const getDeviceTypeInfo = (type: IoTDeviceType) => {
    return DEVICE_TYPES.find(dt => dt.value === type);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <Wifi className="h-4 w-4 text-green-500" />;
      case 'offline':
        return <WifiOff className="h-4 w-4 text-red-500" />;
      case 'maintenance':
        return <Settings className="h-4 w-4 text-yellow-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      online: 'default',
      offline: 'destructive',
      maintenance: 'secondary'
    } as const;

    return (
      <Badge variant={variants[status as keyof typeof variants] || 'secondary'}>
        {status}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">IoT Device Management</h1>
          <p className="text-muted-foreground">Manage your smart farming devices and sensors</p>
        </div>

        <Dialog open={isRegisterDialogOpen} onOpenChange={setIsRegisterDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Register Device
            </Button>
          </DialogTrigger>
          <DialogContent className="w-full max-w-2xl sm:max-w-3xl">
            <DialogHeader>
              <DialogTitle>Register New IoT Device</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="deviceName">Device Name</Label>
                  <Input
                    id="deviceName"
                    value={newDevice.name}
                    onChange={(e) => setNewDevice(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Field Weather Station 1"
                  />
                </div>

                <div>
                  <Label htmlFor="deviceType">Device Type</Label>
                  <Select value={newDevice.type} onValueChange={(value: IoTDeviceType) => setNewDevice(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select device type" />
                    </SelectTrigger>
                    <SelectContent>
                      {DEVICE_TYPES.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            <type.icon className="h-4 w-4" />
                            {type.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={newDevice.location}
                  onChange={(e) => setNewDevice(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="e.g., North Field, Plot A"
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsRegisterDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={registerDevice} disabled={isLoading}>
                  {isLoading ? "Registering..." : "Register Device"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="devices" className="space-y-4">
        <TabsList>
          <TabsTrigger value="devices">Devices</TabsTrigger>
          <TabsTrigger value="sensors">Sensors</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="devices" className="space-y-4">
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {devices.map(device => {
              const typeInfo = getDeviceTypeInfo(device.type);
              return (
                <Card key={device.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {typeInfo && <typeInfo.icon className="h-5 w-5" />}
                        <CardTitle className="text-lg">{device.name}</CardTitle>
                      </div>
                      {getStatusIcon(device.status)}
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(device.status)}
                      <span className="text-sm text-muted-foreground">{device.location}</span>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Type:</span>
                      <span className="font-medium">{typeInfo?.label}</span>
                    </div>

                    {device.batteryLevel && (
                      <div className="flex justify-between text-sm">
                        <span>Battery:</span>
                        <div className="flex items-center gap-1">
                          <Battery className="h-3 w-3" />
                          <span>{device.batteryLevel}%</span>
                        </div>
                      </div>
                    )}

                    {device.lastSeen && (
                      <div className="flex justify-between text-sm">
                        <span>Last Seen:</span>
                        <span>{new Date(device.lastSeen).toLocaleString()}</span>
                      </div>
                    )}

                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedDevice(device);
                          loadDeviceSensors(device.id);
                        }}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteDevice(device.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {devices.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Activity className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No IoT Devices</h3>
                <p className="text-muted-foreground text-center mb-4">
                  Register your first IoT device to start monitoring your farm
                </p>
                <Button onClick={() => setIsRegisterDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Register Device
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="sensors" className="space-y-4">
          {selectedDevice ? (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => setSelectedDevice(null)}>
                    ← Back to Devices
                  </Button>
                  <h2 className="text-xl font-semibold">{selectedDevice.name} - Sensors</h2>
                </div>
              </div>

              {/* Table for md+ screens */}
              <div className="hidden md:block">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Sensor Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Unit</TableHead>
                        <TableHead>Last Reading</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sensors.map(sensor => (
                        <TableRow key={sensor.id}>
                          <TableCell className="font-medium">{sensor.name}</TableCell>
                          <TableCell>{SENSOR_TYPES.find(st => st.value === sensor.type)?.label}</TableCell>
                          <TableCell>{sensor.unit}</TableCell>
                          <TableCell>
                            {sensor.lastReading ? (
                              <div>
                                <div className="font-medium">{sensor.lastReading.value} {sensor.unit}</div>
                                <div className="text-sm text-muted-foreground">
                                  {sensor.lastReading.timestamp ? new Date(sensor.lastReading.timestamp).toLocaleString() : String(sensor.lastReading.timestamp)}
                                </div>
                              </div>
                            ) : (
                              <span className="text-muted-foreground">No data</span>
                            )}
                          </TableCell>
                          <TableCell>
                            {sensor.alertEnabled ? (
                              <Badge variant="outline" className="text-green-600">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Active
                              </Badge>
                            ) : (
                              <Badge variant="secondary">Disabled</Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Mobile list for small screens */}
              <div className="space-y-3 md:hidden">
                {sensors.map(sensor => (
                  <Card key={sensor.id} className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-medium">{sensor.name}</div>
                        <div className="text-sm text-muted-foreground">{SENSOR_TYPES.find(st => st.value === sensor.type)?.label} • {sensor.unit}</div>
                        <div className="text-sm mt-2">
                          {sensor.lastReading ? (
                            <>
                              <div className="font-medium">{sensor.lastReading.value} {sensor.unit}</div>
                              <div className="text-sm text-muted-foreground">{sensor.lastReading.timestamp ? new Date(sensor.lastReading.timestamp).toLocaleString() : String(sensor.lastReading.timestamp)}</div>
                            </>
                          ) : (
                            <span className="text-muted-foreground">No data</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center">
                        {sensor.alertEnabled ? (
                          <Badge variant="outline" className="text-green-600">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Disabled</Badge>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Select a device to view its sensors
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              IoT alerts will be displayed here when sensor readings exceed thresholds
            </AlertDescription>
          </Alert>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default IoTDeviceManagement;