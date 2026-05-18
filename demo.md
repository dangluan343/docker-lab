# Walkthrough Guide - Docker Fullstack Presentation Demo

Welcome! This guide is designed to walk you through running, verifying, and presenting the minimal fullstack Docker demo at your Dockerpresentation.

## 🔗 Quick File Navigation
Here are all the key files in your workspace for easy reference during the demo:
- **Compose Orchestrator**: [docker-compose.yml](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/docker-compose.yml)
- **Environment Settings**: [.env](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/.env)
- **Project Documentation**: [README.md](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/README.md)
- **Nginx Reverse Proxy Config**: [nginx/nginx.conf](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/nginx/nginx.conf)
- **Backend API**:
  - [backend/index.js](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/backend/index.js) (Express endpoints, database/cache connections)
  - [backend/Dockerfile](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/backend/Dockerfile) (Node.js Alpine build recipe)
  - [backend/package.json](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/backend/package.json)
- **Frontend Dashboard**:
  - [frontend/index.html](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/frontend/index.html) (Glassmorphic interactive learning dashboard)
  - [frontend/index.js](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/frontend/index.js) (Static server configuration)
  - [frontend/Dockerfile](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/frontend/Dockerfile)
  - [frontend/package.json](file:///c:/Users/luanluan/work/bitbucket/gen_dx_converter/docker-demo/frontend/package.json)

---

## 🚀 How to Run the Presentation Demo

### Step 1: Fire up the Containers
In a terminal inside `docker-demo`, launch the orchestrator:
```bash
docker compose up -d --build
```
This builds your frontend/backend Node images from scratch, downloads Postgres/Redis/Nginx, connects them on a virtual bridge network, and spins them up.

### Step 2: Open the Interactive Learning Dashboard
Open your web browser and navigate to:
👉 **[http://localhost](http://localhost)** (Port 80)

You will be greeted by a **premium, deep-space dark-mode dashboard** featuring:
- **Interactive Visual Flow**: Visual cards representing the Client, Nginx proxy, Backend Node server, Postgres, and Redis.
- **Pulsing Diagnostics**: Real-time status indicators that light up step-by-step as requests flow from one container to another!
- **Interactive Learning Cards**: Clicking on *Dockerfile, Image, Compose, Network, or Volume* opens a neat explanation box, making it perfect to present live.

### Step 3: Demonstrate Database Persistence
1. Load the page at `http://localhost`. Notice the **Redis Hit Count** increments (e.g. `1`, `2`, `3`).
2. Now, stop the cache container or restart compose:
   ```bash
   docker compose restart
   ```
3. Refresh the page. You will see Postgres connection time and Redis page views fetch successfully!
4. To prove Postgres data is **persistent** via volumes:
   - Destroy the system completely: `docker compose down`
   - Start it back up: `docker compose up -d`
   - Refresh the page: the PostgreSQL container was deleted and replaced, but the volume is retained on your host disk, demonstrating Docker Volume preservation!

---

## 📈 DockerPresentation Cheat Sheet

Use these exact terminal commands during your live demo to show the audience what's happening under the hood:

| Action / Goal | Command | What to point out to the audience |
| :--- | :--- | :--- |
| **Start everything** | `docker compose up -d` | "Notice how one command downloads and starts 5 separate, isolated operating systems." |
| **Check health** | `docker ps` | "See the container IDs, names, status, and port bindings. Only Nginx has port 80 exposed directly to the outside host." |
| **Stream logs** | `docker compose logs -f backend` | "Here are the live Express logs showing when Node successfully established a TCP socket to Redis and Postgres using only service hostnames." |
| **Query Redis** | `docker exec -it docker-demo-redis redis-cli` | "Let's log inside our running Redis container and query the memory cache directly. Type `get page_views` to see the live page hit counter." |
| **Teardown** | `docker compose down` | "This safely stops services and deletes the virtual container runtimes and the virtual network bridge, leaving our host computer clean." |
