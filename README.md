# DocuMind - AI-Powered Document Intelligence Platform

A full-stack document management platform with AI-powered summaries, auto-tagging, and conversational Q&A using Anthropic Claude. Built with NestJS, GraphQL, MongoDB, and React.

## Features

- **Document Management** - Create, edit, organize, and search documents
- **Collections** - Group documents into color-coded collections
- **AI Summaries** - Generate intelligent summaries using Claude AI
- **Auto-Tagging** - Automatically tag documents based on content analysis
- **Conversational Q&A** - Chat with your document collections using AI
- **Full-Text Search** - MongoDB text indexes for fast document search
- **Background Jobs** - BullMQ + Redis for async AI processing
- **Authentication** - JWT-based auth with Passport.js

## Tech Stack

### Server
- **NestJS** - TypeScript backend framework
- **MongoDB + Mongoose** - Document database with ODM
- **GraphQL (Apollo Server)** - API layer
- **Passport.js + JWT** - Authentication
- **BullMQ + Redis** - Background job processing
- **Anthropic Claude SDK** - AI capabilities
- **class-validator + Zod** - Input validation

### Client
- **React 18** - UI library
- **Vite** - Build tool
- **Apollo Client** - GraphQL client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Router** - Client-side routing

### Infrastructure
- **Docker Compose** - Container orchestration
- **MongoDB 7** - Database
- **Redis 7** - Queue backend

## Prerequisites

- Node.js 20+
- Docker & Docker Compose
- Anthropic API key

## Quick Start

### 1. Clone & Setup

```bash
git clone https://github.com/malbinjose/docu-mind.git
cd docu-mind
cp .env.example .env
# Edit .env with your ANTHROPIC_API_KEY and a secure JWT_SECRET
```

### 2. Start Infrastructure

```bash
docker compose up -d mongo redis
```

### 3. Run Server

```bash
cd server
npm install
npm run start:dev
# Server runs at http://localhost:4000/graphql
```

### 4. Run Client

```bash
cd client
npm install
npm run dev
# Client runs at http://localhost:5173
```

### Docker (Full Stack)

```bash
docker compose up --build
```

## API Overview

### Authentication
| Mutation | Description |
|---|---|
| `register(input)` | Create account, returns JWT |
| `login(input)` | Sign in, returns JWT |

### Documents
| Operation | Description |
|---|---|
| `documents(collectionId?)` | List user documents |
| `document(id)` | Get single document |
| `createDocument(input)` | Create document |
| `updateDocument(id, input)` | Update document |
| `deleteDocument(id)` | Delete document |

### Collections
| Operation | Description |
|---|---|
| `collections` | List user collections |
| `collection(id)` | Get single collection |
| `createCollection(input)` | Create collection |
| `updateCollection(id, input)` | Update collection |
| `deleteCollection(id)` | Delete collection |

### AI & Search
| Operation | Description |
|---|---|
| `search(query, limit?)` | Full-text search |
| `summarizeDocument(id)` | AI summary via Claude |
| `autoTag(id)` | AI auto-tagging |
| `askQuestion(collectionId, question)` | Q&A with collection |
| `chatHistory(collectionId)` | Get chat history |

## Security

- bcryptjs password hashing (12 rounds)
- JWT authentication (24h expiry)
- GraphQL auth guard on all protected resolvers
- Input validation via class-validator DTOs
- AI response validation via Zod schemas
- Rate limiting via @nestjs/throttler
- Helmet security headers
- CORS restricted to client origin
- Mongoose query sanitization
- Docker: non-root user, multi-stage builds
- Environment variable validation at startup

## Testing

```bash
cd server
npm run test:e2e
```

## Project Structure

```
docu-mind/
├── server/           # NestJS API
│   ├── src/
│   │   ├── auth/     # JWT auth, guards, strategies
│   │   ├── users/    # User schema & service
│   │   ├── documents/# Document CRUD
│   │   ├── collections/# Collection CRUD
│   │   ├── ai/       # Claude AI, BullMQ processor
│   │   └── search/   # Full-text search
│   └── test/         # E2E tests
├── client/           # React SPA
│   └── src/
│       ├── components/# Reusable UI components
│       ├── pages/     # Route pages
│       ├── graphql/   # Queries & mutations
│       └── lib/       # Apollo client, auth utils
└── docker-compose.yml
```

## License

MIT
