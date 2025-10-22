# Titai Crafts & Gifting - Corporate Gift Solutions

## Overview

Titai Crafts & Gifting is a corporate gift solutions platform designed to showcase premium gift packages for employee appreciation and corporate gifting. The application is a modern full-stack web application built with React on the frontend and Express on the backend, featuring an elegant "old money" aesthetic tailored for corporate clients.

The platform presents four package options (Essentials R250, Premium R550, Executive R1,250, and Bespoke custom pricing) in a clean, balanced 2x2 grid layout. The design emphasizes clarity, elegance, and restraint with centered icons, visible feature lists with checkmarks, and subtle hover effects. All information is immediately visible without collapsible sections. The primary conversion path is through WhatsApp and email contact, with prominent call-to-action buttons throughout the user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack Query v5 for server state management
- **Styling**: Tailwind CSS with custom design tokens
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Build Tool**: Vite

**Design System:**
- Custom color palette emphasizing neutral, gold, and green tones for luxury branding
- Three custom font families: Inter (sans-serif), Playfair Display (serif), Cinzel (display)
- CSS variables for theming with dark mode support
- Component aliases configured for clean imports (@/components, @/lib, etc.)

**Component Structure:**
- Page-based architecture with a single home page and 404 fallback
- Fixed navigation bar at top with theme toggle and section links
- Modular section components (HeroSection, AboutSection, PackagesSection, etc.)
- Reusable UI component library from shadcn/ui
- Floating WhatsApp button for persistent contact access
- Responsive design with mobile-first approach and hamburger menu

**Theme System:**
- Light/Dark mode toggle with localStorage persistence
- Light mode: Light backgrounds (hsl(48, 20%, 97%)) with olive green and black text
- Dark mode: Very dark backgrounds (hsl(0, 0%, 5%)) with gold accent text (hsl(43, 48%, 52%))
- Theme toggle button in navbar (Moon icon for light mode, Sun icon for dark mode)
- All sections adapted to support both themes seamlessly

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Development**: tsx for TypeScript execution in development
- **Build**: esbuild for production bundling

**Server Configuration:**
- Custom request logging middleware for API routes
- JSON body parsing with raw body preservation for webhook support
- Vite integration in development mode with HMR
- Static file serving for production builds
- CORS and credential handling configured

**Storage Layer:**
- In-memory storage implementation (MemStorage class)
- Interface-based design (IStorage) for future database migration
- CRUD operations for user management
- UUID-based primary keys

### Data Storage Solutions

**Current Implementation:**
- In-memory Map-based storage for development/prototyping
- User entity with id, username, and password fields

**Configured for Migration:**
- Drizzle ORM configured for PostgreSQL
- Neon Database serverless driver installed
- Schema defined in shared/schema.ts using Drizzle's pg-core
- Migration setup ready (drizzle-kit configured with migrations output directory)
- Zod schemas for runtime validation via drizzle-zod

**Database Schema (Prepared):**
```typescript
users table:
  - id: varchar (primary key, auto-generated UUID)
  - username: text (unique, not null)
  - password: text (not null)
```

### Authentication and Authorization

**Current State:**
- Basic user schema defined but no authentication implemented
- Session management dependencies installed (connect-pg-simple for PostgreSQL session store)
- Cookie-based session architecture prepared
- No active authentication flow in current routes

**Prepared Infrastructure:**
- User creation and retrieval methods in storage layer
- Password field in user schema (intended for hashed passwords)
- Session store dependencies ready for implementation

### External Dependencies

**Third-Party Services:**
- **WhatsApp Business**: Primary contact channel (hardcoded number: +27 73 368 1722)
- **Email**: Secondary contact via titai_artificer@outlook.com
- **Neon Database**: PostgreSQL provider (configured but not actively used)
- **Google Fonts**: Typography (Playfair Display, Inter, Cinzel)

**Development Tools:**
- **Replit Integration**: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner for Replit-specific development experience
- **Build Tools**: PostCSS with Tailwind and Autoprefixer

**UI Libraries:**
- Extensive Radix UI component set for accessible primitives
- embla-carousel-react for carousel functionality (installed but not actively used)
- lucide-react for icons
- date-fns for date manipulation
- cmdk for command palette functionality

**Form Handling:**
- React Hook Form prepared with @hookform/resolvers
- Zod validation integration through drizzle-zod

### API Structure

**Current Implementation:**
- Minimal API surface - routes.ts is a placeholder with no endpoints defined
- All routes intended to be prefixed with /api
- Storage interface exposed to routes for future CRUD operations

**Prepared Patterns:**
- RESTful route registration pattern
- HTTP server creation abstracted
- Request/response logging for API routes
- Error handling with status code inspection

### Key Architectural Decisions

**Monorepo Structure:**
- Shared schema and types between client and server (shared/ directory)
- Path aliases for clean imports across the stack
- Single build process outputs both client and server bundles

**Development vs. Production:**
- Vite middleware mode in development for HMR
- Static build output served by Express in production
- Environment-aware plugin loading (Replit-specific features only in development)

**Type Safety:**
- Strict TypeScript configuration
- Shared type definitions derived from Drizzle schemas
- Zod runtime validation schemas generated from database schema

**Scalability Considerations:**
- Interface-based storage design allows swapping implementations
- Database configuration ready for PostgreSQL migration
- Session management infrastructure prepared for multi-user scenarios
- ESM module system throughout for modern JavaScript standards