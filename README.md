# Login Dashboard GraphQL

React application with GraphQL authentication and data dashboard.

## Stack

- **React 18.3.1** + **TypeScript 5.6.2**
- **Vite 5.4.1** (build tool)
- **Apollo Client 3.10.8** (GraphQL)
- **React Router DOM 6.26.1** (routing)

## Features

- JWT authentication with protected routes
- Login/signup forms with validation
- Dashboard with paginated data table
- Dark theme responsive UI
- Local storage session persistence

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file:
   ```env
   VITE_GRAPHQL_ENDPOINT=your_graphql_endpoint_here
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run preview` - Preview build
- `npm run typecheck` - Type checking

## Test Credentials

- **Email**: test@gmail.com
- **Username**: testuser  
- **Password**: 1234567989

## Development

**Time Spent**: 3 hours

**AI Tools Used**: ChatGPT for code generation, Cursor for debugging

**Key Challenges**:
- GraphQL authentication headers (15 min)
- TypeScript type safety (20 min)
- State management (10 min)
- Responsive design (15 min)

## Project Structure

```
src/
├── apollo/           # GraphQL client & operations
├── components/       # Reusable UI components
├── context/          # Authentication context
├── pages/            # Login, signup, dashboard
├── styles/           # Global CSS
└── utils/            # Constants & storage
```
