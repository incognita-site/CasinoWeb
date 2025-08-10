# Overview

Golden Palace Casino is a luxury online Telegram Web App featuring classic casino games with cryptocurrency integration. The application provides an elegant gaming experience with slots, blackjack, and roulette games, complete with user balance management and transaction history tracking.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with React 18 and TypeScript, utilizing a modern component-based architecture:

- **UI Framework**: shadcn/ui components with Radix UI primitives for accessible, customizable interfaces
- **Styling**: Tailwind CSS with a luxury gold and black theme optimized for dark mode
- **State Management**: TanStack Query v5 for server state management with intelligent caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
The server follows a RESTful API design pattern built on Express.js:

- **Framework**: Express.js with TypeScript for type safety
- **Storage**: In-memory storage implementation with interface abstraction for easy database migration
- **API Routes**: Modular route structure separating player management, game logic, and transaction handling
- **Data Validation**: Zod schemas for runtime type checking and validation
- **Session Management**: Express sessions with PostgreSQL session store ready for production

## Database Design
Comprehensive schema supporting casino operations:

- **Players**: User authentication, balance tracking, and profile management
- **Game States**: Persistent storage for active game sessions across slots, blackjack, and roulette
- **Game History**: Complete audit trail of all game sessions with results and metadata
- **Transactions**: Cryptocurrency deposit and withdrawal tracking
- **Withdrawal Requests**: Managed withdrawal workflow with status tracking

## Game Logic Architecture
Each game implements a consistent interface pattern:

- **Slots**: Symbol-based reels with weighted randomization and configurable payouts
- **Blackjack**: Standard 21 rules with dealer AI and card counting logic
- **Roulette**: European-style wheel with multiple betting options and payout calculations

## Telegram Integration
Native Telegram Web App features:

- **Authentication**: Seamless user identification through Telegram's initData
- **UI Adaptation**: Theme matching and viewport optimization for mobile devices
- **Native Controls**: Integration with Telegram's main button and back button functionality

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL serverless database with connection pooling
- **Drizzle ORM**: Type-safe database operations with schema migrations
- **connect-pg-simple**: PostgreSQL session store for production deployments

## UI and Styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first styling with CSS variables for theming
- **Lucide React**: Consistent icon library with extensive symbol coverage

## Development Tools
- **Vite**: Fast build tool with hot module replacement and TypeScript support
- **ESBuild**: Production bundling for server-side code
- **TSX**: TypeScript execution for development server

## Telegram Platform
- **Telegram Web Apps API**: Native integration with Telegram's web app platform
- **@send Bot Integration**: Planned cryptocurrency payment processing through Telegram bots

## State Management
- **TanStack Query**: Server state synchronization with background updates and caching
- **React Hook Form**: Form state management with validation integration

The architecture prioritizes scalability and maintainability, with clear separation between game logic, data persistence, and user interface components. The modular design allows for easy addition of new games and payment methods.