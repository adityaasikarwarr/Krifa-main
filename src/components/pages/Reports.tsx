import { useState } from "react";
import { FileText, Download, Calendar, TrendingUp, BarChart3, PieChart, Filter, Share, Edit, Trash2, Plus, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("last30days");
  const [selectedReportType, setSelectedReportType] = useState("all");
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [isCreateScheduleOpen, setIsCreateScheduleOpen] = useState(false);
  const [newSchedule, setNewSchedule] = useState({
    title: "",
    frequency: "Weekly",
    recipients: "",
    format: "PDF"
  });

  const reportData = {
    cropPerformance: {
      totalYield: 1250,
      yieldIncrease: 15.2,
      topCrop: "Wheat",
      avgYieldPerAcre: 45.8
    },
    financial: {
      totalRevenue: 87500,
      totalExpenses: 45200,
      netProfit: 42300,
      profitMargin: 48.3
    },
    soilHealth: {
      healthyFields: 3,
      totalFields: 4,
      avgPh: 6.5,
      improvementRate: 12.5
    },
    weather: {
      favorableDays: 28,
      totalDays: 30,
      rainfall: 125,
      temperature: 22.5
    }
  };

  const recentReports = [
    {
      id: 1,
      title: "Monthly Crop Performance Report",
      type: "Crop Analysis",
      date: "2025-01-15",
      status: "Generated",
      size: "2.4 MB"
    },
    {
      id: 2,
      title: "Financial Summary Q4 2024",
      type: "Financial",
      date: "2025-01-10",
      status: "Generated",
      size: "1.8 MB"
    },
    {
      id: 3,
      title: "Soil Health Assessment",
      type: "Soil Analysis",
      date: "2025-01-08",
      status: "Generated",
      size: "3.1 MB"
    },
    {
      id: 4,
      title: "Weather Impact Analysis",
      type: "Weather",
      date: "2025-01-05",
      status: "Generated",
      size: "1.5 MB"
    }
  ];

  const scheduledReports = [
    {
      id: 1,
      title: "Weekly Crop Update",
      frequency: "Weekly",
      nextRun: "2025-01-22",
      recipients: 3
    },
    {
      id: 2,
      title: "Monthly Financial Report",
      frequency: "Monthly",
      nextRun: "2025-02-01",
      recipients: 5
    },
    {
      id: 3,
      title: "Quarterly Soil Analysis",
      frequency: "Quarterly",
      nextRun: "2025-04-01",
      recipients: 2
    }
  ];

  const generateReport = async (type: string) => {
    setIsGeneratingReport(true);
    try {
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const reportName = `${type.replace(' ', '_')}_Report_${new Date().toISOString().split('T')[0]}`;
      
      // Add to recent reports
      const newReport = {
        id: recentReports.length + 1,
        title: `${type} Report - ${new Date().toLocaleDateString()}`,
        type: type === 'all' ? 'Comprehensive' : type.charAt(0).toUpperCase() + type.slice(1),
        date: new Date().toISOString().split('T')[0],
        status: "Generated",
        size: `${(Math.random() * 5 + 1).toFixed(1)} MB`
      };
      
      // In a real app, this would update the state
      toast.success(`${type} report generated successfully!`);
    } catch (error) {
      toast.error("Failed to generate report. Please try again.");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const downloadReport = async (reportId: number) => {
    try {
      // Simulate download
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Report downloaded successfully!");
    } catch (error) {
      toast.error("Failed to download report.");
    }
  };

  const shareReport = async (reportId: number) => {
    try {
      // Simulate sharing
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Report shared successfully!");
    } catch (error) {
      toast.error("Failed to share report.");
    }
  };

  const createScheduledReport = () => {
    if (!newSchedule.title || !newSchedule.recipients) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // In a real app, this would save to backend
    toast.success("Scheduled report created successfully!");
    setIsCreateScheduleOpen(false);
    setNewSchedule({
      title: "",
      frequency: "Weekly",
      recipients: "",
      format: "PDF"
    });
  };

  const deleteScheduledReport = (id: number) => {
    // In a real app, this would delete from backend
    toast.success("Scheduled report deleted successfully!");
  };

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Generate comprehensive reports and insights</p>
        </div>
        <div className="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2">
          <Button variant="outline" className="w-full sm:w-auto h-10 sm:h-9 touch-manipulation">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <Dialog open={isCreateScheduleOpen} onOpenChange={setIsCreateScheduleOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full sm:w-auto h-10 sm:h-9 touch-manipulation">
                <Plus className="h-4 w-4 mr-2" />
                Schedule Report
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[95vw] max-w-md mx-auto max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create Scheduled Report</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Report Title</Label>
                  <Input
                    id="title"
                    value={newSchedule.title}
                    onChange={(e) => setNewSchedule(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter report title"
                    className="h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select value={newSchedule.frequency} onValueChange={(value) => setNewSchedule(prev => ({ ...prev, frequency: value }))}>
                    <SelectTrigger className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Daily">Daily</SelectItem>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Quarterly">Quarterly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="recipients">Recipients (Email)</Label>
                  <Input
                    id="recipients"
                    value={newSchedule.recipients}
                    onChange={(e) => setNewSchedule(prev => ({ ...prev, recipients: e.target.value }))}
                    placeholder="Enter email addresses"
                    className="h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="format">Format</Label>
                  <Select value={newSchedule.format} onValueChange={(value) => setNewSchedule(prev => ({ ...prev, format: value }))}>
                    <SelectTrigger className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PDF">PDF</SelectItem>
                      <SelectItem value="Excel">Excel</SelectItem>
                      <SelectItem value="CSV">CSV</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col space-y-2 sm:flex-row sm:justify-end sm:space-y-0 sm:space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsCreateScheduleOpen(false)} className="w-full sm:w-auto h-10 touch-manipulation">
                    Cancel
                  </Button>
                  <Button onClick={createScheduledReport} className="w-full sm:w-auto h-10 touch-manipulation">
                    Create Schedule
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button onClick={() => generateReport(selectedReportType)} disabled={isGeneratingReport} className="w-full sm:w-auto h-10 sm:h-9 touch-manipulation">
            <FileText className="h-4 w-4 mr-2" />
            {isGeneratingReport ? "Generating..." : "Generate Report"}
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-success/20 rounded-full flex items-center justify-center flex-shrink-0">
                <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-success" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg sm:text-2xl font-bold text-success truncate">{reportData.cropPerformance.yieldIncrease}%</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Yield Increase</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg sm:text-2xl font-bold text-primary truncate">${reportData.financial.netProfit.toLocaleString()}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Net Profit</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <PieChart className="h-4 w-4 sm:h-5 sm:w-5 text-secondary-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg sm:text-2xl font-bold text-secondary-foreground truncate">{reportData.soilHealth.healthyFields}/{reportData.soilHealth.totalFields}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Healthy Fields</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-warning/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-warning-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg sm:text-2xl font-bold text-warning-foreground truncate">{reportData.weather.favorableDays}/{reportData.weather.totalDays}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Favorable Days</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Generation */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Generate New Report</CardTitle>
          <p className="text-sm text-muted-foreground">Create custom reports with specific parameters</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Report Type</label>
              <Select value={selectedReportType} onValueChange={setSelectedReportType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Reports</SelectItem>
                  <SelectItem value="crop">Crop Performance</SelectItem>
                  <SelectItem value="financial">Financial</SelectItem>
                  <SelectItem value="soil">Soil Health</SelectItem>
                  <SelectItem value="weather">Weather Analysis</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Time Period</label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last7days">Last 7 Days</SelectItem>
                  <SelectItem value="last30days">Last 30 Days</SelectItem>
                  <SelectItem value="last3months">Last 3 Months</SelectItem>
                  <SelectItem value="last6months">Last 6 Months</SelectItem>
                  <SelectItem value="lastyear">Last Year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Format</label>
              <Select defaultValue="pdf">
                <SelectTrigger>
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="excel">Excel</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={() => generateReport(selectedReportType)} disabled={isGeneratingReport} className="w-full h-10 sm:h-9 touch-manipulation">
                <FileText className="h-4 w-4 mr-2" />
                {isGeneratingReport ? "Generating..." : "Generate"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports Tabs */}
      <Tabs defaultValue="recent" className="space-y-4 sm:space-y-6">
        <TabsList className="grid w-full grid-cols-3 h-auto p-1">
          <TabsTrigger value="recent" className="text-xs sm:text-sm py-2 px-1 sm:px-3">Recent Reports</TabsTrigger>
          <TabsTrigger value="scheduled" className="text-xs sm:text-sm py-2 px-1 sm:px-3">Scheduled Reports</TabsTrigger>
          <TabsTrigger value="analytics" className="text-xs sm:text-sm py-2 px-1 sm:px-3">Analytics Dashboard</TabsTrigger>
        </TabsList>

        <TabsContent value="recent" className="space-y-4 sm:space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Generated Reports</CardTitle>
              <p className="text-sm text-muted-foreground">Your recently generated reports</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 sm:space-y-4">
                {recentReports.map((report) => (
                  <div key={report.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border rounded-lg space-y-3 sm:space-y-0">
                    <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-medium text-foreground text-sm sm:text-base truncate">{report.title}</h4>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                          <span className="truncate">{report.type}</span>
                          <span className="hidden sm:inline">•</span>
                          <span className="truncate">{new Date(report.date).toLocaleDateString()}</span>
                          <span className="hidden sm:inline">•</span>
                          <span className="truncate">{report.size}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <Badge variant="secondary" className="text-xs">{report.status}</Badge>
                      <div className="flex space-x-1 sm:space-x-2">
                        <Button variant="outline" size="sm" className="h-8 px-2 sm:px-3 touch-manipulation" onClick={() => downloadReport(report.id)}>
                          <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          <span className="hidden sm:inline">Download</span>
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 px-2 sm:px-3 touch-manipulation" onClick={() => shareReport(report.id)}>
                          <Share className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          <span className="hidden sm:inline">Share</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4 sm:space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Scheduled Reports</CardTitle>
              <p className="text-sm text-muted-foreground">Automated report generation</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 sm:space-y-4">
                {scheduledReports.map((report) => (
                  <div key={report.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border rounded-lg space-y-3 sm:space-y-0">
                    <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-secondary-foreground" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-medium text-foreground text-sm sm:text-base truncate">{report.title}</h4>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                          <span className="truncate">{report.frequency}</span>
                          <span className="hidden sm:inline">•</span>
                          <span className="truncate">Next: {new Date(report.nextRun).toLocaleDateString()}</span>
                          <span className="hidden sm:inline">•</span>
                          <span className="truncate">{report.recipients} recipients</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
                      <Button variant="outline" size="sm" className="h-8 px-2 sm:px-3 touch-manipulation">
                        <Edit className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                        <span className="hidden sm:inline">Edit</span>
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 px-2 sm:px-3 touch-manipulation">
                        <span className="hidden sm:inline">Pause</span>
                        <span className="sm:hidden">⏸️</span>
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 px-2 sm:px-3 touch-manipulation" onClick={() => deleteScheduledReport(report.id)}>
                        <Trash2 className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                        <span className="hidden sm:inline">Delete</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-6">
            {/* Crop Performance Chart */}
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Crop Performance Trends</CardTitle>
                <p className="text-sm text-muted-foreground">Yield and productivity over time</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                    <span className="text-sm font-medium">Total Yield</span>
                    <span className="text-xl sm:text-2xl font-bold text-success">{reportData.cropPerformance.totalYield} tons</span>
                  </div>
                  <Progress value={85} className="h-2 sm:h-3" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs sm:text-sm">Top Crop</p>
                      <p className="font-bold truncate">{reportData.cropPerformance.topCrop}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs sm:text-sm">Avg Yield/Acre</p>
                      <p className="font-bold truncate">{reportData.cropPerformance.avgYieldPerAcre} tons</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Financial Overview */}
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Financial Overview</CardTitle>
                <p className="text-sm text-muted-foreground">Revenue, expenses, and profitability</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Revenue</span>
                      <span className="font-bold text-success truncate">${reportData.financial.totalRevenue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Expenses</span>
                      <span className="font-bold text-destructive truncate">${reportData.financial.totalExpenses.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2 text-sm">
                      <span className="font-medium">Net Profit</span>
                      <span className="font-bold text-success truncate">${reportData.financial.netProfit.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Profit Margin</span>
                      <span className="font-bold">{reportData.financial.profitMargin}%</span>
                    </div>
                    <Progress value={reportData.financial.profitMargin} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Soil Health Summary */}
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Soil Health Summary</CardTitle>
                <p className="text-sm text-muted-foreground">Field health and improvement metrics</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                    <span className="text-sm font-medium">Healthy Fields</span>
                    <span className="text-xl sm:text-2xl font-bold text-success">{reportData.soilHealth.healthyFields}/{reportData.soilHealth.totalFields}</span>
                  </div>
                  <Progress value={(reportData.soilHealth.healthyFields / reportData.soilHealth.totalFields) * 100} className="h-2 sm:h-3" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs sm:text-sm">Average pH</p>
                      <p className="font-bold">{reportData.soilHealth.avgPh}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs sm:text-sm">Improvement Rate</p>
                      <p className="font-bold text-success">+{reportData.soilHealth.improvementRate}%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weather Impact */}
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Weather Impact Analysis</CardTitle>
                <p className="text-sm text-muted-foreground">Weather conditions and farming impact</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                    <span className="text-sm font-medium">Favorable Days</span>
                    <span className="text-xl sm:text-2xl font-bold text-success">{reportData.weather.favorableDays}/{reportData.weather.totalDays}</span>
                  </div>
                  <Progress value={(reportData.weather.favorableDays / reportData.weather.totalDays) * 100} className="h-2 sm:h-3" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs sm:text-sm">Total Rainfall</p>
                      <p className="font-bold">{reportData.weather.rainfall} mm</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs sm:text-sm">Avg Temperature</p>
                      <p className="font-bold">{reportData.weather.temperature}°C</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;
