import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Recycle,
  Leaf,
  Truck,
  CheckCircle,
  AlertCircle,
  Plus,
  Minus,
  Package,
  MapPin,
  Phone,
  Mail
} from "lucide-react";
import { toast } from "sonner";

interface WasteType {
  id: string;
  name: string;
  description: string;
  pointsPerKg: number;
  icon: any;
}

interface PesticideType {
  id: string;
  name: string;
  description: string;
  pointsRequired: number;
  category: string;
  stock: number;
  icon: any;
}

interface ExchangeRequest {
  id: string;
  farmerName: string;
  wasteType: string;
  wasteQuantity: number;
  pesticideType: string;
  status: 'pending' | 'approved' | 'completed' | 'rejected';
  requestDate: string;
  pickupDate?: string;
  pointsEarned: number;
  pointsUsed: number;
}

const PesticideExchange = () => {
  const [selectedWaste, setSelectedWaste] = useState<string>("");
  const [wasteQuantity, setWasteQuantity] = useState<number>(0);
  const [selectedPesticide, setSelectedPesticide] = useState<string>("");
  const [farmerPoints, setFarmerPoints] = useState<number>(250); // Mock points
  const [showExchangeDialog, setShowExchangeDialog] = useState(false);
  const [pickupAddress, setPickupAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  const wasteTypes: WasteType[] = [
    {
      id: "crop-residue",
      name: "Crop Residue",
      description: "Rice straw, wheat stalks, maize husks, etc.",
      pointsPerKg: 5,
      icon: Leaf
    },
    {
      id: "fruit-waste",
      name: "Fruit & Vegetable Waste",
      description: "Rotten fruits, vegetable peels, stems",
      pointsPerKg: 8,
      icon: Recycle
    },
    {
      id: "animal-manure",
      name: "Animal Manure",
      description: "Cow dung, poultry waste, compost materials",
      pointsPerKg: 10,
      icon: Package
    },
    {
      id: "biodegradable-packaging",
      name: "Biodegradable Packaging",
      description: "Paper waste, natural fiber bags, compostable plastics",
      pointsPerKg: 3,
      icon: Recycle
    }
  ];

  const pesticideTypes: PesticideType[] = [
    {
      id: "organic-pesticide",
      name: "Organic Pesticide Mix",
      description: "Neem-based organic pesticide solution",
      pointsRequired: 50,
      category: "organic",
      stock: 25,
      icon: Leaf
    },
    {
      id: "bio-fungicide",
      name: "Bio-Fungicide",
      description: "Trichoderma-based fungicide",
      pointsRequired: 75,
      category: "biological",
      stock: 15,
      icon: Package
    },
    {
      id: "insect-repellent",
      name: "Natural Insect Repellent",
      description: "Essential oil-based insect repellent",
      pointsRequired: 40,
      category: "organic",
      stock: 30,
      icon: Leaf
    },
    {
      id: "soil-conditioner",
      name: "Microbial Soil Conditioner",
      description: "Beneficial bacteria for soil health",
      pointsRequired: 60,
      category: "biological",
      stock: 20,
      icon: Package
    }
  ];

  const exchangeHistory: ExchangeRequest[] = [
    {
      id: "EX001",
      farmerName: "Rajesh Kumar",
      wasteType: "Crop Residue",
      wasteQuantity: 50,
      pesticideType: "Organic Pesticide Mix",
      status: "completed",
      requestDate: "2024-09-10",
      pickupDate: "2024-09-12",
      pointsEarned: 250,
      pointsUsed: 50
    },
    {
      id: "EX002",
      farmerName: "Rajesh Kumar",
      wasteType: "Animal Manure",
      wasteQuantity: 20,
      pesticideType: "Bio-Fungicide",
      status: "approved",
      requestDate: "2024-09-14",
      pointsEarned: 200,
      pointsUsed: 75
    }
  ];

  const calculatePoints = (wasteType: string, quantity: number) => {
    const waste = wasteTypes.find(w => w.id === wasteType);
    return waste ? waste.pointsPerKg * quantity : 0;
  };

  const getSelectedPesticide = () => {
    return pesticideTypes.find(p => p.id === selectedPesticide);
  };

  const handleExchangeRequest = () => {
    const waste = wasteTypes.find(w => w.id === selectedWaste);
    const pesticide = getSelectedPesticide();

    if (!waste || !pesticide || !pickupAddress || !contactNumber) {
      toast.error("Please fill all required fields");
      return;
    }

    const pointsEarned = calculatePoints(selectedWaste, wasteQuantity);
    const totalPoints = farmerPoints + pointsEarned;

    if (totalPoints < pesticide.pointsRequired) {
      toast.error("Insufficient points for this exchange");
      return;
    }

    // Mock API call
    toast.success("Exchange request submitted successfully!");
    setShowExchangeDialog(false);
    setSelectedWaste("");
    setWasteQuantity(0);
    setSelectedPesticide("");
    setPickupAddress("");
    setContactNumber("");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="default" className="bg-green-500"><CheckCircle className="h-3 w-3 mr-1" />Completed</Badge>;
      case "approved":
        return <Badge variant="default" className="bg-blue-500"><CheckCircle className="h-3 w-3 mr-1" />Approved</Badge>;
      case "pending":
        return <Badge variant="secondary"><AlertCircle className="h-3 w-3 mr-1" />Pending</Badge>;
      case "rejected":
        return <Badge variant="destructive"><AlertCircle className="h-3 w-3 mr-1" />Rejected</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Pesticide Exchange</h1>
          <p className="text-muted-foreground">Exchange biodegradable waste for eco-friendly pesticides</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Your Points</p>
          <p className="text-2xl font-bold text-primary">{farmerPoints}</p>
        </div>
      </div>

      {/* Points Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{farmerPoints}</div>
              <div className="text-sm text-muted-foreground">Available Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">15</div>
              <div className="text-sm text-muted-foreground">Exchanges This Month</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">85%</div>
              <div className="text-sm text-muted-foreground">Waste Recycled</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="exchange" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="exchange">Make Exchange</TabsTrigger>
          <TabsTrigger value="waste-types">Waste Types</TabsTrigger>
          <TabsTrigger value="history">Exchange History</TabsTrigger>
        </TabsList>

        <TabsContent value="exchange" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Waste Submission */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Recycle className="h-5 w-5" />
                  Submit Waste
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="waste-type">Waste Type</Label>
                  <Select value={selectedWaste} onValueChange={setSelectedWaste}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select waste type" />
                    </SelectTrigger>
                    <SelectContent>
                      {wasteTypes.map(waste => (
                        <SelectItem key={waste.id} value={waste.id}>
                          {waste.name} ({waste.pointsPerKg} points/kg)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity (kg)</Label>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setWasteQuantity(Math.max(0, wasteQuantity - 1))}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      id="quantity"
                      type="number"
                      value={wasteQuantity}
                      onChange={(e) => setWasteQuantity(Number(e.target.value))}
                      className="text-center"
                      min="0"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setWasteQuantity(wasteQuantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {selectedWaste && wasteQuantity > 0 && (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-800">
                      Points you'll earn: <span className="font-bold">{calculatePoints(selectedWaste, wasteQuantity)}</span>
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Pesticide Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Select Pesticide
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pesticide-type">Pesticide Type</Label>
                  <Select value={selectedPesticide} onValueChange={setSelectedPesticide}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select pesticide" />
                    </SelectTrigger>
                    <SelectContent>
                      {pesticideTypes.map(pesticide => (
                        <SelectItem key={pesticide.id} value={pesticide.id}>
                          {pesticide.name} ({pesticide.pointsRequired} points)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedPesticide && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      {getSelectedPesticide()?.description}
                    </p>
                    <p className="text-sm text-blue-800 mt-2">
                      Stock available: <span className="font-bold">{getSelectedPesticide()?.stock}</span>
                    </p>
                  </div>
                )}

                <Dialog open={showExchangeDialog} onOpenChange={setShowExchangeDialog}>
                  <DialogTrigger asChild>
                    <Button
                      className="w-full"
                      disabled={!selectedWaste || !selectedPesticide || wasteQuantity === 0}
                    >
                      Request Exchange
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Confirm Exchange Request</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-medium">Waste Type:</p>
                          <p>{wasteTypes.find(w => w.id === selectedWaste)?.name}</p>
                        </div>
                        <div>
                          <p className="font-medium">Quantity:</p>
                          <p>{wasteQuantity} kg</p>
                        </div>
                        <div>
                          <p className="font-medium">Pesticide:</p>
                          <p>{getSelectedPesticide()?.name}</p>
                        </div>
                        <div>
                          <p className="font-medium">Points Required:</p>
                          <p>{getSelectedPesticide()?.pointsRequired}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="pickup-address">Pickup Address</Label>
                        <Textarea
                          id="pickup-address"
                          value={pickupAddress}
                          onChange={(e) => setPickupAddress(e.target.value)}
                          placeholder="Enter your complete address for waste pickup"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="contact">Contact Number</Label>
                        <Input
                          id="contact"
                          value={contactNumber}
                          onChange={(e) => setContactNumber(e.target.value)}
                          placeholder="Enter your contact number"
                        />
                      </div>

                      <Button onClick={handleExchangeRequest} className="w-full">
                        Confirm Exchange
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="waste-types" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {wasteTypes.map(waste => {
              const IconComponent = waste.icon;
              return (
                <Card key={waste.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-green-100 rounded-lg">
                        <IconComponent className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{waste.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{waste.description}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <Badge variant="secondary">
                            {waste.pointsPerKg} points/kg
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Truck className="h-4 w-4 mr-2" />
                            Schedule Pickup
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Exchange History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {exchangeHistory.map(request => (
                  <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Package className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{request.pesticideType}</p>
                        <p className="text-sm text-muted-foreground">
                          {request.wasteQuantity}kg {request.wasteType} • {request.requestDate}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(request.status)}
                      <p className="text-sm text-muted-foreground mt-1">
                        +{request.pointsEarned} -{request.pointsUsed} points
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PesticideExchange;