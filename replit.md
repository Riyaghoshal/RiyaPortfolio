# Overview

This is a professional portfolio website for Riya Ghoshal, an email marketing specialist and former Chartered Accountant. The application is built as a full-stack web application featuring a modern React frontend with a Node.js/Express backend. The website showcases Riya's services in email automation, conversion optimization, and lead nurturing, with sections for about, services, portfolio, and contact functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with a dark theme design system using CSS custom properties
- **State Management**: TanStack React Query for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Animations**: Custom intersection observer hooks for fade-in animations and typewriter text effects

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints with centralized route registration
- **Request Handling**: JSON parsing middleware with request/response logging
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development**: Hot module replacement via Vite integration in development mode

## Data Storage Solutions
- **Database**: PostgreSQL configured via Drizzle ORM
- **Connection**: Neon Database serverless PostgreSQL connection
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Type Safety**: Drizzle-Zod integration for runtime schema validation
- **Development Storage**: In-memory storage implementation for development/testing

## Authentication and Authorization
- **Current State**: Basic structure present but authentication not fully implemented
- **Session Management**: PostgreSQL session storage configured via connect-pg-simple
- **User Schema**: Defined with username/password fields ready for implementation

## External Dependencies
- **Database**: Neon Database (PostgreSQL serverless)
- **UI Components**: Radix UI primitives for accessible component foundations
- **Fonts**: Google Fonts integration (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Icons**: Lucide React for consistent iconography
- **Development Tools**: Replit-specific plugins for development environment integration
- **Form Validation**: Zod for runtime type checking and validation
- **Date Handling**: date-fns for date manipulation utilities

The architecture follows modern full-stack patterns with clear separation between client and server, shared schema definitions, and a focus on type safety throughout the application stack.