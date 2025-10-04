import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  Bell,
  BellOff,
  TrendingUp,
  Activity,
  Wifi,
  WifiOff,
  Battery,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Eye,
  Filter
} from "lucide-react";
import { IoTAlert, IoTDevice, IoTSensor } from "@/lib/types";

interface AlertRule {
  id: string;
  name: string;
  sensorId: string;
  deviceId: string;
  condition: {
    operator: '>' | '<' | '>=' | '<=' | '==' | '!=';
    threshold: number;
    duration?: number; // minutes
  };
  severity: 'low' | 'medium' | 'high' | 'critical';
  enabled: boolean;
  notificationMethods: string[];
  cooldownPeriod: number; // minutes
  lastTriggered?: Date;
}

const IoTAlerts = () => {
  const [alerts, setAlerts] = useState<IoTAlert[]>([]);
  const [alertRules, setAlertRules] = useState<AlertRule[]>([]);
  const [devices, setDevices] = useState<IoTDevice[]>([]);
  const [sensors, setSensors] = useState<IoTSensor[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [isRuleDialogOpen, setIsRuleDialogOpen] = useState(false);

  const [newRule, setNewRule] = useState({
    name: '',
    sensorId: '',
    deviceId: '',
    operator: '>' as const,
    threshold: 0,
    duration: 5,
    severity: 'medium' as const,
    notificationMethods: ['dashboard'],
    cooldownPeriod: 30
  });

  const { toast } = useToast();

  useEffect(() => {
    loadAlerts();
    loadDevices();
    loadAlertRules();
    // Set up real-time updates
    const interval = setInterval(loadAlerts, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadAlerts = async () => {
    try {
      const response = await fetch('/api/iot/alerts', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAlerts(data.data || []);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load alerts",
        variant: "destructive"
      });
    }
  };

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
      console.error('Failed to load devices:', error);
    }
  };

  const loadAlertRules = async () => {
    // In a real implementation, this would load from API
    // For now, we'll use mock data
    const mockRules: AlertRule[] = [
      {
        id: 'rule-1',
        name: 'High Temperature Alert',
        sensorId: 'temp-1',
        deviceId: 'weather-station-1',
        condition: { operator: '>', threshold: 35, duration: 10 },
        severity: 'high',
        enabled: true,
        notificationMethods: ['dashboard', 'email'],
        cooldownPeriod: 60,
        lastTriggered: new Date(Date.now() - 1000 * 60 * 120) // 2 hours ago
      },
      {
        id: 'rule-2',
        name: 'Low Soil Moisture',
        sensorId: 'soil-moisture-1',
        deviceId: 'soil-sensor-1',
        condition: { operator: '<', threshold: 25, duration: 15 },
        severity: 'medium',
        enabled: true,
        notificationMethods: ['dashboard', 'sms'],
        cooldownPeriod: 30
      },
      {
        id: 'rule-3',
        name: 'Device Offline',
        sensorId: '',
        deviceId: 'weather-station-1',
        condition: { operator: '==', threshold: 0, duration: 30 },
        severity: 'critical',
        enabled: true,
        notificationMethods: ['dashboard', 'email', 'sms'],
        cooldownPeriod: 15,
        lastTriggered: new Date(Date.now() - 1000 * 60 * 30) // 30 minutes ago
      }
    ];
    setAlertRules(mockRules);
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
        loadAlerts();
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to acknowledge alert",
        variant: "destructive"
      });
    }
  };

  const createAlertRule = async () => {
    if (!newRule.name || !newRule.sensorId || !newRule.deviceId) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsLoading(true);

      // In a real implementation, this would make an API call
      const rule: AlertRule = {
        id: `rule-${Date.now()}`,
        name: newRule.name,
        sensorId: newRule.sensorId,
        deviceId: newRule.deviceId,
        condition: {
          operator: newRule.operator,
          threshold: newRule.threshold,
          duration: newRule.duration
        },
        severity: newRule.severity,
        enabled: true,
        notificationMethods: newRule.notificationMethods,
        cooldownPeriod: newRule.cooldownPeriod
      };

      setAlertRules(prev => [...prev, rule]);

      toast({
        title: "Success",
        description: "Alert rule created successfully"
      });

      setIsRuleDialogOpen(false);
      setNewRule({
        name: '',
        sensorId: '',
        deviceId: '',
        operator: '>',
        threshold: 0,
        duration: 5,
        severity: 'medium',
        notificationMethods: ['dashboard'],
        cooldownPeriod: 30
      });

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create alert rule",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleRule = (ruleId: string) => {
    setAlertRules(prev =>
      prev.map(rule =>
        rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule
      )
    );
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'border-yellow-500 bg-yellow-50';
      case 'medium': return 'border-orange-500 bg-orange-50';
      case 'high': return 'border-red-500 bg-red-50';
      case 'critical': return 'border-purple-500 bg-purple-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  const getSeverityBadge = (severity: string) => {
    const variants = {
      low: 'secondary',
      medium: 'outline',
      high: 'destructive',
      critical: 'destructive'
    } as const;

    return (
      <Badge variant={variants[severity as keyof typeof variants] || 'secondary'}>
        {severity}
      </Badge>
    );
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'threshold_breached': return <TrendingUp className="h-4 w-4" />;
      case 'device_offline': return <WifiOff className="h-4 w-4" />;
      case 'low_battery': return <Battery className="h-4 w-4" />;
      case 'sensor_failure': return <Activity className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    if (selectedSeverity !== 'all' && alert.severity !== selectedSeverity) return false;
    if (selectedStatus !== 'all') {
      if (selectedStatus === 'acknowledged' && !alert.acknowledged) return false;
      if (selectedStatus === 'unacknowledged' && alert.acknowledged) return false;
    }
    return true;
  });

  const activeAlerts = alerts.filter(a => !a.acknowledged);
  const acknowledgedAlerts = alerts.filter(a => a.acknowledged);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">IoT Alerts & Notifications</h1>
          <p className="text-muted-foreground">Monitor and manage system alerts and notifications</p>
        </div>

        <div className="flex gap-2 mt-2 md:mt-0">
          <Dialog open={isRuleDialogOpen} onOpenChange={setIsRuleDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Settings className="h-4 w-4 mr-2" />
                Create Rule
              </Button>
            </DialogTrigger>
            <DialogContent className="w-full max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Alert Rule</DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ruleName">Rule Name</Label>
                    <Input
                      id="ruleName"
                      value={newRule.name}
                      onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., High Temperature Alert"
                    />
                  </div>

                  <div>
                    <Label htmlFor="device">Device</Label>
                    <Select value={newRule.deviceId} onValueChange={(value) => setNewRule(prev => ({ ...prev, deviceId: value, sensorId: '' }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select device" />
                      </SelectTrigger>
                      <SelectContent>
                        {devices.map(device => (
                          <SelectItem key={device.id} value={device.id}>
                            {device.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="sensor">Sensor</Label>
                    <Select value={newRule.sensorId} onValueChange={(value) => setNewRule(prev => ({ ...prev, sensorId: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select sensor" />
                      </SelectTrigger>
                      <SelectContent>
                        {sensors
                          .filter(sensor => !newRule.deviceId || sensor.deviceId === newRule.deviceId)
                          .map(sensor => (
                          <SelectItem key={sensor.id} value={sensor.id}>
                            {sensor.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="operator">Condition</Label>
                    <Select value={newRule.operator} onValueChange={(value: any) => setNewRule(prev => ({ ...prev, operator: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value=">">Greater than</SelectItem>
                        <SelectItem value="<">Less than</SelectItem>
                        <SelectItem value=">=">Greater or equal</SelectItem>
                        <SelectItem value="<=">Less or equal</SelectItem>
                        <SelectItem value="==">Equals</SelectItem>
                        <SelectItem value="!=">Not equals</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="threshold">Threshold</Label>
                    <Input
                      id="threshold"
                      type="number"
                      value={newRule.threshold}
                      onChange={(e) => setNewRule(prev => ({ ...prev, threshold: parseFloat(e.target.value) }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="duration">Duration (min)</Label>
                    <Input
                      id="duration"
                      type="number"
                      value={newRule.duration}
                      onChange={(e) => setNewRule(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                      min="1"
                      max="1440"
                    />
                  </div>

                  <div>
                    <Label htmlFor="severity">Severity</Label>
                    <Select value={newRule.severity} onValueChange={(value: any) => setNewRule(prev => ({ ...prev, severity: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="cooldown">Cooldown (min)</Label>
                    <Input
                      id="cooldown"
                      type="number"
                      value={newRule.cooldownPeriod}
                      onChange={(e) => setNewRule(prev => ({ ...prev, cooldownPeriod: parseInt(e.target.value) }))}
                      min="1"
                      max="1440"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsRuleDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={createAlertRule} disabled={isLoading}>
                    {isLoading ? "Creating..." : "Create Rule"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 text-red-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Active Alerts</p>
                <p className="text-2xl font-bold">{activeAlerts.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Acknowledged</p>
                <p className="text-2xl font-bold">{acknowledgedAlerts.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Settings className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Active Rules</p>
                <p className="text-2xl font-bold">{alertRules.filter(r => r.enabled).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-orange-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">This Hour</p>
                <p className="text-2xl font-bold">
                  {alerts.filter(a => {
                    const hourAgo = new Date(Date.now() - 1000 * 60 * 60);
                    return new Date(a.createdAt) > hourAgo;
                  }).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="alerts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="alerts">Active Alerts ({activeAlerts.length})</TabsTrigger>
          <TabsTrigger value="history">Alert History</TabsTrigger>
          <TabsTrigger value="rules">Alert Rules ({alertRules.length})</TabsTrigger>
          <TabsTrigger value="settings">Notification Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-4">
          <div className="flex gap-4 mb-4">
            <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="unacknowledged">Unacknowledged</SelectItem>
                <SelectItem value="acknowledged">Acknowledged</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filteredAlerts.length > 0 ? (
            <div className="space-y-4">
              {filteredAlerts.map(alert => (
                <Alert key={alert.id} className={`${getSeverityColor(alert.severity)} ${alert.acknowledged ? 'opacity-60' : ''}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      {getAlertIcon(alert.type)}
                      <div className="space-y-1">
                        <div className="font-medium">{alert.title}</div>
                        <div className="text-sm text-muted-foreground">{alert.message}</div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{new Date(alert.createdAt).toLocaleString()}</span>
                          {alert.value && <span>Value: {alert.value}</span>}
                          {alert.threshold && <span>Threshold: {alert.threshold}</span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {getSeverityBadge(alert.severity)}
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
                  </div>
                </Alert>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="text-lg font-semibold mb-2">All Clear</h3>
                <p className="text-muted-foreground text-center">
                  No alerts match your current filters
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Alert>
            <Clock className="h-4 w-4" />
            <AlertDescription>
              Alert history will be displayed here, showing past alerts, resolution times, and trends.
            </AlertDescription>
          </Alert>
        </TabsContent>

        <TabsContent value="rules" className="space-y-4">
          <div className="space-y-4">
            {alertRules.map(rule => (
              <Card key={rule.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="font-medium">{rule.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {rule.condition.operator} {rule.condition.threshold} for {rule.condition.duration}min
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>Cooldown: {rule.cooldownPeriod}min</span>
                        {rule.lastTriggered && (
                          <span>Last triggered: {rule.lastTriggered.toLocaleString()}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {getSeverityBadge(rule.severity)}
                      <div className="flex items-center gap-2">
                        <span className="text-sm">Enabled</span>
                        <Switch
                          checked={rule.enabled}
                          onCheckedChange={() => toggleRule(rule.id)}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Dashboard Notifications</div>
                    <div className="text-sm text-muted-foreground">Show alerts in the dashboard</div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Email Notifications</div>
                    <div className="text-sm text-muted-foreground">Receive alerts via email</div>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">SMS Notifications</div>
                    <div className="text-sm text-muted-foreground">Receive alerts via SMS</div>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Push Notifications</div>
                    <div className="text-sm text-muted-foreground">Receive push notifications</div>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default IoTAlerts;