
# Release Checklist Tool

A full-stack Release Checklist Tool built using React, GraphQL, Node.js, Express and PostgreSQL.

The application helps teams manage software releases, track deployment progress and maintain a checklist of important release activities.

## Features

- Create a new release.
- View all releases.
- Update additional release information.
- Delete releases with confirmation.
- Track release checklist progress.
- Mark checklist steps as completed or incomplete.
- Automatically calculate release status.
- Display total, planned, ongoing and completed releases.
- Responsive dashboard interface.

## Tech Stack

### Frontend
- React
- Vite
- Bootstrap
- Apollo Client
- GraphQL

### Backend
- Node.js
- Express.js
- Apollo Server
- GraphQL

### Database
- PostgreSQL
- Neon PostgreSQL

### Testing and Tools
- Node.js Test Runner
- Docker
- Git and GitHub

## Release Status Logic

Release status is calculated automatically based on completed checklist steps.

- Planned: No checklist steps completed.
- Ongoing: At least one step completed, but not all.
- Done: All checklist steps completed.

## Project Structure

```text
release-checklist/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── graphql/
│   │   ├── resolvers/
│   │   └── utils/
│   ├── tests/
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   └── graphql/
│   └── package.json
├── docker-compose.yml
├── .gitignore
└── README.md

## GraphQL API

### Queries

- `releases`: Fetch all releases.
- `release(id: ID!)`: Fetch a release by ID.

### Mutations

- `createRelease`: Create a new release.
- `updateReleaseInfo`: Update additional information.
- `toggleReleaseStep`: Check or uncheck a checklist step.
- `deleteRelease`: Delete a release.

## Local Setup

### Prerequisites

- Node.js
- npm
- PostgreSQL database

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd release-checklist
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
DATABASE_URL=YOUR_POSTGRESQL_CONNECTION_STRING
PORT=4000
```

Start backend:

```bash
npm run dev
```

Backend GraphQL endpoint:

`http://localhost:4000/graphql`

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL shown by Vite in your browser.

## Automated Tests

Run backend tests:

```bash
cd backend
npm test
```

## Docker

Build and run the backend using Docker Compose:

```bash
docker compose up --build
```

Make sure the `DATABASE_URL` environment variable is configured in the root `.env` file before running Docker Compose.

## Author

Developed as a Full Stack Development Assignment.
