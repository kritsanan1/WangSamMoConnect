# Overview

This is a Thai job-matching platform called "ที่นี่วังสามหมอ - Tour Der Wang" that connects job seekers with employers in the Wang Sam Mo district of Nakhon Pathom province, Thailand. The application combines job search functionality with local tourism features, targeting the retail, food service, and tourism industries in the area.

The platform is built as a full-stack web application with a modern React frontend and Express.js backend, featuring user authentication, job posting/searching capabilities, and local tourism information to showcase the area's attractions and related job opportunities.

## Latest Updates (January 2025)

✅ **Database Migration Completed**: Successfully migrated from Supabase to local PostgreSQL database
✅ **Comprehensive Testing Suite**: Implemented complete unit test coverage using Vitest and React Testing Library  
✅ **Mobile-First Platform**: Enhanced mobile-responsive design with advanced UX/UI features
✅ **Thai Job Data**: Populated database with authentic Thai job listings in retail, culinary, and tourism sectors
✅ **Testing Infrastructure**: All tests passing (9/9) with proper Thai character handling and component validation

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application uses React 18 with TypeScript, built on top of Vite for fast development and optimized production builds. The UI framework is based on shadcn/ui components with Radix UI primitives, styled using Tailwind CSS with a custom Thai-themed color scheme featuring pastel orange (#FFE5CC, #FFCC99) and the Sarabun font for Thai text readability.

State management is handled through TanStack Query (React Query) for server state and caching, with Wouter for client-side routing. The application follows a mobile-first responsive design approach with smooth animations and a minimalist aesthetic.

## Backend Architecture
The server runs on Express.js with TypeScript, implementing a RESTful API architecture. The application uses Replit's authentication system for user management, supporting email/password login with social authentication options planned for Line and Facebook integration.

The backend implements session-based authentication with PostgreSQL session storage, request logging middleware, and structured error handling. API routes are organized by feature (auth, jobs, profiles, applications) with proper validation and error responses.

## Data Storage Solutions
The application uses PostgreSQL as the primary database with Drizzle ORM for type-safe database operations. The database schema includes:

- Users table for authentication (required by Replit Auth)
- Job seeker and employer profiles with separate tables
- Jobs table with filtering capabilities (location, type, salary, industry)
- Job applications and saved jobs for user interactions
- Tourism attractions table for local content
- Sessions table for authentication state

Database migrations are managed through Drizzle Kit with schema definitions in TypeScript for type safety across the application.

## Authentication and Authorization
The system implements Replit's OpenID Connect authentication flow with session management using connect-pg-simple for PostgreSQL session storage. Users are classified as either job seekers or employers, with role-based access to different features.

The authentication flow includes user profile creation, session persistence, and middleware protection for authenticated routes. Social login integration is planned for Line and Facebook to cater to the Thai market.

## External Dependencies
The application integrates with several third-party services and libraries:

- **Neon Database**: Serverless PostgreSQL hosting for production database
- **Replit Authentication**: OpenID Connect provider for user authentication
- **Google Maps API**: Planned integration for displaying job locations
- **shadcn/ui + Radix UI**: Comprehensive component library for consistent UI
- **TanStack Query**: Server state management and caching
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Drizzle ORM**: Type-safe database operations and migrations

The architecture supports future integrations including OneSignal for push notifications, file upload services for CV storage, and additional social authentication providers.

## Quality Assurance

The platform includes comprehensive unit testing with:
- **Frontend Tests**: Mobile components, landing page, and user interaction testing
- **Backend Tests**: Storage layer, API routes, and database operations
- **Thai Localization Tests**: Proper handling of Thai characters and cultural content
- **Mobile Responsiveness**: Touch interactions and mobile-optimized interface validation
- **Database Integration**: Real job data with authentic Thai job listings

All tests pass successfully with proper mock implementations for external dependencies.