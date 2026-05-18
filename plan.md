# Implementation Plan - Minimal Fullstack Docker Demo Project

This plan outlines the architecture, file structure, and implementation steps for setting up a highly visual, educational, and minimal fullstack Docker Compose demo project.

## 1. Architecture Overview

We will build a multi-container system that models a standard production setup but uses extremely simple, readable code suitable for a Techday presentation.

```mermaid
graph TD
    User([User Browser]) -->|Port 80| Nginx[nginx: Alpine - Reverse Proxy]
    Nginx -->|/| Frontend[frontend: Node/Express - Static Server]
    Nginx -->|/api| Backend[backend: Node/Express - API]
    Backend -->|Port 5432| Postgres[(postgres: Alpine - Database)]
    Backend -->|Port 6379| Redis[(redis: Alpine - Cache)]

    classDef web fill:#6d28d9,stroke:#a78bfa,stroke-width:2px,color:#fff;
    classDef db fill:#0f766e,stroke:#2dd4bf,stroke-width:2px,color:#fff;
    classDef proxy fill:#b91c1c,stroke:#f87171,stroke-width:2px,color:#fff;
    
    class Nginx proxy;
    class Frontend,Backend web;
    class Postgres,Redis db;
```

### Components:
1. **Nginx (Port 80)**: Acts as a reverse proxy, routes frontend requests (`/`) to the frontend container and API requests (`/api`) to the backend container.
2. **Frontend (Port 3000)**: Serves a beautiful, interactive single-page application built using HTML/CSS/JS (Express-based simple static server). The UI will double as a **Docker Interactive Learning Dashboard**.
3. **Backend (Port 5000)**: An Express API with one endpoint (`/api/status`) that queries PostgreSQL and increments a page hit counter in Redis.
4. **PostgreSQL**: Official lightweight database instance holding sample data.
5. **Redis**: Official lightweight cache instance storing the request/visit count.

---

## 2. Directory Structure

We will create a clean, self-contained directory `docker-demo` inside the workspace:

```text
docker-demo/
├── .env                  # Environment variables for dev/docker
├── docker-compose.yml    # Docker Compose orchestration file
├── README.md             # Rich Markdown guide detailing commands and concepts
├── nginx/
│   └── nginx.conf        # Nginx reverse proxy configuration
├── backend/
│   ├── Dockerfile        # Dockerfile for building the backend image
│   ├── index.js          # Minimal Express API (DB and Cache connections)
│   └── package.json      # Backend dependencies (express, pg, redis)
└── frontend/
    ├── Dockerfile        # Dockerfile for building the frontend image
    ├── index.html        # Interactive, premium glassmorphism learning dashboard
    ├── index.js          # Minimal Express static server to serve index.html
    └── package.json      # Frontend dependencies (express)
```

---

## 3. Key Docker Concepts to Demonstrate & Explain
The UI and the `README.md` will explain:
- **Dockerfile**: The recipe to build a Docker Image.
- **Image vs Container**: The blueprint vs the running instance.
- **Docker Compose**: Orchestration tool for multi-container applications.
- **Docker Network**: Subnet that allows isolated containers to talk to each other by service name (e.g., `http://backend:5000` or `redis://redis:6379`).
- **Docker Volume**: Persistent storage that survives container destruction.
- **Request Lifecycle**: Detailed trace of a client request from the browser through Nginx, Frontend, Backend, to Postgres and Redis.

---

## 4. Design Aesthetics for the Dashboard
To ensure the frontend is stunning and highly engaging:
- **Theme**: Deep space dark mode with a modern violet/indigo/emerald accent palette.
- **Visuals**: Glassmorphism cards with smooth hover transitions, pulsing status indicators for each service, and an interactive architecture visualizer built with clean HTML/CSS.
- **Interactive features**:
  - Live API status fetcher (with smooth animations).
  - Persistence test: page views counter (driven by Redis).
  - PostgreSQL uptime fetcher.
  - Interactive "Docker Concept Cards" that expand to reveal clear explanations of Dockerfile, Images, Containers, Networks, and Volumes.

---

## 5. Execution Plan
1. **Step 1**: Create the directories.
2. **Step 2**: Create the **Backend** (`package.json`, `index.js`, `Dockerfile`).
3. **Step 3**: Create the **Frontend** (`package.json`, `index.js`, `index.html` with premium CSS styling, `Dockerfile`).
4. **Step 4**: Create **Nginx** configuration (`nginx/nginx.conf`).
5. **Step 5**: Create the `.env` file.
6. **Step 6**: Create the orchestrator (`docker-compose.yml`) with comments explaining every line.
7. **Step 7**: Write a high-quality `README.md` containing all command references and architectural explanations.
8. **Step 8**: Verify building and starting the system.
