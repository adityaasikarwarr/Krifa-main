import { TrendingUp, DollarSign, BarChart3, Calendar, Download, Target, Zap, AlertTriangle, CheckCircle, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Analytics = () => {
  const performanceData = {
    monthlyRevenue: [
      { month: "Jul", revenue: 185000, expenses: 125000, profit: 60000 },
      { month: "Aug", revenue: 225000, expenses: 135000, profit: 90000 },
      { month: "Sep", revenue: 195000, expenses: 140000, profit: 55000 },
      { month: "Oct", revenue: 275000, expenses: 155000, profit: 120000 },
      { month: "Nov", revenue: 320000, expenses: 165000, profit: 155000 },
      { month: "Dec", revenue: 380000, expenses: 175000, profit: 205000 }
    ],
    cropYields: [
      { crop: "Wheat", predicted: 4.2, actual: 4.5, efficiency: 107, risk: "low" },
      { crop: "Tomatoes", predicted: 12.5, actual: 11.8, efficiency: 94, risk: "medium" },
      { crop: "Cotton", predicted: 15.8, actual: 16.2, efficiency: 103, risk: "low" },
      { crop: "Onions", predicted: 8.2, actual: 7.9, efficiency: 96, risk: "high" }
    ],
    predictiveInsights: {
      nextQuarterRevenue: { min: 480000, max: 520000, confidence: 85 },
      weatherImpact: "Normal monsoon expected - positive for Kharif crops",
      marketOutlook: "Wheat prices expected to rise 8-12% by April",
      riskFactors: [
        { factor: "Heavy rainfall", probability: 30, impact: "high" },
        { factor: "Pest outbreak", probability: 15, impact: "medium" },
        { factor: "Market price volatility", probability: 60, impact: "medium" }
      ],
      optimizationOpportunities: [
        {
          title: "Irrigation Optimization",
          description: "Switch to drip irrigation could save 25% water and increase yield by 15%",
          potentialSavings: 45000,
          implementation: "3-6 months",
          priority: "high"
        },
        {
          title: "Crop Rotation Planning",
          description: "Implement 3-year crop rotation to improve soil health",
          potentialSavings: 30000,
          implementation: "Immediate",
          priority: "medium"
        },
        {
          title: "Precision Farming",
          description: "Use GPS-guided equipment for optimal seed and fertilizer placement",
          potentialSavings: 75000,
          implementation: "6-12 months",
          priority: "high"
        }
      ]
    },
    seasonalTrends: {
      currentSeason: "Rabi",
      progress: 65,
      weatherConditions: "Favorable",
      pestPressure: "Low",
      marketDemand: "High"
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive insights into your farming performance</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button variant="outline" size="sm" className="w-full sm:w-auto">
            <Calendar className="h-4 w-4 mr-2" />
            Last 6 Months
          </Button>
          <Button variant="outline" size="sm" className="w-full sm:w-auto">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-success/10 border-success/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-success">₹15.2L</p>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-xs text-success">+24% vs last period</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">₹8.9L</p>
                <p className="text-sm text-muted-foreground">Total Expenses</p>
                <p className="text-xs text-primary">+12% vs last period</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-accent/10 border-accent/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-accent-foreground">70%</p>
                <p className="text-sm text-muted-foreground">Profit Margin</p>
                <p className="text-xs text-success">+8% vs last period</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-destructive/10 border-destructive/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-destructive/20 rounded-full flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-destructive">8%</p>
                <p className="text-sm text-muted-foreground">Crop Loss</p>
                <p className="text-xs text-destructive">-3% vs last period</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="crops">Crops</TabsTrigger>
          <TabsTrigger value="predictions">Predictions</TabsTrigger>
          <TabsTrigger value="risks">Risk Analysis</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
        </TabsList>

                <TabsContent value="overview" className="space-y-6">
          {/* Seasonal Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>Season Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">{performanceData.seasonalTrends.currentSeason} Season</span>
                      <span className="text-sm text-muted-foreground">{performanceData.seasonalTrends.progress}%</span>
                    </div>
                    <Progress value={performanceData.seasonalTrends.progress} className="h-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Weather</p>
                      <Badge variant="outline" className="text-success">{performanceData.seasonalTrends.weatherConditions}</Badge>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Pest Pressure</p>
                      <Badge variant="outline">{performanceData.seasonalTrends.pestPressure}</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <span>Performance Score</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="text-4xl font-bold text-primary">87%</div>
                  <p className="text-sm text-muted-foreground">Overall Farm Performance</p>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Yield</p>
                      <p className="font-medium text-success">92%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Quality</p>
                      <p className="font-medium text-success">85%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Efficiency</p>
                      <p className="font-medium text-warning">78%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span>Key Metrics</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Avg Yield Efficiency</span>
                    <span className="text-sm font-medium text-success">100%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Cost per kg</span>
                    <span className="text-sm font-medium">₹12.50</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Market Demand</span>
                    <Badge variant="outline" className="text-success">{performanceData.seasonalTrends.marketDemand}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Performers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {performanceData.cropYields
                    .filter(crop => crop.efficiency >= 100)
                    .map((crop, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                        <div>
                          <p className="font-medium text-success">{crop.crop}</p>
                          <p className="text-sm text-muted-foreground">{crop.actual} tonnes actual</p>
                        </div>
                        <Badge variant="default" className="text-success">
                          +{crop.efficiency - 100}%
                        </Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Areas for Improvement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {performanceData.cropYields
                    .filter(crop => crop.efficiency < 100)
                    .map((crop, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-destructive/10 rounded-lg">
                        <div>
                          <p className="font-medium text-destructive">{crop.crop}</p>
                          <p className="text-sm text-muted-foreground">{crop.actual} tonnes actual</p>
                        </div>
                        <Badge variant="destructive">
                          -{100 - crop.efficiency}%
                        </Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Revenue vs Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData.monthlyRevenue.map((data, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{data.month}</span>
                        <span className="text-sm text-success">₹{data.profit.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full relative"
                          style={{ width: `${(data.revenue / 400000) * 100}%` }}
                        >
                          <div 
                            className="bg-destructive h-2 rounded-full absolute top-0 left-0"
                            style={{ width: `${(data.expenses / data.revenue) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Revenue Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Crop Sales</span>
                    <span className="text-success font-bold">₹12.8L (84%)</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Government Subsidies</span>
                    <span className="text-success font-bold">₹1.2L (8%)</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Crop Loss Recovery</span>
                    <span className="text-success font-bold">₹0.8L (5%)</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Other Income</span>
                    <span className="text-success font-bold">₹0.4L (3%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="crops" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Crop Yield Performance</CardTitle>
              <p className="text-sm text-muted-foreground">Actual vs Predicted yields</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {performanceData.cropYields.map((crop, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium text-foreground">{crop.crop}</h4>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${
                        crop.efficiency >= 100 
                          ? 'bg-success/20 text-success' 
                          : 'bg-destructive/20 text-destructive'
                      }`}>
                        {crop.efficiency}% efficiency
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Predicted</p>
                        <p className="font-bold">{crop.predicted} tonnes</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Actual</p>
                        <p className="font-bold">{crop.actual} tonnes</p>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          crop.efficiency >= 100 ? 'bg-success' : 'bg-destructive'
                        }`}
                        style={{ width: `${Math.min(crop.efficiency, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Price Trends (6 months)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-success/10 rounded-lg">
                    <h4 className="font-medium text-success">Best Performing</h4>
                    <p className="text-sm text-muted-foreground">Onions: +45% price increase</p>
                  </div>
                  <div className="p-4 bg-destructive/10 rounded-lg">
                    <h4 className="font-medium text-destructive">Declining</h4>
                    <p className="text-sm text-muted-foreground">Tomatoes: -12% price decrease</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Market Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 border-l-4 border-primary bg-primary/5">
                    <p className="text-sm font-medium">Seasonal Demand</p>
                    <p className="text-xs text-muted-foreground">Winter vegetables showing strong demand</p>
                  </div>
                  <div className="p-3 border-l-4 border-accent bg-accent/5">
                    <p className="text-sm font-medium">Export Opportunity</p>
                    <p className="text-xs text-muted-foreground">Cotton exports up 20% this quarter</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="risks" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <span>Risk Assessment</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground">Potential risks and their impact on your farm</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {performanceData.predictiveInsights.riskFactors.map((risk, index) => (
                  <Alert key={index} className={`border-${
                    risk.impact === 'high' ? 'destructive' : 
                    risk.impact === 'medium' ? 'warning' : 'muted'
                  }/20`}>
                    <AlertTriangle className={`h-4 w-4 ${
                      risk.impact === 'high' ? 'text-destructive' : 
                      risk.impact === 'medium' ? 'text-warning' : 'text-muted-foreground'
                    }`} />
                    <AlertDescription className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{risk.factor}</span>
                        <div className="flex items-center space-x-2">
                          <Badge variant={
                            risk.impact === 'high' ? 'destructive' : 
                            risk.impact === 'medium' ? 'secondary' : 'outline'
                          }>
                            {risk.impact} impact
                          </Badge>
                          <span className="text-sm text-muted-foreground">{risk.probability}% probability</span>
                        </div>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            risk.impact === 'high' ? 'bg-destructive' : 
                            risk.impact === 'medium' ? 'bg-warning' : 'bg-muted-foreground'
                          }`}
                          style={{ width: `${risk.probability}%` }}
                        ></div>
                      </div>
                    </AlertDescription>
                  </Alert>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Risk Mitigation Strategies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 border-l-4 border-success bg-success/5">
                    <p className="text-sm font-medium">Diversify Crops</p>
                    <p className="text-xs text-muted-foreground">Reduce risk by planting multiple crop varieties</p>
                  </div>
                  <div className="p-3 border-l-4 border-primary bg-primary/5">
                    <p className="text-sm font-medium">Weather Insurance</p>
                    <p className="text-xs text-muted-foreground">Protect against weather-related losses</p>
                  </div>
                  <div className="p-3 border-l-4 border-accent bg-accent/5">
                    <p className="text-sm font-medium">Regular Monitoring</p>
                    <p className="text-xs text-muted-foreground">Early detection of issues reduces impact</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Risk Score by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Weather Risk</span>
                      <span className="text-sm font-medium">Medium</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Market Risk</span>
                      <span className="text-sm font-medium">High</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Pest Risk</span>
                      <span className="text-sm font-medium">Low</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {performanceData.predictiveInsights.optimizationOpportunities.map((opportunity, index) => (
              <Card key={index} className={`border-${
                opportunity.priority === 'high' ? 'success' : 
                opportunity.priority === 'medium' ? 'warning' : 'muted'
              }/20`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{opportunity.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{opportunity.description}</p>
                    </div>
                    <Badge variant={
                      opportunity.priority === 'high' ? 'default' : 
                      opportunity.priority === 'medium' ? 'secondary' : 'outline'
                    }>
                      {opportunity.priority}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Potential Savings</span>
                      <span className="text-lg font-bold text-success">₹{opportunity.potentialSavings.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Implementation Time</span>
                      <span className="text-sm font-medium">{opportunity.implementation}</span>
                    </div>
                    <Button className="w-full" variant="outline">
                      <Target className="h-4 w-4 mr-2" />
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-primary" />
                <span>AI Optimization Recommendations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>High Priority:</strong> Based on your current crop performance, switching to precision irrigation 
                    could increase your yield by 15-20% while reducing water usage by 25%.
                  </AlertDescription>
                </Alert>
                
                <Alert>
                  <TrendingUp className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Market Opportunity:</strong> Current market trends suggest planting more tomatoes 
                    as prices are expected to rise 12% in the next quarter.
                  </AlertDescription>
                </Alert>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Risk Mitigation:</strong> Consider crop insurance for your wheat fields given the 
                    predicted weather patterns for the next season.
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;