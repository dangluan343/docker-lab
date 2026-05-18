/**
 * DOCKER CONCEPT: Service Discovery & Networking
 * In a Docker Compose network, containers can talk to each other using their service names
 * defined in docker-compose.yml as hostnames.
 * Instead of connecting to 'localhost', the backend connects to 'postgres' and 'redis'.
 */

const express = require('express');
const { Pool } = require('pg');
const redis = require('redis');

const app = express();
const port = process.env.PORT || 5000;

// Enable JSON middleware
app.use(express.json());

// 1. Configure PostgreSQL Connection
// These environment variables are injected into the container by Docker Compose at runtime.
const pgPool = new Pool({
  host: process.env.DB_HOST || 'postgres',
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres_password',
  database: process.env.DB_NAME || 'docker_db',
  // Attempt to connect for up to 10 seconds (useful during cold starts)
  connectionTimeoutMillis: 5000,
});

// 2. Configure Redis Connection
// 'redis://redis:6379' uses 'redis' as the hostname, which Docker resolves to the Redis container.
const redisClient = redis.createClient({
  url: `redis://${process.env.REDIS_HOST || 'redis'}:${process.env.REDIS_PORT || '6379'}`
});

redisClient.on('error', (err) => console.error('Redis Client Error', err));

// Self-invoking function to connect to Redis
(async () => {
  try {
    await redisClient.connect();
    console.log('Connected to Redis cache successfully');
  } catch (error) {
    console.error('Failed to connect to Redis:', error.message);
  }
})();

// 3. API Endpoint: /api/status
app.get('/api/status', async (req, res) => {
  let dbStatus = 'Disconnected';
  let dbTime = null;
  let redisStatus = 'Disconnected';
  let pageViews = 0;

  // Test PostgreSQL Connection & Query Uptime
  try {
    const result = await pgPool.query('SELECT NOW() as current_time;');
    dbStatus = 'Connected';
    dbTime = result.rows[0].current_time;
  } catch (err) {
    console.error('Database connection error:', err.message);
    dbStatus = `Disconnected: ${err.message}`;
  }

  // Test Redis Connection & Increment View Counter
  try {
    if (redisClient.isOpen) {
      redisStatus = 'Connected';
      // Increment page_views key in Redis
      pageViews = await redisClient.incr('page_views');
    }
  } catch (err) {
    console.error('Redis connection error:', err.message);
    redisStatus = `Disconnected: ${err.message}`;
  }

  // Return full status JSON
  res.json({
    status: 'success',
    message: 'Greetings from the Backend Node.js API!',
    timestamp: new Date().toISOString(),
    services: {
      database: {
        name: 'PostgreSQL',
        status: dbStatus,
        currentTime: dbTime,
        host: process.env.DB_HOST || 'postgres'
      },
      cache: {
        name: 'Redis',
        status: redisStatus,
        pageViews: pageViews,
        host: process.env.REDIS_HOST || 'redis'
      }
    },
    containerInfo: {
      hostname: require('os').hostname(),
      platform: process.platform,
      nodeVersion: process.version
    }
  });
});

// Start API Server
app.listen(port, () => {
  console.log(`Backend server is running on port ${port}`);
});
