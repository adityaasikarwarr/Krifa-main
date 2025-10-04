import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  Calculator,
  FileText,
  TrendingUp,
  Users,
  Calendar,
  DollarSign,
  Info
} from "lucide-react";
import { toast } from "sonner";

interface InsuranceClaim {
  id: string;
  crop: string;
  incident: string;
  date: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'paid';
  description: string;
}

interface InsurancePolicy {
  id: string;
  crop: string;
  area: number;
  premium: number;
  coverage: number;
  validity: string;
  status: 'active' | 'expired' | 'claimed';
}

const CropInsurance = () => {
  const [selectedTab, setSelectedTab] = useState("overview");

  const policies: InsurancePolicy[] = [
    {
      id: "POL001",
      crop: "Rice",
      area: 5.2,
      premium: 12500,
      coverage: 250000,
      validity: "2025-12-31",
      status: "active"
    },
    {
      id: "POL002",
      crop: "Wheat",
      area: 3.8,
      premium: 9500,
      coverage: 180000,
      validity: "2025-12-31",
      status: "active"
    }
  ];

  const claims: InsuranceClaim[] = [
    {
      id: "CLM001",
      crop: "Rice",
      incident: "Heavy Rainfall",
      date: "2024-08-15",
      amount: 45000,
      status: "approved",
      description: "Crop damage due to excessive rainfall and waterlogging"
    },
    {
      id: "CLM002",
      crop: "Wheat",
      incident: "Pest Attack",
      date: "2024-07-22",
      amount: 28000,
      status: "paid",
      description: "Significant pest damage affecting 40% of crop area"
    }
  ];

  const insuranceStats = {
    totalCoverage: 430000,
    totalPremium: 22000,
    claimsPaid: 73000,
    pendingClaims: 1,
    coverageRatio: 95.5
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge variant="default" className="bg-green-500">Active</Badge>;
      case "expired":
        return <Badge variant="secondary">Expired</Badge>;
      case "claimed":
        return <Badge variant="destructive">Claim Filed</Badge>;
      case "approved":
        return <Badge className="bg-blue-500">Approved</Badge>;
      case "paid":
        return <Badge className="bg-green-600">Paid</Badge>;
      case "pending":
        return <Badge variant="outline">Pending</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return null;
    }
  };

  const handleFileClaim = () => {
    toast.info("Claim filing feature will be available soon. Please contact your nearest CSC center.");
  };

  const handleRenewPolicy = () => {
    toast.info("Policy renewal feature will be available soon. Please visit your bank branch.");
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl">Crop Insurance Dashboard</CardTitle>
              <p className="text-sm text-muted-foreground">PMFBY - Pradhan Mantri Fasal Bima Yojana</p>
            </div>
          </div>
          <Button onClick={handleFileClaim} className="flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4" />
            <span>File New Claim</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-success/10 rounded-lg">
            <DollarSign className="h-6 w-6 text-success mx-auto mb-2" />
            <div className="text-2xl font-bold text-success">₹{insuranceStats.totalCoverage.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Total Coverage</div>
          </div>
          <div className="text-center p-4 bg-primary/10 rounded-lg">
            <TrendingUp className="h-6 w-6 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-primary">₹{insuranceStats.claimsPaid.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Claims Paid</div>
          </div>
          <div className="text-center p-4 bg-warning/10 rounded-lg">
            <Calendar className="h-6 w-6 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold text-warning">{insuranceStats.pendingClaims}</div>
            <div className="text-xs text-muted-foreground">Pending Claims</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Shield className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-600">{insuranceStats.coverageRatio}%</div>
            <div className="text-xs text-muted-foreground">Coverage Ratio</div>
          </div>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="policies">My Policies</TabsTrigger>
            <TabsTrigger value="claims">Claims History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Coverage Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Coverage Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Total Coverage</span>
                      <span className="font-medium">₹{insuranceStats.totalCoverage.toLocaleString()}</span>
                    </div>
                    <Progress value={95.5} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Premium Paid</span>
                      <span className="font-medium">₹{insuranceStats.totalPremium.toLocaleString()}</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div className="pt-2 border-t">
                    <div className="flex justify-between text-sm font-medium">
                      <span>Net Benefit</span>
                      <span className="text-success">₹{insuranceStats.claimsPaid.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    onClick={handleFileClaim}
                    className="w-full justify-start"
                    variant="outline"
                  >
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    File New Claim
                  </Button>
                  <Button
                    onClick={handleRenewPolicy}
                    className="w-full justify-start"
                    variant="outline"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Renew Policy
                  </Button>
                  <Button
                    onClick={() => window.open('https://pmfby.gov.in/', '_blank')}
                    className="w-full justify-start"
                    variant="outline"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Visit PMFBY Portal
                  </Button>
                  <Button
                    onClick={() => window.open('https://pmfby.gov.in/Documents/OperationalGuidelines.pdf', '_blank')}
                    className="w-full justify-start"
                    variant="outline"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Download Guidelines
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Risk Assessment */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Info className="h-5 w-5" />
                  <span>Risk Assessment</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <div className="text-sm font-medium text-green-800">Low Risk</div>
                    <div className="text-xs text-green-600">Weather conditions stable</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <AlertTriangle className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                    <div className="text-sm font-medium text-yellow-800">Medium Risk</div>
                    <div className="text-xs text-yellow-600">Monitor pest activity</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Info className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-sm font-medium text-blue-800">Info</div>
                    <div className="text-xs text-blue-600">Regular soil testing recommended</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="policies" className="space-y-4">
            <div className="space-y-4">
              {policies.map((policy) => (
                <Card key={policy.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{policy.crop} Insurance</h3>
                        <p className="text-sm text-muted-foreground">Policy ID: {policy.id}</p>
                      </div>
                      {getStatusBadge(policy.status)}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Area Covered</div>
                        <div className="font-medium">{policy.area} acres</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Premium</div>
                        <div className="font-medium">₹{policy.premium.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Coverage</div>
                        <div className="font-medium">₹{policy.coverage.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Valid Till</div>
                        <div className="font-medium">{new Date(policy.validity).toLocaleDateString()}</div>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Calculator className="h-4 w-4 mr-2" />
                        Calculate Premium
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="claims" className="space-y-4">
            <div className="space-y-4">
              {claims.map((claim) => (
                <Card key={claim.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold">{claim.crop} - {claim.incident}</h3>
                        <p className="text-sm text-muted-foreground">Claim ID: {claim.id}</p>
                      </div>
                      {getStatusBadge(claim.status)}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Incident Date</div>
                        <div className="font-medium">{new Date(claim.date).toLocaleDateString()}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Claim Amount</div>
                        <div className="font-medium">₹{claim.amount.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Status</div>
                        <div className="font-medium">{claim.status}</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-sm text-muted-foreground mb-2">Description</div>
                      <p className="text-sm">{claim.description}</p>
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        View Documents
                      </Button>
                      {claim.status === 'approved' && (
                        <Button size="sm">
                          <DollarSign className="h-4 w-4 mr-2" />
                          Track Payment
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default CropInsurance;