import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Package,
  Plus,
  Edit,
  Trash2,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  BarChart3,
  Search,
  Filter
} from "lucide-react";
import { toast } from "sonner";

interface InventoryItem {
  id: string;
  name: string;
  category: 'seeds' | 'fertilizers' | 'pesticides' | 'equipment' | 'other';
  quantity: number;
  unit: string;
  minThreshold: number;
  currentStock: number;
  supplier: string;
  lastPurchaseDate: string;
  expiryDate?: string;
  costPerUnit: number;
  location: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock' | 'expired';
}

const InventoryManagement = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([
    {
      id: '1',
      name: 'Hybrid Wheat Seeds',
      category: 'seeds',
      quantity: 100,
      unit: 'kg',
      minThreshold: 20,
      currentStock: 75,
      supplier: 'AgriSeeds Ltd',
      lastPurchaseDate: '2024-11-15',
      expiryDate: '2026-11-15',
      costPerUnit: 45,
      location: 'Main Warehouse',
      status: 'in-stock'
    },
    {
      id: '2',
      name: 'NPK Fertilizer 20-20-20',
      category: 'fertilizers',
      quantity: 500,
      unit: 'kg',
      minThreshold: 50,
      currentStock: 25,
      supplier: 'Fertilizer Corp',
      lastPurchaseDate: '2024-10-20',
      expiryDate: '2025-10-20',
      costPerUnit: 25,
      location: 'Storage Shed',
      status: 'low-stock'
    },
    {
      id: '3',
      name: 'Neem Oil Pesticide',
      category: 'pesticides',
      quantity: 50,
      unit: 'liters',
      minThreshold: 10,
      currentStock: 8,
      supplier: 'Organic Pest Control',
      lastPurchaseDate: '2024-09-10',
      expiryDate: '2025-09-10',
      costPerUnit: 180,
      location: 'Chemical Store',
      status: 'low-stock'
    },
    {
      id: '4',
      name: 'Drip Irrigation Pipes',
      category: 'equipment',
      quantity: 1000,
      unit: 'meters',
      minThreshold: 100,
      currentStock: 150,
      supplier: 'Irrigation Systems Inc',
      lastPurchaseDate: '2024-08-05',
      costPerUnit: 12,
      location: 'Equipment Room',
      status: 'in-stock'
    }
  ]);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [newItem, setNewItem] = useState<Partial<InventoryItem>>({
    name: '',
    category: 'seeds',
    quantity: 0,
    unit: 'kg',
    minThreshold: 0,
    currentStock: 0,
    supplier: '',
    lastPurchaseDate: '',
    expiryDate: '',
    costPerUnit: 0,
    location: '',
    status: 'in-stock'
  });

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-stock': return 'default';
      case 'low-stock': return 'secondary';
      case 'out-of-stock': return 'destructive';
      case 'expired': return 'destructive';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'low-stock':
      case 'out-of-stock': return AlertTriangle;
      case 'expired': return AlertTriangle;
      default: return Package;
    }
  };

  const calculateStockLevel = (current: number, min: number) => {
    return Math.min((current / min) * 100, 100);
  };

  const getTotalValue = () => {
    return inventory.reduce((total, item) => total + (item.currentStock * item.costPerUnit), 0);
  };

  const getLowStockItems = () => {
    return inventory.filter(item => item.currentStock <= item.minThreshold);
  };

  const handleAddItem = () => {
    if (!newItem.name || !newItem.supplier) {
      toast.error("Please fill in all required fields");
      return;
    }

    const item: InventoryItem = {
      id: Date.now().toString(),
      name: newItem.name!,
      category: newItem.category as InventoryItem['category'],
      quantity: newItem.quantity || 0,
      unit: newItem.unit || 'kg',
      minThreshold: newItem.minThreshold || 0,
      currentStock: newItem.currentStock || 0,
      supplier: newItem.supplier!,
      lastPurchaseDate: newItem.lastPurchaseDate || new Date().toISOString().split('T')[0],
      expiryDate: newItem.expiryDate,
      costPerUnit: newItem.costPerUnit || 0,
      location: newItem.location || 'Main Warehouse',
      status: newItem.currentStock! <= (newItem.minThreshold || 0) ? 'low-stock' : 'in-stock'
    };

    setInventory([...inventory, item]);
    setNewItem({
      name: '',
      category: 'seeds',
      quantity: 0,
      unit: 'kg',
      minThreshold: 0,
      currentStock: 0,
      supplier: '',
      lastPurchaseDate: '',
      expiryDate: '',
      costPerUnit: 0,
      location: '',
      status: 'in-stock'
    });
    setIsAddDialogOpen(false);
    toast.success("Item added to inventory");
  };

  const handleEditItem = (item: InventoryItem) => {
    setEditingItem(item);
    setNewItem({ ...item });
    setIsAddDialogOpen(true);
  };

  const handleUpdateItem = () => {
    if (!newItem.name || !newItem.supplier) {
      toast.error("Please fill in all required fields");
      return;
    }

    const updatedItem: InventoryItem = {
      ...editingItem!,
      name: newItem.name!,
      category: newItem.category as InventoryItem['category'],
      quantity: newItem.quantity || 0,
      unit: newItem.unit || 'kg',
      minThreshold: newItem.minThreshold || 0,
      currentStock: newItem.currentStock || 0,
      supplier: newItem.supplier!,
      lastPurchaseDate: newItem.lastPurchaseDate || editingItem!.lastPurchaseDate,
      expiryDate: newItem.expiryDate,
      costPerUnit: newItem.costPerUnit || 0,
      location: newItem.location || editingItem!.location,
      status: (newItem.currentStock || 0) <= (newItem.minThreshold || 0) ? 'low-stock' : 'in-stock'
    };

    setInventory(inventory.map(item =>
      item.id === editingItem!.id ? updatedItem : item
    ));
    setEditingItem(null);
    setNewItem({
      name: '',
      category: 'seeds',
      quantity: 0,
      unit: 'kg',
      minThreshold: 0,
      currentStock: 0,
      supplier: '',
      lastPurchaseDate: '',
      expiryDate: '',
      costPerUnit: 0,
      location: '',
      status: 'in-stock'
    });
    setIsAddDialogOpen(false);
    toast.success("Item updated successfully");
  };

  const handleDeleteItem = (itemId: string) => {
    setInventory(inventory.filter(item => item.id !== itemId));
    toast.success("Item removed from inventory");
  };

  const handleCancel = () => {
    setEditingItem(null);
    setNewItem({
      name: '',
      category: 'seeds',
      quantity: 0,
      unit: 'kg',
      minThreshold: 0,
      currentStock: 0,
      supplier: '',
      lastPurchaseDate: '',
      expiryDate: '',
      costPerUnit: 0,
      location: '',
      status: 'in-stock'
    });
    setIsAddDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Inventory Management</h1>
          <p className="text-muted-foreground">Track and manage your farming supplies and equipment</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add Item</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingItem ? "Edit Inventory Item" : "Add New Inventory Item"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="itemName">Item Name *</Label>
                  <Input
                    id="itemName"
                    value={newItem.name}
                    onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                    placeholder="e.g., Wheat Seeds"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={newItem.category} onValueChange={(value) => setNewItem({...newItem, category: value as InventoryItem['category']})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="seeds">Seeds</SelectItem>
                      <SelectItem value="fertilizers">Fertilizers</SelectItem>
                      <SelectItem value="pesticides">Pesticides</SelectItem>
                      <SelectItem value="equipment">Equipment</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Total Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    value={newItem.quantity}
                    onChange={(e) => setNewItem({...newItem, quantity: parseInt(e.target.value) || 0})}
                    placeholder="100"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit</Label>
                  <Select value={newItem.unit} onValueChange={(value) => setNewItem({...newItem, unit: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">kg</SelectItem>
                      <SelectItem value="liters">liters</SelectItem>
                      <SelectItem value="pieces">pieces</SelectItem>
                      <SelectItem value="meters">meters</SelectItem>
                      <SelectItem value="bags">bags</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currentStock">Current Stock</Label>
                  <Input
                    id="currentStock"
                    type="number"
                    value={newItem.currentStock}
                    onChange={(e) => setNewItem({...newItem, currentStock: parseInt(e.target.value) || 0})}
                    placeholder="75"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minThreshold">Minimum Threshold</Label>
                  <Input
                    id="minThreshold"
                    type="number"
                    value={newItem.minThreshold}
                    onChange={(e) => setNewItem({...newItem, minThreshold: parseInt(e.target.value) || 0})}
                    placeholder="20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="costPerUnit">Cost per Unit (₹)</Label>
                  <Input
                    id="costPerUnit"
                    type="number"
                    value={newItem.costPerUnit}
                    onChange={(e) => setNewItem({...newItem, costPerUnit: parseFloat(e.target.value) || 0})}
                    placeholder="45"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="supplier">Supplier *</Label>
                  <Input
                    id="supplier"
                    value={newItem.supplier}
                    onChange={(e) => setNewItem({...newItem, supplier: e.target.value})}
                    placeholder="Supplier name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Storage Location</Label>
                  <Input
                    id="location"
                    value={newItem.location}
                    onChange={(e) => setNewItem({...newItem, location: e.target.value})}
                    placeholder="Warehouse location"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="lastPurchaseDate">Last Purchase Date</Label>
                  <Input
                    id="lastPurchaseDate"
                    type="date"
                    value={newItem.lastPurchaseDate}
                    onChange={(e) => setNewItem({...newItem, lastPurchaseDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiryDate">Expiry Date (optional)</Label>
                  <Input
                    id="expiryDate"
                    type="date"
                    value={newItem.expiryDate}
                    onChange={(e) => setNewItem({...newItem, expiryDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={handleCancel}>Cancel</Button>
                <Button onClick={editingItem ? handleUpdateItem : handleAddItem}>
                  {editingItem ? "Update Item" : "Add Item"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-success/10 border-success/20">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-success">{inventory.length}</p>
              <p className="text-sm text-muted-foreground">Total Items</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-primary/10 border-primary/20">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">₹{getTotalValue().toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Total Value</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-accent/10 border-accent/20">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-accent-foreground">
                {inventory.filter(item => item.status === 'in-stock').length}
              </p>
              <p className="text-sm text-muted-foreground">In Stock</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-destructive/10 border-destructive/20">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-destructive">{getLowStockItems().length}</p>
              <p className="text-sm text-muted-foreground">Low Stock</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="shadow-soft">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search items or suppliers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="seeds">Seeds</SelectItem>
                <SelectItem value="fertilizers">Fertilizers</SelectItem>
                <SelectItem value="pesticides">Pesticides</SelectItem>
                <SelectItem value="equipment">Equipment</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Inventory Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredInventory.map((item) => {
              const StatusIcon = getStatusIcon(item.status);
              const stockLevel = calculateStockLevel(item.currentStock, item.minThreshold);

              return (
                <div key={item.id} className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                        <Badge variant={getStatusColor(item.status)} className="text-xs">
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {item.status.replace('-', ' ')}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {item.category} • {item.supplier} • {item.location}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEditItem(item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteItem(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Stock Level</p>
                      <div className="flex items-center space-x-2">
                        <Progress value={stockLevel} className="flex-1 h-2" />
                        <span className="text-xs font-medium">{item.currentStock}/{item.quantity} {item.unit}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Cost per Unit</p>
                      <p className="text-sm font-medium">₹{item.costPerUnit}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Last Purchase</p>
                      <p className="text-sm font-medium">{new Date(item.lastPurchaseDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Total Value</p>
                      <p className="text-sm font-medium">₹{(item.currentStock * item.costPerUnit).toLocaleString()}</p>
                    </div>
                  </div>

                  {item.expiryDate && (
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>Expires: {new Date(item.expiryDate).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredInventory.length === 0 && (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No inventory items found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default InventoryManagement;