# Krifa - Agricultural Management Platform

## Project Overview
Krifa is a React/TypeScript agricultural management application built with Vite, featuring a comprehensive farming dashboard with crop management, analytics, marketplace, and AI-powered features.

## Tech Stack & Architecture

### Frontend
- **React 18** with TypeScript and Vite
- **shadcn/ui** component library with Tailwind CSS
- **React Router** for client-side routing
- **React Query** for server state management
- **Framer Motion** for animations
- **Lucide React** for icons

### Backend
- **Express.js** API server (port 3000)
- **SQLite** with better-sqlite3 for data persistence
- **better-auth** for authentication framework

### Development Tools
- **Bun** as package manager and runtime
- **ESLint** with TypeScript rules
- **Tailwind CSS** with custom design tokens
- **Vite** dev server (port 8080) with API proxy

## Key Architecture Patterns

### Authentication Flow
```
Landing → Auth (/auth) → Onboarding (/onboarding) → Dashboard (/dashboard)
```

- **Protected Routes**: Use `ProtectedRoute` component with `requireOnboarding` prop
- **Auth Context**: Centralized user state in `AuthContext` with farming-specific user fields
- **Session Management**: Token-based auth with localStorage persistence

### Component Organization
```
src/
├── components/
│   ├── ui/           # shadcn/ui components (don't modify)
│   ├── pages/        # Page-level components
│   ├── dashboard/    # Dashboard widgets and cards
│   └── navigation/   # Navigation components
├── pages/            # Route components
├── contexts/         # React contexts (AuthContext)
├── lib/              # Utilities and configurations
└── hooks/            # Custom React hooks
```

### Routing Patterns
- **Public Routes**: `/` (landing), `/auth` (sign-in/sign-up)
- **Protected Routes**: `/onboarding`, `/dashboard`
- **Nested Routing**: Dashboard uses component switching, not nested routes
- **Redirect Logic**: Automatic redirects based on auth + onboarding status

## Development Workflow

### Getting Started
```bash
# Install dependencies
bun install

# Start development servers (both frontend + backend)
bun run dev

# Start only frontend
bun run dev:client

# Start only backend
bun run auth-server
```

### Build & Deployment
```bash
# Production build
bun run build

# Preview production build
bun run preview

# Lint code
bun run lint
```

### Server Architecture
- **Vite Dev Server**: Port 8080, proxies `/api/*` to Express server
- **Express API Server**: Port 3000, handles auth and data endpoints
- **Concurrent Development**: `bun run dev` runs both servers simultaneously

## Code Patterns & Conventions

### Import Aliases
```typescript
// Use path aliases instead of relative imports
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
```

### Component Patterns
```tsx
// Dashboard components follow this structure
interface ComponentProps {
  // Define props interface
}

const Component = ({ prop }: ComponentProps) => {
  return (
    <Card className="shadow-soft animate-fade-in">
      <CardContent className="p-6">
        {/* Component content */}
      </CardContent>
    </Card>
  );
};
```

### Authentication Usage
```tsx
// Always use the auth context for user state
const { user, isAuthenticated, hasCompletedOnboarding } = useAuth();

// Check authentication status
if (!isAuthenticated) return <Navigate to="/auth" />;

// Access farming-specific user fields
const farmSize = user?.farmSize;
const primaryCrops = user?.primaryCrops;
```

### UI Component Usage
```tsx
// Use shadcn/ui components with consistent styling
<Card className="shadow-soft hover:shadow-medium transition-all">
  <CardHeader>
    <CardTitle className="flex items-center gap-2">
      <Leaf className="h-5 w-5 text-green-600" />
      Crop Management
    </CardTitle>
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
</Card>
```

### Styling Patterns
```tsx
// Use Tailwind with design tokens
<div className="bg-card border border-border rounded-lg p-4">
  <h3 className="text-foreground font-semibold">Title</h3>
  <p className="text-muted-foreground">Description</p>
</div>

// Utility function for conditional classes
<div className={cn("base-classes", isActive && "active-classes")}>
```

## Domain-Specific Patterns

### User Profile Structure
```typescript
interface User {
  // Personal Information
  fullName?: string;
  phoneNumber?: string;
  dateOfBirth?: string;

  // Location & Farm Details
  state?: string;
  district?: string;
  village?: string;
  farmSize?: string;
  farmSizeUnit?: string; // "acres", "hectares", etc.
  landOwnership?: string;

  // Farming Experience
  yearsOfExperience?: string;
  primaryCrops?: string[];
  farmingType?: string;
  irrigationMethod?: string;

  // Preferences & Goals
  primaryGoals?: string[];
  budgetRange?: string;
  technologyComfort?: string;
  preferredLanguage?: string;
}
```

### Agricultural Terminology
- **Farm Size Units**: acres, hectares, bighas
- **Farming Types**: organic, conventional, mixed
- **Irrigation Methods**: drip, sprinkler, flood, rainwater
- **Primary Crops**: rice, wheat, maize, cotton, sugarcane, etc.

### Dashboard Navigation
```typescript
const menuItems = [
  { id: "crops", label: "My Crops", icon: Leaf },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "marketplace", label: "Marketplace", icon: Package },
  { id: "soil-health", label: "Soil Health", icon: TestTube },
  // ... more items
];
```

## Common Development Tasks

### Adding New Dashboard Features
1. Create component in `src/components/pages/`
2. Add route to sidebar navigation in `Sidebar.tsx`
3. Import and add to `Index.tsx` page switcher
4. Update TypeScript interfaces if needed

### Adding New UI Components
1. Use shadcn/ui CLI: `npx shadcn@latest add [component]`
2. Follow existing patterns in `src/components/ui/`
3. Export from `src/components/ui/index.ts` if needed

### Working with Authentication
1. Wrap protected routes with `ProtectedRoute` component
2. Use `useAuth()` hook for user state
3. Handle loading states with `isLoading` flag
4. Check `hasCompletedOnboarding` for dashboard access

### API Integration
1. Use React Query for server state
2. API calls proxied through Vite dev server
3. Backend endpoints in Express server.js
4. Mock data for development features

## File Structure Guidelines

### Where to Add Code
- **New Pages**: `src/pages/`
- **Page Components**: `src/components/pages/`
- **Dashboard Widgets**: `src/components/dashboard/`
- **UI Components**: `src/components/ui/` (use shadcn CLI)
- **Utilities**: `src/lib/`
- **Custom Hooks**: `src/hooks/`
- **Contexts**: `src/contexts/`

### File Naming Conventions
- **Components**: PascalCase (e.g., `CropManagement.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **Hooks**: camelCase with `use` prefix (e.g., `useAuth.ts`)
- **Pages**: PascalCase (e.g., `Dashboard.tsx`)

## Quality Assurance

### Code Quality
- ESLint configured for TypeScript + React
- Prettier for consistent formatting
- TypeScript strict mode enabled
- Import organization with path aliases

### Testing Approach
- Component testing with React Testing Library
- E2E testing with Playwright (when implemented)
- API testing with Supertest (when implemented)

### Performance Considerations
- Vite for fast development builds
- Code splitting with dynamic imports
- Image optimization with Vite plugins
- Bundle analysis with `vite-bundle-analyzer`

## Deployment & Production

### Build Process
```bash
bun run build  # Creates optimized production build
bun run preview  # Test production build locally
```

### Environment Variables
- Development: `.env.local`
- Production: Environment-specific configs
- API URLs: Configured in Vite config proxy

### Database
- SQLite for development and small-scale production
- Database file: `sqlite.db`
- Migrations: Handle through application code
- Backup: Regular exports recommended

Remember: This is an agricultural management platform, so prioritize farming domain accuracy, user experience for farmers, and reliable data management for crop and financial tracking.