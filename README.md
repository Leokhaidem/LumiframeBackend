# LumiFrame Backend

A modern portfolio management backend built with Node.js, Express, TypeScript, Prisma, and Better Auth.

## Features

- **Better Auth Integration**: Modern authentication with email/password and OAuth support
- **Prisma ORM**: Type-safe database operations with PostgreSQL
- **TypeScript**: Full type safety throughout the application
- **Express.js**: Fast and minimal web framework
- **Portfolio Management**: Create and manage portfolios, projects, and photos
- **Template System**: Pre-built templates for portfolios

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Better Auth
- **Validation**: Built-in TypeScript types

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your database URL and other configuration.

4. Set up the database:
   ```bash
   npm run db:generate
   npm run db:push
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication (Better Auth)
- `POST /api/auth/sign-up` - User registration
- `POST /api/auth/sign-in` - User login
- `POST /api/auth/sign-out` - User logout
- `GET /api/auth/session` - Get current session
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password
- `GET /api/auth/sign-in/google` - Google OAuth
- `GET /api/auth/sign-in/github` - GitHub OAuth

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/upgrade` - Upgrade user plan
- `DELETE /api/users/account` - Delete user account
- `GET /api/users/stats` - Get user statistics

### Portfolio Management
- `POST /api/portfolios` - Create portfolio
- `GET /api/portfolios` - Get user portfolios
- `GET /api/portfolios/:id` - Get portfolio by ID
- `PUT /api/portfolios/:id` - Update portfolio
- `DELETE /api/portfolios/:id` - Delete portfolio

### Project Management
- `POST /api/projects` - Create project
- `GET /api/projects/portfolio/:portfolioId` - Get projects by portfolio
- `GET /api/projects/:id` - Get project by ID
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Photo Management
- `POST /api/photos` - Add photo
- `POST /api/photos/bulk` - Add multiple photos
- `GET /api/photos/project/:projectId` - Get photos by project
- `PUT /api/photos/:id` - Update photo
- `DELETE /api/photos/:id` - Delete photo

### Templates
- `GET /api/templates` - Get all templates
- `GET /api/templates/:id` - Get template by ID

## Database Schema

The application uses the following main models:

- **User**: User accounts with authentication
- **Session**: User sessions managed by Better Auth
- **Account**: OAuth accounts
- **Verification**: Email verification tokens
- **Portfolio**: User portfolios
- **Project**: Projects within portfolios
- **Photo**: Photos within projects
- **Template**: Portfolio templates

## Authentication

This application uses Better Auth for authentication, which provides:

- Email/password authentication
- OAuth integration (Google, GitHub)
- Session management
- Password hashing
- Email verification (optional)

## Development

### Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

### Project Structure

```
src/
├── controllers/     # Route controllers
├── middleware/     # Express middleware
├── routes/         # API routes
├── services/       # Business logic
├── lib/           # Configuration and utilities
├── prisma/        # Database client
└── index.ts       # Application entry point
```

## Environment Variables

Required environment variables:

- `DATABASE_URL` - PostgreSQL connection string
- `BETTER_AUTH_SECRET` - Secret key for Better Auth
- `BETTER_AUTH_URL` - Application URL
- `CLIENT_URL` - Frontend URL for CORS

Optional OAuth variables:

- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` - Google OAuth client secret
- `GITHUB_CLIENT_ID` - GitHub OAuth client ID
- `GITHUB_CLIENT_SECRET` - GitHub OAuth client secret

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.

