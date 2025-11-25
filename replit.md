# CHRONOS - Luxury Watch E-Commerce Platform

## Overview

CHRONOS is a luxury Swiss watch e-commerce website designed to emulate the refined, boutique-like experience of high-end timepiece retailers such as Rolex and Patek Philippe. The application prioritizes visual elegance, precise typography, and smooth animations that mirror the craftsmanship of luxury watchmaking. The platform showcases watch collections, limited editions, boutique locations, and provides personalized concierge services for collectors.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing (single-page application)
- **TanStack Query (React Query)** for server state management, data fetching, and caching

**UI Component System**
- **shadcn/ui** component library with Radix UI primitives for accessible, unstyled components
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Custom theming** supporting light/dark modes via ThemeProvider context
- Typography system using Playfair Display (serif) for headings and Inter (sans-serif) for body text
- Design philosophy emphasizes luxury aesthetics: generous whitespace, controlled animations, precise spacing

**Component Structure**
- Page components in `client/src/pages/` (currently: Home, NotFound)
- Feature components in `client/src/components/` organized by section:
  - HeroSection: Interactive 3D watch with mouse-tracking parallax effects
  - FeaturedCollections: Grid-based watch collection display
  - CraftsmanshipSection: Heritage storytelling with statistics
  - MovementShowcase: Technical specifications and movement details
  - CollectorsCorner: Limited edition showcase
  - DigitalConcierge: Service offerings
  - BoutiqueLocator: Physical location finder
  - Footer: Site-wide navigation and newsletter signup

**State Management**
- React Query for async server state (collections, limited editions, boutiques)
- React Context for theme management
- Component-level state for UI interactions (hover effects, animations)

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for REST API endpoints
- Two-mode operation: development (with Vite middleware) and production (serving static files)
- Custom logging middleware for request tracking

**API Structure**
- RESTful endpoints under `/api` namespace:
  - `GET /api/collections` - Fetch watch collections
  - `GET /api/limited-editions` - Fetch limited edition pieces
  - `GET /api/boutiques` - Fetch boutique locations
- All responses return JSON
- Error handling with proper HTTP status codes

**Data Layer**
- **In-memory storage** (MemStorage class) currently serving as mock database
- Prepared for migration to PostgreSQL with Drizzle ORM
- Schema definitions in `shared/schema.ts` using Drizzle's schema builder
- Type-safe data models with Zod validation schemas

**Database Schema Design** (prepared for PostgreSQL)
- `users` table: Authentication with username/password
- `watch_collections` table: Main product catalog with categories and key features
- `limited_editions` table: Exclusive pieces with edition numbers and curator notes
- `boutiques` table: Physical store locations with contact information
- UUID primary keys using PostgreSQL's `gen_random_uuid()`

### External Dependencies

**Core Framework Dependencies**
- React ecosystem: react, react-dom, react-router (wouter)
- State management: @tanstack/react-query for server state
- Form handling: react-hook-form with @hookform/resolvers
- Date utilities: date-fns

**UI Component Libraries**
- Radix UI: Complete suite of headless UI primitives (@radix-ui/react-*)
- Styling: tailwindcss, class-variance-authority, clsx, tailwind-merge
- Icons: lucide-react
- Animations: embla-carousel-react for carousels

**Backend Dependencies**
- Express.js for HTTP server
- Drizzle ORM (@drizzle-orm) for database operations
- Neon Database (@neondatabase/serverless) as PostgreSQL provider
- connect-pg-simple for session storage (prepared but not actively used)

**Development Tools**
- TypeScript for type safety across client and server
- Vite plugins: @replit/vite-plugin-runtime-error-modal, cartographer, dev-banner
- esbuild for production server bundling
- PostCSS with Autoprefixer for CSS processing

**Asset Management**
- Static images stored in `attached_assets/generated_images/`
- Vite alias configuration for clean imports (@, @shared, @assets)
- Images imported as ES modules for type safety and bundling optimization

**Design System Configuration**
- Custom Tailwind theme extending base colors with HSL values
- CSS custom properties for theming (light/dark mode support)
- Font loading from Google Fonts (Inter, Playfair Display)
- Responsive breakpoints following mobile-first approach