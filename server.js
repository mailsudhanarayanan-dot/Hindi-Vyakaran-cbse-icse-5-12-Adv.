const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Middleware
app.use(helmet()); // Security headers
app.use(compression()); // Compression
app.use(morgan('combined')); // Logging
app.use(cors()); // CORS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: NODE_ENV
  });
});

// API Routes
app.get('/api/info', (req, res) => {
  res.json({
    name: 'Hindi Vyakaran',
    version: '1.0.0',
    description: 'CBSE & ICSE Hindi Grammar Resource',
    grades: ['5', '6', '7', '8', '9', '10', '11', '12'],
    topics: [
      'संज्ञा (Nouns)',
      'सर्वनाम (Pronouns)',
      'विशेषण (Adjectives)',
      'क्रिया (Verbs)',
      'अव्यय (Adverbs)',
      'कारक (Cases)',
      'काल (Tenses)',
      'मुहावरे (Idioms)',
      'लोकोक्तियाँ (Proverbs)',
      'संधि (Sandhi)',
      'समास (Compound Words)',
      'पद-परिचय (Parts of Speech)'
    ]
  });
});

// Root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource could not be found',
    path: req.path
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: 'Internal Server Error',
    message: NODE_ENV === 'development' ? err.message : 'An error occurred',
    ...(NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║        Hindi Vyakaran - Web Server Started             ║
╚════════════════════════════════════════════════════════╝

📚 Server: http://localhost:${PORT}
🏥 Health: http://localhost:${PORT}/health
📖 API Info: http://localhost:${PORT}/api/info
🔧 Environment: ${NODE_ENV}
⏰ Started: ${new Date().toISOString()}

Press Ctrl+C to stop the server.
  `);
});

module.exports = app;
