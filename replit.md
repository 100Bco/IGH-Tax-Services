# IGH Tax Services - Full-Stack Web Application

## Overview

This is a professional tax services website built as a full-stack web application. The project showcases a modern tax and financial services business with comprehensive service offerings, contact forms, and resource tools. The application is designed to convert visitors into clients through clear service descriptions, testimonials, and easy-to-use contact mechanisms.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### Mobile Layout Optimization & Navigation Fixes (July 21, 2025)
- Fixed mobile tab layouts for both Tax and Resources pages (2-column grid on mobile)
- Optimized floating elements to prevent text overlap on mobile devices
- Improved footer navigation with React-based routing for smooth tab switching
- Updated Tax Representation and Tax Monitoring tabs with consistent IGH brand styling
- Enhanced mobile responsiveness across all navigation components

### Client Portal Integration & Contact Form Standardization (July 21, 2025)
- Replaced "Request Free Consultation" forms with 3 client portal buttons across all pages
- Implemented Client Portal Login button linking to ighservices.taxdome.com
- Added Secured File Upload button linking to encyro.com/ighservices
- Created Schedule Appointment button linking to calendly.com/ighservices/connection
- Reorganized Contact Information & Business Hours into horizontal layout underneath buttons
- Applied IGH brand styling (navy/gold) to all client portal buttons
- Standardized "Get Started Today" sections across entire website

### Website Reorganization & Brand Implementation (July 20, 2025)
- Updated navigation structure based on Excel organization document
- Consolidated "Tax Representation" into main "Tax" section with subcategories
- Simplified navigation from 5 main tabs to 3: Tax, Business, Resources (removed Financial)
- Applied comprehensive IGH brand styling with Navy, Gold, and Deep Blue colors
- Updated typography to use Montserrat for headings and Open Sans for body text
- Removed Financial Services page entirely per user request
- Deleted unnecessary sections from Business Services page
- Updated all components with new brand colors and typography

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Radix UI primitives with shadcn/ui component system
- **Styling**: Tailwind CSS with custom CSS variables for brand colors
- **State Management**: TanStack React Query for server state management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **API Design**: RESTful endpoints for form submissions and data management
- **Middleware**: Custom logging, JSON parsing, and error handling
- **Development**: Hot module replacement with Vite integration

### Database Layer
- **ORM**: Drizzle ORM with TypeScript-first approach
- **Database**: PostgreSQL (configured for Neon serverless)
- **Schema Management**: Shared schema definitions between client and server
- **Validation**: Zod schemas for runtime type validation

## New Website Structure (Based on Organization Document)

### Main Navigation Tabs
1. **Tax**: 
   - Tax Preparation
   - Tax Planning
   - Tax Representation
   - Tax Monitoring

2. **Business**:
   - CFO Services
   - Accounting & Bookkeeping
   - Payroll Services

3. **Resources**:
   - State Tax Payment Portals (all 50 states)
   - Important Tax Dates Calendar
   - Business Tools
   - Tax Education

## Key Components

### Frontend Components
1. **Navigation System**: Responsive navigation with mobile hamburger menu and scroll progress indicator
2. **Service Pages**: Dedicated pages for tax services, business services, financial services, and resources
3. **Contact Forms**: React Hook Form with validation for consultation requests
4. **Newsletter Signup**: Email subscription system with validation
5. **UI Components**: Complete shadcn/ui component library including cards, buttons, forms, dialogs, and animations
6. **Custom Components**: Animated counters, floating elements, FAQ sections, and section reveals

### Backend Components
1. **Route Handlers**: Express routes for consultation and newsletter submissions
2. **Storage Layer**: Abstracted storage interface with in-memory implementation
3. **Validation**: Server-side validation using shared Zod schemas
4. **Error Handling**: Centralized error handling with appropriate HTTP status codes

### Shared Components
1. **Database Schema**: PostgreSQL tables for users, consultations, and newsletter subscriptions
2. **Validation Schemas**: Zod schemas for form validation and data integrity
3. **Type Definitions**: Shared TypeScript types for consistent data structures

## Data Flow

1. **User Interaction**: Users interact with forms on the frontend (consultation requests, newsletter signup)
2. **Form Validation**: Client-side validation using React Hook Form and Zod schemas
3. **API Requests**: Form submissions sent to Express.js backend via fetch
4. **Server Validation**: Server validates data using shared Zod schemas
5. **Data Storage**: Validated data stored in PostgreSQL database via Drizzle ORM
6. **Response Handling**: Success/error responses sent back to client
7. **User Feedback**: Toast notifications inform users of submission status

## External Dependencies

### Frontend Dependencies
- **UI Framework**: Radix UI components for accessibility and functionality
- **Icons**: Lucide React for consistent iconography
- **Animations**: CSS-based animations with intersection observers
- **Date Handling**: date-fns for date formatting and manipulation

### Backend Dependencies
- **Database**: @neondatabase/serverless for PostgreSQL connection
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Development Tools**: tsx for TypeScript execution, esbuild for production builds

### Development Tools
- **Build Tool**: Vite with React plugin and runtime error overlay
- **Database Migration**: Drizzle Kit for schema management
- **TypeScript**: Full TypeScript support across frontend and backend
- **Code Quality**: Path aliases for clean imports, strict TypeScript configuration

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React application to `dist/public`
2. **Backend Build**: esbuild bundles server code to `dist/index.js`
3. **Database Setup**: Drizzle migrations applied to PostgreSQL database

### Environment Configuration
- **Development**: Local development with hot reloading and in-memory storage
- **Production**: Node.js server serving static files and API endpoints
- **Database**: PostgreSQL connection via DATABASE_URL environment variable

### Deployment Requirements
- Node.js runtime environment
- PostgreSQL database (Neon serverless recommended)
- Environment variables: DATABASE_URL, NODE_ENV
- Static file serving capability for built React application

### Performance Optimizations
- Vite's optimized bundling and tree-shaking
- Lazy loading with intersection observers for animations
- Efficient database queries with Drizzle ORM
- Static asset optimization and caching