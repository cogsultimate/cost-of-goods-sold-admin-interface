const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Load environment variables from .env file

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for all origins (adjust as needed for production)
app.use(cors());
app.use(express.json()); // For parsing application/json

// Environment variables for RapidAPI backend
const RAPIDAPI_ACTUAL_BASE_URL = process.env.RAPIDAPI_ACTUAL_BASE_URL;
const X_RAPIDAPI_KEY = process.env.X_RAPIDAPI_KEY;
const X_RAPIDAPI_HOST = process.env.X_RAPIDAPI_HOST;

if (!RAPIDAPI_ACTUAL_BASE_URL || !X_RAPIDAPI_KEY || !X_RAPIDAPI_HOST) {
  console.log(JSON.stringify(process.env));
  console.error('Missing one or more RapidAPI environment variables. Please check your .env file.');
  process.exit(1);
}

console.log(`Worker starting with RapidAPI Base URL: ${RAPIDAPI_ACTUAL_BASE_URL}`);

// Proxy route
// Frontend will call this worker at /proxy/some/endpoint
app.all('/proxy/*', async (req, res) => {
  const targetPath = req.params[0]; // Get the part of the URL after /proxy/
  const targetUrl = `${RAPIDAPI_ACTUAL_BASE_URL}/${targetPath}${req.url.replace(`/proxy/${targetPath}`, '')}`;

  console.log(`[Worker] Proxying request: ${req.method} ${req.url} -> ${targetUrl}`);

  try {
    const headers = {
      'Content-Type': 'application/json',
      'X-RapidAPI-Key': X_RAPIDAPI_KEY,
      'X-RapidAPI-Host': X_RAPIDAPI_HOST,
      // Forward other headers from the original request, except those handled by RapidAPI
      ...Object.fromEntries(
        Object.entries(req.headers).filter(
          ([key]) => !['host', 'connection', 'content-length', 'x-rapidapi-key', 'x-rapidapi-user', 'x-rapidapi-host'].includes(key.toLowerCase())
        )
      ),
    };

    const fetchOptions = {
      method: req.method,
      headers: headers,
      body: req.method !== 'GET' && req.method !== 'HEAD' ? JSON.stringify(req.body) : undefined,
    };

    // Use the native global fetch
    const response = await fetch(targetUrl, fetchOptions);

    // Forward all headers from the RapidAPI response back to the client
    response.headers.forEach((value, name) => {
      res.setHeader(name, value);
    });

    res.status(response.status).json(await response.json());
  } catch (error) {
    console.error('[Worker] Proxy error:', error);
    res.status(500).json({ error: true, message: 'Failed to proxy request to RapidAPI backend.' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'api-proxy-worker' });
});

// Catch-all for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: true, message: 'Route not found.' });
});

app.listen(PORT, () => {
  console.log(`API Proxy Worker listening on port ${PORT}`);
});