import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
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
  Info,
  Plus,
  Search,
  Filter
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
  documents?: string[];
}

interface InsurancePolicy {
  id: string;
  crop: string;
  area: number;
  premium: number;
  coverage: number;
  validity: string;
  status: 'active' | 'expired' | 'claimed';
  riskCategory: 'low' | 'medium' | 'high';
}

const CropInsurancePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedTab, setSelectedTab] = useState("policies");

  const policies: InsurancePolicy[] = [
    {
      id: "POL001",
      crop: "Rice",
      area: 5.2,
      premium: 12500,
      coverage: 250000,
      validity: "2025-12-31",
      status: "active",
      riskCategory: "medium"
    },
    {
      id: "POL002",
      crop: "Wheat",
      area: 3.8,
      premium: 9500,
      coverage: 180000,
      validity: "2025-12-31",
      status: "active",
      riskCategory: "low"
    },
    {
      id: "POL003",
      crop: "Cotton",
      area: 4.5,
      premium: 18000,
      coverage: 320000,
      validity: "2025-12-31",
      status: "claimed",
      riskCategory: "high"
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
      description: "Crop damage due to excessive rainfall and waterlogging affecting 35% of the insured area",
      documents: ["Damage Assessment Report", "Weather Report", "Field Photos"]
    },
    {
      id: "CLM002",
      crop: "Wheat",
      incident: "Pest Attack",
      date: "2024-07-22",
      amount: 28000,
      status: "paid",
      description: "Significant pest damage affecting 40% of crop area due to locust infestation",
      documents: ["Pest Assessment Report", "Field Inspection Report", "Payment Receipt"]
    },
    {
      id: "CLM003",
      crop: "Cotton",
      incident: "Drought",
      date: "2024-06-10",
      amount: 65000,
      status: "pending",
      description: "Crop failure due to prolonged drought conditions affecting 60% of the insured area",
      documents: ["Drought Assessment Report", "Weather Data", "Crop Loss Estimation"]
    }
  ];

  const insuranceStats = {
    totalPolicies: 3,
    activePolicies: 2,
    totalCoverage: 750000,
    totalPremium: 40000,
    claimsPaid: 73000,
    pendingClaims: 1,
    coverageRatio: 95.5,
    riskScore: 7.2
  };

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = policy.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || policy.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredClaims = claims.filter(claim => {
    const matchesSearch = claim.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.incident.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || claim.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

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

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "low":
        return <Badge variant="default" className="bg-green-500">Low Risk</Badge>;
      case "medium":
        return <Badge variant="default" className="bg-yellow-500">Medium Risk</Badge>;
      case "high":
        return <Badge variant="destructive">High Risk</Badge>;
      default:
        return null;
    }
  };

  const handleFileClaim = () => {
    toast.info("Claim filing feature will be available soon. Please contact your nearest CSC center.");
  };

  const handleNewPolicy = () => {
    toast.info("New policy application will be available soon. Please visit your bank branch.");
  };

  const handleCalculatePremium = () => {
    toast.info("Premium calculator will be available soon.");
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Crop Insurance</h1>
          <p className="text-sm md:text-base text-muted-foreground">Comprehensive crop insurance management under PMFBY</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button onClick={handleNewPolicy} className="flex items-center justify-center space-x-2 w-full sm:w-auto">
            <Plus className="h-4 w-4" />
            <span>New Policy</span>
          </Button>
          <Button onClick={handleFileClaim} variant="outline" className="flex items-center justify-center space-x-2 w-full sm:w-auto">
            <AlertTriangle className="h-4 w-4" />
            <span>File Claim</span>
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card>
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 md:p-3 bg-primary/10 rounded-lg">
                <Shield className="h-5 md:h-6 w-5 md:w-6 text-primary" />
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold">{insuranceStats.totalPolicies}</div>
                <div className="text-xs md:text-sm text-muted-foreground">Total Policies</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 md:p-3 bg-green-500/10 rounded-lg">
                <CheckCircle className="h-5 md:h-6 w-5 md:w-6 text-green-600" />
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold">{insuranceStats.activePolicies}</div>
                <div className="text-xs md:text-sm text-muted-foreground">Active Policies</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 md:p-3 bg-blue-500/10 rounded-lg">
                <DollarSign className="h-5 md:h-6 w-5 md:w-6 text-blue-600" />
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold">₹{(insuranceStats.totalCoverage / 100000).toFixed(1)}L</div>
                <div className="text-xs md:text-sm text-muted-foreground">Total Coverage</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 md:p-3 bg-orange-500/10 rounded-lg">
                <TrendingUp className="h-5 md:h-6 w-5 md:w-6 text-orange-600" />
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold">₹{(insuranceStats.claimsPaid / 1000).toFixed(0)}K</div>
                <div className="text-xs md:text-sm text-muted-foreground">Claims Paid</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4 md:p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search policies or claims..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="claimed">Claim Filed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full">
          <TabsTrigger value="policies" className="text-xs md:text-sm">My Policies</TabsTrigger>
          <TabsTrigger value="claims" className="text-xs md:text-sm">Claims History</TabsTrigger>
          <TabsTrigger value="calculator" className="text-xs md:text-sm">Premium Calculator</TabsTrigger>
          <TabsTrigger value="guidelines" className="text-xs md:text-sm">Guidelines</TabsTrigger>
        </TabsList>

        <TabsContent value="policies" className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:gap-6">
            {filteredPolicies.map((policy) => (
              <Card key={policy.id}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Shield className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{policy.crop} Insurance</CardTitle>
                        <p className="text-sm text-muted-foreground">Policy ID: {policy.id}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {getRiskBadge(policy.riskCategory)}
                      {getStatusBadge(policy.status)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Area Covered</div>
                      <div className="font-semibold">{policy.area} acres</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Premium Amount</div>
                      <div className="font-semibold">₹{policy.premium.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Coverage Amount</div>
                      <div className="font-semibold">₹{policy.coverage.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Valid Till</div>
                      <div className="font-semibold">{new Date(policy.validity).toLocaleDateString()}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Coverage Utilization</span>
                      <span>{Math.floor(Math.random() * 30 + 10)}%</span>
                    </div>
                    <Progress value={Math.floor(Math.random() * 30 + 10)} className="h-2" />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">
                      <FileText className="h-4 w-4 mr-2" />
                      View Policy
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">
                      <Calendar className="h-4 w-4 mr-2" />
                      Renew Policy
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Download Certificate
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="claims" className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:gap-6">
            {filteredClaims.map((claim) => (
              <Card key={claim.id}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-orange-500/10 rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{claim.crop} - {claim.incident}</CardTitle>
                        <p className="text-sm text-muted-foreground">Claim ID: {claim.id}</p>
                      </div>
                    </div>
                    {getStatusBadge(claim.status)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Incident Date</div>
                      <div className="font-semibold">{new Date(claim.date).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Claim Amount</div>
                      <div className="font-semibold text-green-600">₹{claim.amount.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Status</div>
                      <div className="font-semibold">{claim.status}</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-muted-foreground mb-2">Description</div>
                    <p className="text-sm">{claim.description}</p>
                  </div>

                  {claim.documents && (
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Submitted Documents</div>
                      <div className="flex flex-wrap gap-2">
                        {claim.documents.map((doc, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {doc}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">
                      <FileText className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    {claim.status === 'approved' && (
                      <Button size="sm" className="flex-1 sm:flex-none">
                        <DollarSign className="h-4 w-4 mr-2" />
                        Track Payment
                      </Button>
                    )}
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Download Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="calculator" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calculator className="h-5 w-5" />
                <span>Premium Calculator</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground">Calculate insurance premium for your crops</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Crop Type</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select crop" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rice">Rice</SelectItem>
                        <SelectItem value="wheat">Wheat</SelectItem>
                        <SelectItem value="cotton">Cotton</SelectItem>
                        <SelectItem value="maize">Maize</SelectItem>
                        <SelectItem value="soybean">Soybean</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Area (in acres)</label>
                    <Input type="number" placeholder="Enter area" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Sum Insured (₹)</label>
                    <Input type="number" placeholder="Enter sum insured" />
                  </div>
                </div>

                <div className="space-y-4">
                  <Card className="bg-muted/50">
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-3">Premium Calculation</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Base Premium:</span>
                          <span>₹0</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Risk Loading:</span>
                          <span>₹0</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Service Charges:</span>
                          <span>₹0</span>
                        </div>
                        <hr className="my-2" />
                        <div className="flex justify-between font-medium">
                          <span>Total Premium:</span>
                          <span>₹0</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Button onClick={handleCalculatePremium} className="w-full">
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate Premium
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="guidelines" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Info className="h-5 w-5" />
                  <span>Eligibility Criteria</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>All farmers growing notified crops</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Both loanee and non-loanee farmers</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Minimum 1 acre and maximum as per scheme</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Aadhaar linked bank account mandatory</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Covered Risks</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Natural calamities (drought, flood, cyclone)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Pest attacks and diseases</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Localized calamities (hailstorm, landslide)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Fire and lightning</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Claim Process</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-2 text-sm list-decimal list-inside">
                  <li>Report crop loss within 72 hours</li>
                  <li>Joint inspection by insurance company and state government</li>
                  <li>Submit claim form with required documents</li>
                  <li>Assessment of loss and claim settlement</li>
                  <li>Payment credited to bank account</li>
                </ol>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ExternalLink className="h-5 w-5" />
                  <span>Important Links</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => window.open('https://pmfby.gov.in/', '_blank')}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  PMFBY Official Website
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => window.open('https://pmfby.gov.in/Documents/OperationalGuidelines.pdf', '_blank')}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Operational Guidelines
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => window.open('https://pmfby.gov.in/Documents/ClaimForm.pdf', '_blank')}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Claim Form Download
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CropInsurancePage;