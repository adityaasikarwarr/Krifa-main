import { useState, useEffect } from "react";
import { 
  Home, 
  Leaf, 
  BarChart3, 
  Package, 
  Settings, 
  User, 
  Bell, 
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Wifi,
  WifiOff,
  DollarSign,
  Calendar,
  TestTube,
  FileText,
  Zap,
  Recycle,
  MessageSquare,
  Menu,
  X,
  Shield,
  Droplets,
  Users,
  Activity,
  AlertTriangle,
  Cloud
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string | null;
}

interface MenuCategory {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  items: MenuItem[];
}

interface DesktopSidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  currentPage: string;
  onPageChange: (page: string) => void;
  isOnline: boolean;
  user: any; // We'll keep this as any for now since it's from AuthContext
  menuCategories: MenuCategory[];
  collapsedCategories: Set<string>;
  setCollapsedCategories: React.Dispatch<React.SetStateAction<Set<string>>>;
  getUserDisplayName: () => string;
  getUserSubtitle: () => string;
}

interface MobileSidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isOnline: boolean;
  user: any; // We'll keep this as any for now since it's from AuthContext
  menuCategories: MenuCategory[];
  collapsedCategories: Set<string>;
  setCollapsedCategories: React.Dispatch<React.SetStateAction<Set<string>>>;
  getUserDisplayName: () => string;
  getUserSubtitle: () => string;
  onClose: () => void;
}

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Sidebar = ({ currentPage, onPageChange }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      const { signOut } = await import("@/lib/auth-client");
      await signOut();
      // Redirect to landing page
      window.location.href = "/";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Close mobile sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.getElementById('mobile-sidebar');
      const menuButton = document.getElementById('mobile-menu-button');
      
      if (isMobileOpen && sidebar && !sidebar.contains(event.target as Node) && 
          menuButton && !menuButton.contains(event.target as Node)) {
        setIsMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileOpen]);

  // Close mobile sidebar on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [currentPage]);


  const menuCategories: MenuCategory[] = [
    {
      id: "core",
      label: "Core Operations",
      icon: Home,
      items: [
        { id: "dashboard", label: "Dashboard", icon: Home, badge: null },
        { id: "crops", label: "My Crops", icon: Leaf, badge: "5" },
        { id: "analytics", label: "Analytics", icon: BarChart3, badge: null },
        { id: "reports", label: "Reports", icon: FileText, badge: null },
      ]
    },
    {
      id: "financial",
      label: "Financial Management",
      icon: DollarSign,
      items: [
        { id: "expenses", label: "Expenses", icon: DollarSign, badge: null },
        { id: "marketplace", label: "Marketplace", icon: Package, badge: "3" },
        { id: "crop-insurance", label: "Crop Insurance", icon: Shield, badge: null },
      ]
    },
    {
      id: "planning",
      label: "Planning & Management",
      icon: Calendar,
      items: [
        { id: "scheduler", label: "Task Scheduler", icon: Calendar, badge: "2" },
        { id: "water-reminder", label: "Water Reminder", icon: Droplets, badge: null },
        { id: "soil-health", label: "Soil Health", icon: TestTube, badge: null },
      ]
    },
    {
      id: "ai",
      label: "AI & Advisory",
      icon: Zap,
      items: [
        { id: "ai-features", label: "AI Features", icon: Zap, badge: null },
        { id: "crop-consultant", label: "Crop Consultant", icon: Users, badge: null },
        { id: "inventory-management", label: "Inventory", icon: Package, badge: null },
      ]
    },
    {
      id: "iot",
      label: "IoT & Monitoring",
      icon: Activity,
      items: [
        { id: "iot-devices", label: "Device Management", icon: Settings, badge: null },
        { id: "iot-dashboard", label: "IoT Dashboard", icon: Activity, badge: null },
        { id: "smart-irrigation", label: "Smart Irrigation", icon: Droplets, badge: null },
        { id: "weather-monitoring", label: "Weather Monitoring", icon: Cloud, badge: null },
        { id: "iot-alerts", label: "Alerts & Notifications", icon: AlertTriangle, badge: null },
        { id: "iot-automations", label: "Automations", icon: Zap, badge: null },
      ]
    },
    {
      id: "community",
      label: "Community & Support",
      icon: MessageSquare,
      items: [
        { id: "community", label: "Community", icon: MessageSquare, badge: null },
        { id: "government-schemes", label: "Government Schemes", icon: Shield, badge: null },
        { id: "sustainability", label: "Sustainability", icon: Recycle, badge: null },
        { id: "help", label: "Help & Support", icon: HelpCircle, badge: null },
      ]
    },
    {
      id: "account",
      label: "Account",
      icon: User,
      items: [
        { id: "profile", label: "Profile", icon: User, badge: null },
        { id: "settings", label: "Settings", icon: Settings, badge: null },
        { id: "notifications", label: "Notifications", icon: Bell, badge: "12" },
      ]
    }
  ];
  const getUserDisplayName = () => {
    return user?.fullName || user?.name || "Farmer";
  };

  const getUserSubtitle = () => {
    if (!user) return "Welcome";

    // Try to show location first
    if (user.village && user.district) {
      return `${user.village}, ${user.district}`;
    } else if (user.district && user.state) {
      return `${user.district}, ${user.state}`;
    } else if (user.state) {
      return user.state;
    }

    // If no location, show farming details
    if (user.farmingType) {
      return `${user.farmingType} Farmer`;
    }

    // Default fallback
    return "Premium Farmer";
  };

  // Desktop Sidebar Component
  const DesktopSidebarContent = ({ 
    isCollapsed, 
    setIsCollapsed, 
    currentPage, 
    onPageChange, 
    isOnline, 
    user, 
    menuCategories, 
    collapsedCategories,
    setCollapsedCategories,
    getUserDisplayName, 
    getUserSubtitle 
  }: DesktopSidebarProps) => {
    return (
    <>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <img src="./favicon.ico" alt="" height={50} width={50} />
              <div>
                <h2 className="font-bold text-foreground">Krifa</h2>
                <p className="text-xs text-muted-foreground">Smart Advisory</p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Connection Status */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          {isOnline ? (
            <Wifi className="h-4 w-4 text-success" />
          ) : (
            <WifiOff className="h-4 w-4 text-destructive" />
          )}
          {!isCollapsed && (
            <span className={cn(
              "text-sm font-medium",
              isOnline ? "text-success" : "text-destructive"
            )}>
              {isOnline ? "Online" : "Offline Mode"}
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {menuCategories.map((category: any) => {
            const CategoryIcon = category.icon;
            const isCategoryCollapsed = collapsedCategories.has(category.id);
            const hasActiveItem = category.items.some((item: any) => currentPage === item.id);

            return (
              <li key={category.id} className="space-y-1">
                {/* Category Header */}
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start transition-all duration-200 text-muted-foreground hover:text-foreground",
                    isCollapsed ? "px-2" : "px-3",
                    hasActiveItem && "text-foreground bg-muted/50"
                  )}
                  onClick={() => {
                    const newCollapsed = new Set(collapsedCategories);
                    if (isCategoryCollapsed) {
                      newCollapsed.delete(category.id);
                    } else {
                      newCollapsed.add(category.id);
                    }
                    setCollapsedCategories(newCollapsed);
                  }}
                >
                  <CategoryIcon className="h-4 w-4 flex-shrink-0" />
                  {!isCollapsed && (
                    <>
                      <span className="ml-3 flex-1 text-left font-medium">{category.label}</span>
                      <ChevronRight className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        !isCategoryCollapsed && "rotate-90"
                      )} />
                    </>
                  )}
                </Button>

                {/* Category Items */}
                {!isCategoryCollapsed && !isCollapsed && (
                  <ul className="ml-6 space-y-1">
                    {category.items.map((item) => {
                      const ItemIcon = item.icon;
                      const isActive = currentPage === item.id;

                      return (
                        <li key={item.id}>
                          <Button
                            variant={isActive ? "default" : "ghost"}
                            className={cn(
                              "w-full justify-start transition-all duration-200 px-3",
                              isActive && "bg-primary text-primary-foreground shadow-soft"
                            )}
                            onClick={() => onPageChange(item.id)}
                          >
                            <ItemIcon className="h-4 w-4 flex-shrink-0" />
                            <span className="ml-3 flex-1 text-left">{item.label}</span>
                            {item.badge && (
                              <Badge variant="secondary" className="ml-2 text-xs">
                                {item.badge}
                              </Badge>
                            )}
                          </Button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-primary" />
          </div>
          {!isCollapsed && (
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{getUserDisplayName()}</p>
              <p className="text-xs text-muted-foreground">{getUserSubtitle()}</p>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="w-full text-xs"
          >
            Logout
          </Button>
        )}
      </div>
    </>
  );
};

  // Mobile Sidebar Component
  const MobileSidebarContent = ({ 
    currentPage, 
    onPageChange, 
    isOnline, 
    user, 
    menuCategories, 
    collapsedCategories,
    setCollapsedCategories,
    getUserDisplayName, 
    getUserSubtitle, 
    onClose 
  }: MobileSidebarProps) => (
    <>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="./favicon.ico" alt="" height={50} width={50} />
            <div>
              <h2 className="font-bold text-foreground">Krifa</h2>
              <p className="text-xs text-muted-foreground">Smart Advisory</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="p-1"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Connection Status */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          {isOnline ? (
            <Wifi className="h-4 w-4 text-success" />
          ) : (
            <WifiOff className="h-4 w-4 text-destructive" />
          )}
          <span className={cn(
            "text-sm font-medium",
            isOnline ? "text-success" : "text-destructive"
          )}>
            {isOnline ? "Online" : "Offline Mode"}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {menuCategories.map((category) => {
            const CategoryIcon = category.icon;
            const isCategoryCollapsed = collapsedCategories.has(category.id);
            const hasActiveItem = category.items.some((item) => currentPage === item.id);

            return (
              <li key={category.id} className="space-y-1">
                {/* Category Header */}
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start transition-all duration-200 text-muted-foreground hover:text-foreground px-3",
                    hasActiveItem && "text-foreground bg-muted/50"
                  )}
                  onClick={() => {
                    const newCollapsed = new Set(collapsedCategories);
                    if (isCategoryCollapsed) {
                      newCollapsed.delete(category.id);
                    } else {
                      newCollapsed.add(category.id);
                    }
                    setCollapsedCategories(newCollapsed);
                  }}
                >
                  <CategoryIcon className="h-4 w-4 flex-shrink-0" />
                  <span className="ml-3 flex-1 text-left font-medium">{category.label}</span>
                  <ChevronRight className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    !isCategoryCollapsed && "rotate-90"
                  )} />
                </Button>

                {/* Category Items */}
                {!isCategoryCollapsed && (
                  <ul className="ml-6 space-y-1">
                    {category.items.map((item) => {
                      const ItemIcon = item.icon;
                      const isActive = currentPage === item.id;

                      return (
                        <li key={item.id}>
                          <Button
                            variant={isActive ? "default" : "ghost"}
                            className={cn(
                              "w-full justify-start transition-all duration-200 px-3",
                              isActive && "bg-primary text-primary-foreground shadow-soft"
                            )}
                            onClick={() => {
                              onPageChange(item.id);
                              onClose();
                            }}
                          >
                            <ItemIcon className="h-4 w-4 flex-shrink-0" />
                            <span className="ml-3 flex-1 text-left">{item.label}</span>
                            {item.badge && (
                              <Badge variant="secondary" className="ml-2 text-xs">
                                {item.badge}
                              </Badge>
                            )}
                          </Button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">{getUserDisplayName()}</p>
            <p className="text-xs text-muted-foreground">{getUserSubtitle()}</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className="w-full text-xs"
        >
          Logout
        </Button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        id="mobile-menu-button"
        variant="ghost"
        size="sm"
        className="fixed top-4 left-4 z-50 md:hidden bg-white shadow-lg border"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileOpen(false)} />
      )}

      {/* Desktop Sidebar */}
      <div className={cn(
        "hidden md:flex bg-card border-r border-border shadow-soft transition-all duration-300 flex-col h-screen",
        isCollapsed ? "w-16" : "w-64"
      )}>
        <DesktopSidebarContent 
          isCollapsed={isCollapsed} 
          setIsCollapsed={setIsCollapsed}
          currentPage={currentPage}
          onPageChange={onPageChange}
          isOnline={isOnline}
          user={user}
          menuCategories={menuCategories}
          collapsedCategories={collapsedCategories}
          setCollapsedCategories={setCollapsedCategories}
          getUserDisplayName={getUserDisplayName}
          getUserSubtitle={getUserSubtitle}
        />
      </div>

      {/* Mobile Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border shadow-soft transition-transform duration-300 md:hidden flex flex-col",
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      )} id="mobile-sidebar">
        <MobileSidebarContent 
          currentPage={currentPage}
          onPageChange={onPageChange}
          isOnline={isOnline}
          user={user}
          menuCategories={menuCategories}
          collapsedCategories={collapsedCategories}
          setCollapsedCategories={setCollapsedCategories}
          getUserDisplayName={getUserDisplayName}
          getUserSubtitle={getUserSubtitle}
          onClose={() => setIsMobileOpen(false)}
        />
      </div>
    </>
  );
};

export default Sidebar;