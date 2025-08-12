# Overview

This is a cryptocurrency token website built for LeraToken (LERA), an ERC-20 token on Ethereum. The application serves as a comprehensive platform showcasing the token's features, providing trading information, team details, roadmap, and community resources. It's designed as a professional marketing website with both informational content and functional features like newsletter subscription and contact forms.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and follows a modern component-based architecture:

- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system and CSS variables
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds

The application uses a clean page-based routing structure with dedicated pages for home, token info, trading, documentation, roadmap, team, community, and contact. Components are organized into layout components (navigation, footer) and feature-specific sections.

## Backend Architecture
The backend follows a REST API architecture using Express.js:

- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints for newsletter subscriptions, contact forms, and token information
- **Validation**: Zod schemas for request validation with proper error handling
- **Storage Layer**: Abstracted storage interface with in-memory implementation (designed for easy database integration)
- **Development**: Hot reloading with Vite integration in development mode

The server implements a modular route structure with centralized error handling and request logging middleware.

## Data Storage Architecture
Currently uses an in-memory storage system with interfaces designed for easy migration to persistent databases:

- **Schema Definition**: Drizzle ORM with PostgreSQL dialect for future database integration
- **Data Models**: User management, token information, team members, roadmap items, community stats, newsletter subscriptions, and contact messages
- **Type Safety**: Full TypeScript integration with Drizzle Zod for runtime validation

The schema includes comprehensive tables for all website content with proper relationships and constraints.

## Component Design System
The UI follows a consistent design system with:

- **Color Scheme**: Professional blue and gold theme with semantic color variables
- **Typography**: Inter font family with multiple weights
- **Spacing**: Consistent spacing scale using Tailwind utilities
- **Components**: Reusable UI components with proper accessibility features
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

## Web3 Integration
Includes Web3 functionality for blockchain interaction:

- **Wallet Connection**: MetaMask integration for wallet connectivity
- **Token Information**: ERC-20 contract interaction capabilities
- **Contract Standards**: OpenZeppelin-based contract architecture expectations

# External Dependencies

## Frontend Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form with resolvers
- **UI Library**: Radix UI component primitives for accessibility
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Icons**: Lucide React for consistent iconography, React Icons for social media icons
- **State Management**: TanStack React Query for server state
- **Routing**: Wouter for lightweight routing
- **Utilities**: Class Variance Authority for component variants, clsx and tailwind-merge for className management
- **Date Handling**: date-fns for date utilities
- **Carousel**: Embla Carousel React for image carousels

## Backend Dependencies
- **Server Framework**: Express.js with TypeScript support
- **Database**: Drizzle ORM with Neon Database serverless PostgreSQL driver
- **Validation**: Zod for schema validation and type inference
- **Development**: tsx for TypeScript execution, esbuild for production builds
- **Session Management**: connect-pg-simple for PostgreSQL session storage

## Development Tools
- **Build System**: Vite with React plugin and runtime error overlay
- **TypeScript**: Full TypeScript support with strict configuration
- **Code Quality**: ESLint configuration implied by modern React setup
- **Replit Integration**: Replit-specific plugins for development environment

## Third-Party Services
- **Database**: Neon Database (serverless PostgreSQL)
- **Font Loading**: Google Fonts for typography
- **External Assets**: Unsplash for placeholder images
- **Social Platforms**: Integration points for Twitter, Telegram, Discord, GitHub, LinkedIn

The application is structured to easily integrate with additional services like email providers for newsletter functionality, analytics platforms, and cryptocurrency APIs for real-time token data.