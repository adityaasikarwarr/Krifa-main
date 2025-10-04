import { useState, useEffect, useCallback } from "react";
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
  Zap,
  Play,
  Pause,
  Settings,
  Clock,
  Activity,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Eye,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { IoTAutomation, IoTDevice, IoTSensor, AutomationAction, AutomationCondition } from "@/lib/types";

interface AutomationTemplate {
  id: string;
  name: string;
  description: string;
  triggerType: 'sensor' | 'time' | 'manual';
  category: string;
  icon: React.ComponentType<{ className?: string }>;
}

const IoTAutomations = () => {
  const [automations, setAutomations] = useState<IoTAutomation[]>([]);
  const [devices, setDevices] = useState<IoTDevice[]>([]);
  const [sensors, setSensors] = useState<IoTSensor[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedAutomation, setSelectedAutomation] = useState<IoTAutomation | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isTemplateDialogOpen, setIsTemplateDialogOpen] = useState(false);

  const [newAutomation, setNewAutomation] = useState({
    name: '',
    description: '',
    triggerType: 'sensor' as 'sensor' | 'time' | 'manual',
    triggerCondition: {
      sensorId: '',
      operator: '>' as '>' | '<' | '>=' | '<=' | '==' | '!=',
      value: 0,
      timeWindow: 5
    },
    actions: [] as AutomationAction[],
    enabled: true
  });

  const { toast } = useToast();

  const loadDevices = useCallback(async () => {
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
  }, []);

  const loadAutomations = useCallback(async () => {
    try {
      const response = await fetch('/api/iot/automations', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAutomations(data.data || []);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load automations",
        variant: "destructive"
      });
    }
  }, []);

  useEffect(() => {
    loadAutomations();
    loadDevices();
    // Set up real-time updates
    const interval = setInterval(loadAutomations, 30000);
    return () => clearInterval(interval);
  }, [loadAutomations, loadDevices]);

  const createAutomation = async () => {
    if (!newAutomation.name || !newAutomation.triggerCondition.sensorId) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch('/api/iot/automations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        },
        body: JSON.stringify(newAutomation)
      });

      if (response.ok) {
        const data = await response.json();
        setAutomations(prev => [...prev, data.data]);

        toast({
          title: "Success",
          description: "Automation created successfully"
        });

        setIsCreateDialogOpen(false);
        resetNewAutomation();
      } else {
        throw new Error('Failed to create automation');
      }

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create automation",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAutomation = async (automationId: string) => {
    try {
      const automation = automations.find(a => a.id === automationId);
      if (!automation) return;

      // In a real implementation, this would make an API call
      setAutomations(prev =>
        prev.map(a =>
          a.id === automationId ? { ...a, enabled: !a.enabled } : a
        )
      );

      toast({
        title: "Success",
        description: `Automation ${!automation.enabled ? 'enabled' : 'disabled'}`
      });

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to toggle automation",
        variant: "destructive"
      });
    }
  };

  const deleteAutomation = async (automationId: string) => {
    if (!confirm('Are you sure you want to delete this automation?')) return;

    try {
      // In a real implementation, this would make an API call
      setAutomations(prev => prev.filter(a => a.id !== automationId));

      toast({
        title: "Success",
        description: "Automation deleted successfully"
      });

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete automation",
        variant: "destructive"
      });
    }
  };

  const resetNewAutomation = () => {
    setNewAutomation({
      name: '',
      description: '',
      triggerType: 'sensor',
      triggerCondition: {
        sensorId: '',
        operator: '>',
        value: 0,
        timeWindow: 5
      },
      actions: [],
      enabled: true
    });
  };

  const addAction = () => {
    setNewAutomation(prev => ({
      ...prev,
      actions: [...prev.actions, {
        type: 'notification',
        targetId: '',
        parameters: {}
      }]
    }));
  };

  const updateAction = (index: number, action: AutomationAction) => {
    setNewAutomation(prev => ({
      ...prev,
      actions: prev.actions.map((a, i) => i === index ? action : a)
    }));
  };

  const removeAction = (index: number) => {
    setNewAutomation(prev => ({
      ...prev,
      actions: prev.actions.filter((_, i) => i !== index)
    }));
  };

  const automationTemplates: AutomationTemplate[] = [
    {
      id: 'irrigation-moisture',
      name: 'Smart Irrigation',
      description: 'Start irrigation when soil moisture drops below threshold',
      triggerType: 'sensor',
      category: 'Irrigation',
      icon: Droplets
    },
    {
      id: 'temperature-alert',
      name: 'Temperature Alert',
      description: 'Alert when temperature exceeds safe limits',
      triggerType: 'sensor',
      category: 'Monitoring',
      icon: Thermometer
    },
    {
      id: 'daily-report',
      name: 'Daily Report',
      description: 'Generate daily sensor data report',
      triggerType: 'time',
      category: 'Reporting',
      icon: Clock
    },
    {
      id: 'maintenance-reminder',
      name: 'Maintenance Reminder',
      description: 'Remind about device maintenance schedules',
      triggerType: 'time',
      category: 'Maintenance',
      icon: Settings
    }
  ];

  const applyTemplate = (template: AutomationTemplate) => {
    const automationData: Partial<typeof newAutomation> = {
      name: template.name,
      description: template.description,
      triggerType: template.triggerType as 'sensor' | 'time' | 'manual',
      enabled: true
    };

    // Set up template-specific defaults
    switch (template.id) {
      case 'irrigation-moisture':
        automationData.triggerCondition = {
          sensorId: '',
          operator: '<' as '>' | '<' | '>=' | '<=' | '==' | '!=',
          value: 25,
          timeWindow: 15
        };
        automationData.actions = [{
          type: 'irrigation',
          targetId: '',
          parameters: { duration: 30, zone: 'auto' }
        }];
        break;

      case 'temperature-alert':
        automationData.triggerCondition = {
          sensorId: '',
          operator: '>' as '>' | '<' | '>=' | '<=' | '==' | '!=',
          value: 35,
          timeWindow: 10
        };
        automationData.actions = [{
          type: 'notification',
          targetId: 'user',
          parameters: { message: 'High temperature detected', severity: 'high' }
        }];
        break;

      case 'daily-report':
        automationData.triggerCondition = {
          sensorId: '',
          operator: '==' as '>' | '<' | '>=' | '<=' | '==' | '!=',
          value: 0,
          timeWindow: 1440 // 24 hours
        };
        automationData.actions = [{
          type: 'notification',
          targetId: 'user',
          parameters: { message: 'Daily sensor report generated', type: 'report' }
        }];
        break;
    }

    setNewAutomation(prev => ({ ...prev, ...automationData }));
    setIsTemplateDialogOpen(false);
    setIsCreateDialogOpen(true);
  };

  const getTriggerIcon = (type: string) => {
    switch (type) {
      case 'sensor': return <Activity className="h-4 w-4" />;
      case 'time': return <Clock className="h-4 w-4" />;
      case 'manual': return <Play className="h-4 w-4" />;
      default: return <Zap className="h-4 w-4" />;
    }
  };

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'irrigation': return <Droplets className="h-4 w-4" />;
      case 'notification': return <AlertTriangle className="h-4 w-4" />;
      case 'device_control': return <Settings className="h-4 w-4" />;
      default: return <Zap className="h-4 w-4" />;
    }
  };

  const getOperatorSymbol = (operator: string) => {
    switch (operator) {
      case '>': return '>';
      case '<': return '<';
      case '>=': return '≥';
      case '<=': return '≤';
      case '==': return '=';
      case '!=': return '≠';
      default: return operator;
    }
  };

  const activeAutomations = automations.filter(a => a.enabled);
  const inactiveAutomations = automations.filter(a => !a.enabled);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">IoT Automations</h1>
          <p className="text-muted-foreground">Create and manage automated workflows for your IoT devices</p>
        </div>

  <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
          <Dialog open={isTemplateDialogOpen} onOpenChange={setIsTemplateDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Use Template
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Automation Templates</DialogTitle>
              </DialogHeader>

              <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                {automationTemplates.map(template => {
                  const IconComponent = template.icon;
                  return (
                    <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow"
                          onClick={() => applyTemplate(template)}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <IconComponent className="h-8 w-8 text-primary" />
                          <div>
                            <div className="font-medium">{template.name}</div>
                            <div className="text-sm text-muted-foreground">{template.description}</div>
                            <Badge variant="outline" className="mt-1">{template.category}</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Automation
              </Button>
            </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Automation</DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="autoName">Automation Name</Label>
                    <Input
                      id="autoName"
                      value={newAutomation.name}
                      onChange={(e) => setNewAutomation(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Smart Irrigation Control"
                    />
                  </div>

                  <div>
                    <Label htmlFor="triggerType">Trigger Type</Label>
                    <Select
                      value={newAutomation.triggerType}
                      onValueChange={(value: 'sensor' | 'time' | 'manual') => setNewAutomation(prev => ({ ...prev, triggerType: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sensor">Sensor Reading</SelectItem>
                        <SelectItem value="time">Time-based</SelectItem>
                        <SelectItem value="manual">Manual Trigger</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newAutomation.description}
                    onChange={(e) => setNewAutomation(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe what this automation does..."
                  />
                </div>

                {/* Trigger Condition */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Trigger Condition</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {newAutomation.triggerType === 'sensor' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <Label>Sensor</Label>
                          <Select
                            value={newAutomation.triggerCondition.sensorId}
                            onValueChange={(value) => setNewAutomation(prev => ({
                              ...prev,
                              triggerCondition: { ...prev.triggerCondition, sensorId: value }
                            }))}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select sensor" />
                            </SelectTrigger>
                            <SelectContent>
                              {sensors.map(sensor => (
                                <SelectItem key={sensor.id} value={sensor.id}>
                                  {sensor.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Operator</Label>
                          <Select
                            value={newAutomation.triggerCondition.operator}
                            onValueChange={(value: '>' | '<' | '>=' | '<=' | '==' | '!=') => setNewAutomation(prev => ({
                              ...prev,
                              triggerCondition: { ...prev.triggerCondition, operator: value }
                            }))}
                          >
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
                          <Label>Threshold Value</Label>
                          <Input
                            type="number"
                            value={newAutomation.triggerCondition.value}
                            onChange={(e) => setNewAutomation(prev => ({
                              ...prev,
                              triggerCondition: {
                                ...prev.triggerCondition,
                                value: parseFloat(e.target.value) || 0
                              }
                            }))}
                          />
                        </div>

                        <div>
                          <Label>Time Window (min)</Label>
                          <Input
                            type="number"
                            value={newAutomation.triggerCondition.timeWindow}
                            onChange={(e) => setNewAutomation(prev => ({
                              ...prev,
                              triggerCondition: {
                                ...prev.triggerCondition,
                                timeWindow: parseInt(e.target.value) || 5
                              }
                            }))}
                            min="1"
                            max="1440"
                          />
                        </div>
                      </div>
                    )}

                    {newAutomation.triggerType === 'time' && (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Schedule</Label>
                          <Input
                            type="text"
                            placeholder="e.g., 0 6 * * * (daily at 6 AM)"
                            onChange={(e) => setNewAutomation(prev => ({
                              ...prev,
                              triggerCondition: { ...prev.triggerCondition, schedule: e.target.value }
                            }))}
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Actions */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg">Actions</CardTitle>
                    <Button onClick={addAction} size="sm">
                      <Plus className="h-4 w-4 mr-1" />
                      Add Action
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {newAutomation.actions.map((action, index) => (
                      <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border rounded-lg">
                        <Select
                          value={action.type}
                          onValueChange={(value: 'irrigation' | 'notification' | 'alert' | 'device_control') => updateAction(index, { ...action, type: value })}
                        >
                          <SelectTrigger className="w-full sm:w-40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="irrigation">Start Irrigation</SelectItem>
                            <SelectItem value="notification">Send Notification</SelectItem>
                            <SelectItem value="device_control">Control Device</SelectItem>
                          </SelectContent>
                        </Select>

                        <div className="flex-1">
                          {action.type === 'irrigation' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <Input
                                placeholder="Duration (min)"
                                type="number"
                                onChange={(e) => updateAction(index, {
                                  ...action,
                                  parameters: { ...action.parameters, duration: parseInt(e.target.value) }
                                })}
                              />
                              <Input
                                placeholder="Zone"
                                onChange={(e) => updateAction(index, {
                                  ...action,
                                  parameters: { ...action.parameters, zone: e.target.value }
                                })}
                              />
                            </div>
                          )}

                          {action.type === 'notification' && (
                            <Input
                              placeholder="Notification message"
                              onChange={(e) => updateAction(index, {
                                ...action,
                                parameters: { ...action.parameters, message: e.target.value }
                              })}
                            />
                          )}
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeAction(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}

                    {newAutomation.actions.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        No actions defined. Add an action to complete the automation.
                      </div>
                    )}
                  </CardContent>
                </Card>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={createAutomation} disabled={isLoading}>
                    {isLoading ? "Creating..." : "Create Automation"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Automation Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Zap className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Automations</p>
                <p className="text-2xl font-bold">{automations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Play className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Active</p>
                <p className="text-2xl font-bold">{activeAutomations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Pause className="h-8 w-8 text-gray-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Inactive</p>
                <p className="text-2xl font-bold">{inactiveAutomations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Activity className="h-8 w-8 text-purple-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Triggers Today</p>
                <p className="text-2xl font-bold">
                  {automations.filter(a => a.lastExecuted &&
                    new Date(a.lastExecuted).toDateString() === new Date().toDateString()
                  ).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="space-y-4">
        <TabsList>
          <TabsTrigger value="active">Active Automations ({activeAutomations.length})</TabsTrigger>
          <TabsTrigger value="inactive">Inactive Automations ({inactiveAutomations.length})</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="history">Execution History</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeAutomations.length > 0 ? (
            activeAutomations.map(automation => (
              <Card key={automation.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        {getTriggerIcon(automation.triggerType)}
                        <div>
                          <h3 className="font-semibold">{automation.name}</h3>
                          <p className="text-sm text-muted-foreground">{automation.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Activity className="h-4 w-4" />
                          <span>Trigger: {automation.triggerType}</span>
                        </div>

                        {automation.triggerCondition && (
                          <div className="flex items-center gap-2">
                            <span>
                              {getOperatorSymbol(automation.triggerCondition.operator)}
                              {automation.triggerCondition.value}
                            </span>
                            {automation.triggerCondition.timeWindow && (
                              <span>for {automation.triggerCondition.timeWindow}min</span>
                            )}
                          </div>
                        )}

                        {automation.lastExecuted && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>Last executed: {new Date(automation.lastExecuted).toLocaleString()}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <div className="text-sm font-medium">Actions:</div>
                        <div className="flex flex-wrap gap-2">
                          {automation.actions.map((action, index) => (
                            <Badge key={index} variant="outline" className="flex items-center gap-1">
                              {getActionIcon(action.type)}
                              {action.type.replace('_', ' ')}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleAutomation(automation.id)}
                      >
                        <Pause className="h-4 w-4 mr-1" />
                        Disable
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteAutomation(automation.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Zap className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Active Automations</h3>
                <p className="text-muted-foreground text-center mb-4">
                  Create your first automation to get started
                </p>
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Automation
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="inactive" className="space-y-4">
          {inactiveAutomations.map(automation => (
            <Card key={automation.id} className="opacity-60">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <h3 className="font-semibold">{automation.name}</h3>
                    <p className="text-sm text-muted-foreground">{automation.description}</p>
                    <Badge variant="secondary">Inactive</Badge>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleAutomation(automation.id)}
                  >
                    <Play className="h-4 w-4 mr-1" />
                    Enable
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {automationTemplates.map(template => {
              const IconComponent = template.icon;
              return (
                <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => applyTemplate(template)}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <IconComponent className="h-10 w-10 text-primary" />
                      <div>
                        <h3 className="font-semibold">{template.name}</h3>
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                        <Badge variant="outline" className="mt-2">{template.category}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Alert>
            <Clock className="h-4 w-4" />
            <AlertDescription>
              Automation execution history will be displayed here, showing when automations were triggered, their results, and any errors.
            </AlertDescription>
          </Alert>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default IoTAutomations;