# 🐋 Minimal Fullstack Docker & Docker Compose Demo

A minimal, visual, and highly educational multi-container demonstration project designed for **DockerPresentations** or **learning Docker from scratch**.

This project connects **5 key containers** working seamlessly in an isolated network:
1. **Nginx** (Reverse Proxy Gateway)
2. **Frontend** (Static Node/Express Web Server serving an interactive dashboard)
3. **Backend** (Node/Express API with PG and Redis database connectivity)
4. **PostgreSQL** (Relational Database)
5. **Redis** (In-Memory Key-Value Cache)

---

## 📂 Project Structure

```text
docker-demo/
├── .env                  # Port mappings, credentials & hosts
├── docker-compose.yml    # Master container orchestration configuration
├── nginx/
│   └── nginx.conf        # Nginx gateway reverse-proxy routing rules
├── backend/
│   ├── Dockerfile        # Recipe for the Node API Image
│   ├── index.js          # Express server with DB/Cache drivers
│   └── package.json      # Express, pg (Postgres), redis dependencies
└── frontend/
    ├── Dockerfile        # Recipe for the static Frontend Server Image
    ├── index.html        # Interactive Glassmorphic Learning Dashboard UI
    ├── index.js          # Express app serving index.html
    └── package.json      # Express dependency
```

---

## 🛠️ Step 1: Getting Started (The Essential Commands)

Open your terminal in the `docker-demo` directory and run these commands to manage your containers:

### 1. Launch the Application
Builds any custom Dockerfiles, downloads official images, creates the network, mounts volumes, and starts all containers in the background.
```bash
docker compose up -d --build
```
> **What do these flags mean?**
> - `-d` (Detached mode): Runs containers in the background, freeing up your terminal.
> - `--build`: Forces Docker to rebuild custom images (important if you changed backend/frontend source code).

### 2. View Active Containers
Checks which containers are currently running, their state, and which port mappings they have exposed to your computer.
```bash
docker ps
```
*Expected Output:*
```text
CONTAINER ID   IMAGE                 COMMAND                  STATUS         PORTS                NAMES
8f9e7a6b5c4d   nginx:alpine          "/docker-entrypoint.…"   Up 2 minutes   0.0.0.0:80->80/tcp   docker-demo-nginx
7a6b5c4d3e2f   docker-demo-frontend  "docker-entrypoint.s…"   Up 2 minutes   3000/tcp             docker-demo-frontend
6b5c4d3e2f1a   docker-demo-backend   "docker-entrypoint.s…"   Up 2 minutes   5000/tcp             docker-demo-backend
5c4d3e2f1a0b   postgres:alpine       "docker-entrypoint.s…"   Up 2 minutes   5432/tcp             docker-demo-postgres
4c3d2e1f0a9b   redis:alpine          "docker-entrypoint.s…"   Up 2 minutes   6379/tcp             docker-demo-redis
```

### 3. Read Container Logs
Displays the console printouts from a specific container. Invaluable for debugging database connections or server crashes!
```bash
# View all container logs together
docker compose logs -f

# View logs for the backend container only
docker compose logs -f backend
```
> **What does `-f` mean?**
> - `-f` (Follow logs): Streams the console output live as it happens.

### 4. Execute Commands inside a Container
Run interactive commands directly inside a running container's shell environment. Excellent for testing database queries or cache values!
```bash
# Open an interactive PostgreSQL CLI terminal
docker exec -it docker-demo-postgres psql -U postgres -d docker_db

# Open an interactive Redis CLI terminal to see stored keys
docker exec -it docker-demo-redis redis-cli
```
*Inside Redis CLI, type `KEYS *` then `GET page_views` to verify the cache values manually!*

### 5. Tear Down the System
Stops all containers and deletes them along with the virtual network. (Note: Your persistent Postgres database volume is saved on your computer!).
```bash
docker compose down
```

---

## 🧠 Core Docker Concepts Explained

### 1. Dockerfile
A **Dockerfile** is a step-by-step recipe that instructs Docker on how to compile a software application into a standard **Docker Image**.
- Think of it as a **build script**.
- **Important Instructions:**
  - `FROM`: Loads a base system template (e.g. `node:20-alpine`).
  - `WORKDIR`: Sets the working directory inside the container space.
  - `COPY`: Copies files from your local computer into the container.
  - `RUN`: Executes terminal commands during the build phase (e.g. `npm install`).
  - `CMD`: The final command that runs *whenever a container is created from the image*.

### 2. Image vs. Container
- **Docker Image**: A read-only snapshot containing the operating system, code, runtimes, and dependencies. It is static and inert. (Equivalent to a **Class** in Object-Oriented Programming).
- **Docker Container**: A live, isolated, running instance of an Image. It executes the code in real-time. (Equivalent to an **Object Instance** of a class). You can run multiple containers side-by-side using the same image!

### 3. Docker Compose
A tool for defining and running multi-container applications. Instead of typing five different complex terminal commands with custom network and volume links, a developer defines everything in a simple file (`docker-compose.yml`).
- Runs, builds, networks, and connects everything in one single click using: `docker compose up`.

### 4. Docker Network
An isolated, private virtual LAN bridge created by Docker inside your computer.
- By default, containers *cannot* be reached by the outside world unless ports are published (`ports:`).
- Inside the network, containers can talk to each other securely using their **Compose service name** as a hostname (e.g., the backend reaches Postgres at `postgres:5432` and Redis at `redis:6379`). Docker automatically runs a DNS server to resolve these names.

### 5. Docker Volume
Containers are **ephemeral** (temporary). When a container is stopped and deleted (`docker compose down`), any files created inside its filesystem are wiped clean.
- A **Volume** maps a directory on your physical computer to a directory inside the container.
- We map `postgres_data` so that your PostgreSQL databases remain saved on your computer's drive even if the Postgres container is completely destroyed and recreated.

---

## 🔄 The Request Lifecycle (Visual Flow)

When you open `http://localhost` in your browser and click "Refresh Diagnostics", here is exactly what happens behind the scenes:

```text
  [1] Client Browser (Localhost Port 80)
           │
           ▼
  [2] Nginx Container (Port 80) -- Acts as Reverse Proxy
      ├── Routes "/" ──────────────► [3] Frontend Container (Port 3000)
      │                                  (Serves index.html dashboard)
      │
      └── Routes "/api/status" ────► [4] Backend Container (Port 5000)
                                         (Runs Node/Express API)
                                             │
                                             ├───► [5] Redis Cache (Port 6379)
                                             │         (Increments View Counter)
                                             │
                                             └───► [6] Postgres DB (Port 5432)
                                                       (Queries SELECT NOW())
```

1. **User Action**: The client browser requests the main page or invokes the API.
2. **Reverse Proxying**: Nginx acts as the single public gateway on port `80`. It looks at the request path:
   - If the request is for the webpage (`/`), Nginx proxies it to the `frontend` container on port `3000`.
   - If the request is an API call (`/api/status`), Nginx proxies it to the `backend` container on port `5000`.
3. **Database Queries**: The backend receives the request and interacts with:
   - **Postgres** (queries standard database time).
   - **Redis** (increments the counter key `page_views` and receives the new hit count).
4. **Response Delivery**: The backend aggregates the results into a JSON payload and sends it back to Nginx, which sends it back to the client's browser. The dashboard's visual nodes light up sequentially in real-time to demonstrate this flow!
