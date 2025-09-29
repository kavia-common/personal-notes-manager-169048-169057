# Personal Notes Manager - Notes API Backend

This service provides RESTful endpoints to create, view, edit, and delete personal notes.

Style: Ocean Professional (modern, clean).  
Docs: Swagger UI available at /docs when the service is running.

## Endpoints

- GET /              -> Health check
- GET /health/db     -> Database health
- GET /api/notes     -> List notes (query: archived, search, limit, offset)
- POST /api/notes    -> Create note
- GET /api/notes/:id -> Get note by ID
- PATCH /api/notes/:id -> Update note (partial)
- DELETE /api/notes/:id -> Delete note

## Request Schemas

- NoteCreateInput: { title: string, content: string, color?: string, isArchived?: boolean }
- NoteUpdateInput: Partial of create input (at least one field)

## Environment

Copy .env.example to .env and set values:
- PORT, HOST, NODE_ENV
- NOTES_DB_HOST, NOTES_DB_PORT, NOTES_DB_USER, NOTES_DB_PASSWORD, NOTES_DB_NAME
- Optional pool: NOTES_DB_MIN_POOL, NOTES_DB_MAX_POOL, NOTES_DB_IDLE_TIMEOUT_MS

## Database

This service uses PostgreSQL via the `pg` package. On startup, it ensures the `notes` table exists.

Table: notes
- id SERIAL PK
- title VARCHAR(255) NOT NULL
- content TEXT NOT NULL
- color VARCHAR(32)
- is_archived BOOLEAN DEFAULT FALSE
- created_at TIMESTAMPTZ DEFAULT NOW()
- updated_at TIMESTAMPTZ DEFAULT NOW()

## Run

- Install dependencies
- Start DB (notes_database) and ensure connectivity via env vars
- Start service: `npm run dev` or `npm start`
- Open /docs to explore API

```sh
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Sample","content":"Hello"}'
```
