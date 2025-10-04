import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  Droplets,
  Play,
  Pause,
  Settings,
  Activity,
  Clock,
  Thermometer,
  Eye,
  Zap,
  AlertTriangle,
  CheckCircle,
  Timer
} from "lucide-react";

interface IrrigationZone {
  id: string;
  name: string;
  area: number; // in square meters
  cropType: string;
  soilType: string;
  currentMoisture: number;
  targetMoisture: number;
  isActive: boolean;
  lastWatered: Date | null;
  wateringSchedule: WateringSchedule[];
}

interface WateringSchedule {
  id: string;
  zoneId: string;
  startTime: string;
  duration: number; // minutes
  daysOfWeek: number[]; // 0-6, Sunday = 0
  enabled: boolean;
  conditions: IrrigationCondition[];
}

interface IrrigationCondition {
  sensorId: string;
  operator: '>' | '<' | '>=' | '<=';
  threshold: number;
  logic: 'AND' | 'OR';
}

interface IrrigationSession {
  id: string;
  zoneId: string;
  startTime: Date;
  endTime: Date | null;
  duration: number; // minutes
  waterUsed: number; // liters
  status: 'scheduled' | 'running' | 'completed' | 'cancelled';
  triggeredBy: 'manual' | 'schedule' | 'automation' | 'sensor';
}

const SmartIrrigationControl = () => {
  const [zones, setZones] = useState<IrrigationZone[]>([]);
  const [activeSessions, setActiveSessions] = useState<IrrigationSession[]>([]);
  const [selectedZone, setSelectedZone] = useState<IrrigationZone | null>(null);
  const [isScheduleDialogOpen, setIsScheduleDialogOpen] = useState(false);
  const [isManualDialogOpen, setIsManualDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [newSchedule, setNewSchedule] = useState({
    startTime: '06:00',
    duration: 30,
    daysOfWeek: [1, 3, 5], // Monday, Wednesday, Friday
    conditions: [] as IrrigationCondition[]
  });

  const [manualIrrigation, setManualIrrigation] = useState({
    zoneId: '',
    duration: 15,
    reason: ''
  });

  const { toast } = useToast();

  useEffect(() => {
    loadIrrigationData();
    // Set up real-time updates
    const interval = setInterval(loadIrrigationData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadIrrigationData = async () => {
    try {
      // In a real implementation, these would be API calls
      // For now, we'll use mock data
      const mockZones: IrrigationZone[] = [
        {
          id: 'zone-1',
          name: 'North Field - Rice Paddy',
          area: 2500,
          cropType: 'Rice',
          soilType: 'Clay Loam',
          currentMoisture: 65,
          targetMoisture: 75,
          isActive: true,
          lastWatered: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
          wateringSchedule: [
            {
              id: 'schedule-1',
              zoneId: 'zone-1',
              startTime: '06:00',
              duration: 45,
              daysOfWeek: [1, 3, 5],
              enabled: true,
              conditions: [
                {
                  sensorId: 'soil-moisture-1',
                  operator: '<',
                  threshold: 70,
                  logic: 'AND'
                }
              ]
            }
          ]
        },
        {
          id: 'zone-2',
          name: 'South Field - Wheat',
          area: 1800,
          cropType: 'Wheat',
          soilType: 'Sandy Loam',
          currentMoisture: 45,
          targetMoisture: 60,
          isActive: false,
          lastWatered: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
          wateringSchedule: [
            {
              id: 'schedule-2',
              zoneId: 'zone-2',
              startTime: '07:00',
              duration: 30,
              daysOfWeek: [2, 4, 6],
              enabled: true,
              conditions: [
                {
                  sensorId: 'soil-moisture-2',
                  operator: '<',
                  threshold: 55,
                  logic: 'AND'
                }
              ]
            }
          ]
        },
        {
          id: 'zone-3',
          name: 'East Orchard - Mango Trees',
          area: 1200,
          cropType: 'Mango',
          soilType: 'Loam',
          currentMoisture: 55,
          targetMoisture: 65,
          isActive: true,
          lastWatered: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
          wateringSchedule: [
            {
              id: 'schedule-3',
              zoneId: 'zone-3',
              startTime: '05:30',
              duration: 25,
              daysOfWeek: [0, 1, 2, 3, 4, 5, 6], // Daily
              enabled: true,
              conditions: [
                {
                  sensorId: 'soil-moisture-3',
                  operator: '<',
                  threshold: 60,
                  logic: 'AND'
                }
              ]
            }
          ]
        }
      ];

      const mockSessions: IrrigationSession[] = [
        {
          id: 'session-1',
          zoneId: 'zone-1',
          startTime: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
          endTime: null,
          duration: 45,
          waterUsed: 225, // 5 L/min * 45 min = 225 L
          status: 'running',
          triggeredBy: 'schedule'
        }
      ];

      setZones(mockZones);
      setActiveSessions(mockSessions);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load irrigation data",
        variant: "destructive"
      });
    }
  };

  const startIrrigation = async (zoneId: string, duration: number, reason?: string) => {
    try {
      setIsLoading(true);

      // In a real implementation, this would make an API call
      const newSession: IrrigationSession = {
        id: `session-${Date.now()}`,
        zoneId,
        startTime: new Date(),
        endTime: null,
        duration,
        waterUsed: 0,
        status: 'running',
        triggeredBy: reason ? 'manual' : 'automation'
      };

      setActiveSessions(prev => [...prev, newSession]);

      toast({
        title: "Irrigation Started",
        description: `Irrigation started for ${zones.find(z => z.id === zoneId)?.name}`
      });

      // Simulate irrigation completion
      setTimeout(() => {
        setActiveSessions(prev =>
          prev.map(session =>
            session.id === newSession.id
              ? { ...session, status: 'completed', endTime: new Date(), waterUsed: (duration * 5) } // 5 L/min
              : session
          )
        );

        // Update zone last watered time
        setZones(prev =>
          prev.map(zone =>
            zone.id === zoneId
              ? { ...zone, lastWatered: new Date() }
              : zone
          )
        );

        toast({
          title: "Irrigation Completed",
          description: `Irrigation completed for ${zones.find(z => z.id === zoneId)?.name}`
        });
      }, duration * 60 * 1000); // Convert minutes to milliseconds

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to start irrigation",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const stopIrrigation = async (sessionId: string) => {
    try {
      const session = activeSessions.find(s => s.id === sessionId);
      if (!session) return;

      const elapsed = Math.floor((Date.now() - session.startTime.getTime()) / (1000 * 60));
      const waterUsed = elapsed * 5; // 5 L/min

      setActiveSessions(prev =>
        prev.map(s =>
          s.id === sessionId
            ? { ...s, status: 'completed', endTime: new Date(), waterUsed, duration: elapsed }
            : s
        )
      );

      toast({
        title: "Irrigation Stopped",
        description: `Irrigation stopped for ${zones.find(z => z.id === session.zoneId)?.name}`
      });

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to stop irrigation",
        variant: "destructive"
      });
    }
  };

  const createSchedule = async () => {
    if (!selectedZone) return;

    try {
      setIsLoading(true);

      const schedule: WateringSchedule = {
        id: `schedule-${Date.now()}`,
        zoneId: selectedZone.id,
        startTime: newSchedule.startTime,
        duration: newSchedule.duration,
        daysOfWeek: newSchedule.daysOfWeek,
        enabled: true,
        conditions: newSchedule.conditions
      };

      setZones(prev =>
        prev.map(zone =>
          zone.id === selectedZone.id
            ? { ...zone, wateringSchedule: [...zone.wateringSchedule, schedule] }
            : zone
        )
      );

      toast({
        title: "Schedule Created",
        description: `Irrigation schedule created for ${selectedZone.name}`
      });

      setIsScheduleDialogOpen(false);
      setNewSchedule({
        startTime: '06:00',
        duration: 30,
        daysOfWeek: [1, 3, 5],
        conditions: []
      });

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create irrigation schedule",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getMoistureStatus = (current: number, target: number) => {
    const diff = target - current;
    if (diff > 10) return { status: 'dry', color: 'text-red-500', icon: AlertTriangle };
    if (diff > 5) return { status: 'low', color: 'text-yellow-500', icon: Clock };
    if (diff < -5) return { status: 'wet', color: 'text-blue-500', icon: Droplets };
    return { status: 'optimal', color: 'text-green-500', icon: CheckCircle };
  };

  const getDayName = (dayIndex: number) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[dayIndex];
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Smart Irrigation Control</h1>
          <p className="text-muted-foreground">Automated and manual irrigation management</p>
        </div>

        <div className="flex gap-2">
          <Dialog open={isManualDialogOpen} onOpenChange={setIsManualDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Play className="h-4 w-4 mr-2" />
                Manual Irrigation
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Manual Irrigation</DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="zone-select">Select Zone</Label>
                  <Select value={manualIrrigation.zoneId} onValueChange={(value) => setManualIrrigation(prev => ({ ...prev, zoneId: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose irrigation zone" />
                    </SelectTrigger>
                    <SelectContent>
                      {zones.map(zone => (
                        <SelectItem key={zone.id} value={zone.id}>
                          {zone.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={manualIrrigation.duration}
                    onChange={(e) => setManualIrrigation(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                    min="1"
                    max="120"
                  />
                </div>

                <div>
                  <Label htmlFor="reason">Reason (optional)</Label>
                  <Textarea
                    id="reason"
                    value={manualIrrigation.reason}
                    onChange={(e) => setManualIrrigation(prev => ({ ...prev, reason: e.target.value }))}
                    placeholder="Why are you starting manual irrigation?"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsManualDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      startIrrigation(manualIrrigation.zoneId, manualIrrigation.duration, manualIrrigation.reason);
                      setIsManualDialogOpen(false);
                    }}
                    disabled={!manualIrrigation.zoneId || isLoading}
                  >
                    {isLoading ? "Starting..." : "Start Irrigation"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Active Sessions */}
      {activeSessions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Active Irrigation Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeSessions.map(session => {
                const zone = zones.find(z => z.id === session.zoneId);
                const elapsed = Math.floor((Date.now() - session.startTime.getTime()) / (1000 * 60));
                const progress = (elapsed / session.duration) * 100;

                return (
                  <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Droplets className="h-5 w-5 text-blue-500" />
                        <div>
                          <div className="font-medium">{zone?.name}</div>
                          <div className="text-sm text-muted-foreground">
                            Started {session.startTime.toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-sm font-medium">{elapsed} / {session.duration} min</div>
                        <Progress value={Math.min(progress, 100)} className="w-24 h-2 mt-1" />
                      </div>

                      <Badge variant="outline" className="text-green-600">
                        {session.triggeredBy}
                      </Badge>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => stopIrrigation(session.id)}
                      >
                        <Pause className="h-3 w-3 mr-1" />
                        Stop
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="zones" className="space-y-4">
        <TabsList>
          <TabsTrigger value="zones">Irrigation Zones</TabsTrigger>
          <TabsTrigger value="schedules">Schedules</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="zones" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {zones.map(zone => {
              const moistureStatus = getMoistureStatus(zone.currentMoisture, zone.targetMoisture);
              const StatusIcon = moistureStatus.icon;
              const activeSession = activeSessions.find(s => s.zoneId === zone.id && s.status === 'running');

              return (
                <Card key={zone.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{zone.name}</CardTitle>
                      <div className="flex items-center gap-2">
                        <StatusIcon className={`h-4 w-4 ${moistureStatus.color}`} />
                        <Badge variant={zone.isActive ? "default" : "secondary"}>
                          {zone.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {zone.cropType} • {zone.area} m² • {zone.soilType}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Soil Moisture</span>
                        <span className={moistureStatus.color}>
                          {zone.currentMoisture}% / {zone.targetMoisture}%
                        </span>
                      </div>
                      <Progress
                        value={(zone.currentMoisture / zone.targetMoisture) * 100}
                        className="h-2"
                      />
                      <div className="text-xs text-muted-foreground mt-1 capitalize">
                        Status: {moistureStatus.status}
                      </div>
                    </div>

                    {zone.lastWatered && (
                      <div className="text-xs text-muted-foreground">
                        Last watered: {zone.lastWatered.toLocaleString()}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => startIrrigation(zone.id, 15)}
                        disabled={!!activeSession || !zone.isActive}
                      >
                        <Play className="h-3 w-3 mr-1" />
                        Quick Start
                      </Button>

                      <Dialog open={isScheduleDialogOpen && selectedZone?.id === zone.id} onOpenChange={(open) => {
                        setIsScheduleDialogOpen(open);
                        if (open) setSelectedZone(zone);
                      }}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Settings className="h-3 w-3 mr-1" />
                            Schedule
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Create Irrigation Schedule - {zone.name}</DialogTitle>
                          </DialogHeader>

                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="start-time">Start Time</Label>
                                <Input
                                  id="start-time"
                                  type="time"
                                  value={newSchedule.startTime}
                                  onChange={(e) => setNewSchedule(prev => ({ ...prev, startTime: e.target.value }))}
                                />
                              </div>

                              <div>
                                <Label htmlFor="duration">Duration (minutes)</Label>
                                <Input
                                  id="duration"
                                  type="number"
                                  value={newSchedule.duration}
                                  onChange={(e) => setNewSchedule(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                                  min="1"
                                  max="120"
                                />
                              </div>
                            </div>

                            <div>
                              <Label>Days of Week</Label>
                              <div className="flex gap-2 mt-2">
                                {[0, 1, 2, 3, 4, 5, 6].map(day => (
                                  <Button
                                    key={day}
                                    variant={newSchedule.daysOfWeek.includes(day) ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => {
                                      setNewSchedule(prev => ({
                                        ...prev,
                                        daysOfWeek: prev.daysOfWeek.includes(day)
                                          ? prev.daysOfWeek.filter(d => d !== day)
                                          : [...prev.daysOfWeek, day]
                                      }));
                                    }}
                                  >
                                    {getDayName(day)}
                                  </Button>
                                ))}
                              </div>
                            </div>

                            <div className="flex justify-end gap-2">
                              <Button variant="outline" onClick={() => setIsScheduleDialogOpen(false)}>
                                Cancel
                              </Button>
                              <Button onClick={createSchedule} disabled={isLoading}>
                                {isLoading ? "Creating..." : "Create Schedule"}
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="schedules" className="space-y-4">
          <div className="space-y-4">
            {zones.map(zone => (
              <Card key={zone.id}>
                <CardHeader>
                  <CardTitle>{zone.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  {zone.wateringSchedule.length > 0 ? (
                    <div className="space-y-3">
                      {zone.wateringSchedule.map(schedule => (
                        <div key={schedule.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Clock className="h-4 w-4" />
                            <div>
                              <div className="font-medium">
                                {schedule.startTime} • {schedule.duration} minutes
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {schedule.daysOfWeek.map(day => getDayName(day)).join(', ')}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Badge variant={schedule.enabled ? "default" : "secondary"}>
                              {schedule.enabled ? "Enabled" : "Disabled"}
                            </Badge>
                            <Switch
                              checked={schedule.enabled}
                              onCheckedChange={(enabled) => {
                                // Update schedule enabled status
                                setZones(prev =>
                                  prev.map(z =>
                                    z.id === zone.id
                                      ? {
                                          ...z,
                                          wateringSchedule: z.wateringSchedule.map(s =>
                                            s.id === schedule.id ? { ...s, enabled } : s
                                          )
                                        }
                                      : z
                                  )
                                );
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      No irrigation schedules configured
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Alert>
            <Timer className="h-4 w-4" />
            <AlertDescription>
              Irrigation history will be displayed here, showing past sessions, water usage, and efficiency metrics.
            </AlertDescription>
          </Alert>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SmartIrrigationControl;