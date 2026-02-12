# Inventory Backend API

A high-performance, professional backend service built with Node.js, Express, and TypeScript for managing inventory and logistics operations.

## ✨ Features

- **Express 5.x**: Using the latest Express version with better error handling.
- **Robust Schema Validation**: Powered by [Zod](https://zod.dev/).
- **API Documentation**: Interactive Swagger/OpenAPI documentation.
- **Security First**: Helmet, CORS, and rate limiting out of the box.
- **Graceful Shutdown**: Handles SIGINT/SIGTERM for clean resource cleanup.
- **Typing-Safe**: Fully implemented in TypeScript.
- **Unit & Integration Testing**: Powered by Vitest and Supertest.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (>= 22.20.0)
- [pnpm](https://pnpm.io/) (>= 10.x)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/mohit838/inventory-backend-api.git
   cd inventory-backend-api
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   _Edit `.env` or create `.env.local` to match your local setup._

### Environment Profiles

The API supports multiple environment profiles via `.env.local` and `.env.prod`. See [DEV_GUIDE.md](file:///mnt/413A45FF38E5AB1F/git_repos/inventory-backend-api/DEV_GUIDE.md) for more details.

### Development

Run the development server with hot-reload:

```bash
pnpm dev
```

### Build & Production

Build the project:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

## 🛠️ Commands

| Command           | Description                             |
| :---------------- | :-------------------------------------- |
| `pnpm dev`        | Start development server with tsx watch |
| `pnpm build`      | Bundle the application using tsup       |
| `pnpm start`      | Run the compiled production build       |
| `pnpm test`       | Run all tests using Vitest              |
| `pnpm lint`       | Run ESLint check and fix issues         |
| `pnpm format:fix` | Format code using Prettier              |

## 📁 Project Structure

```text
src/
├── config/         # Environment configuration
├── docs/           # Swagger/OpenAPI setup
├── lib/            # External services (Email, etc.)
├── middlewares/    # Custom Express middlewares
├── routes/         # API route handlers
├── tests/          # Integration & unit tests
├── types/          # Global type definitions
├── utils/          # Shared helper functions
├── app.ts          # Express app factory
└── server.ts       # Server entry point
```

## 📜 License

Distributed under the ISC License. See `LICENSE` for more information.

---

Created by [Mohitul Islam](https://github.com/mohit838)
