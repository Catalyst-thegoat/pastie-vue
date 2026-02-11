const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = 3021;

app.use(express.json());

// Serve static files from Vite build
app.use(express.static(path.join(__dirname, 'dist')));

// Initialize database
const db = new Database(path.join(__dirname, 'pastie.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS pastes (
    id TEXT PRIMARY KEY,
    title TEXT,
    content TEXT NOT NULL,
    language TEXT DEFAULT 'plaintext',
    expires_at DATETIME,
    views INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Generate short ID
function generateId(length = 8) {
  return crypto.randomBytes(length).toString('hex').substring(0, length);
}

// API Routes

// Create paste
app.post('/api/pastes', (req, res) => {
  const { title, content, language, expires_in } = req.body;
  
  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'Content is required' });
  }
  
  const id = generateId();
  let expiresAt = null;
  
  if (expires_in === '1h') {
    expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  } else if (expires_in === '1d') {
    expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  } else if (expires_in === '1w') {
    expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  }
  
  const stmt = db.prepare(`
    INSERT INTO pastes (id, title, content, language, expires_at)
    VALUES (?, ?, ?, ?, ?)
  `);
  stmt.run(id, title || 'Untitled', content, language || 'plaintext', expiresAt);
  
  res.json({ 
    success: true, 
    id, 
    url: `/view/${id}`,
    short_url: `/${id}`
  });
});

// Get paste
app.get('/api/pastes/:id', (req, res) => {
  const stmt = db.prepare('SELECT * FROM pastes WHERE id = ?');
  const paste = stmt.get(req.params.id);
  
  if (!paste) {
    return res.status(404).json({ error: 'Paste not found' });
  }
  
  // Check expiration
  if (paste.expires_at && new Date(paste.expires_at) < new Date()) {
    db.prepare('DELETE FROM pastes WHERE id = ?').run(req.params.id);
    return res.status(404).json({ error: 'Paste expired' });
  }
  
  // Increment views
  db.prepare('UPDATE pastes SET views = views + 1 WHERE id = ?').run(req.params.id);
  
  res.json(paste);
});

// List recent pastes
app.get('/api/pastes', (req, res) => {
  const stmt = db.prepare(`
    SELECT id, title, language, views, created_at, expires_at
    FROM pastes
    WHERE expires_at IS NULL OR expires_at > datetime('now')
    ORDER BY created_at DESC
    LIMIT 20
  `);
  const pastes = stmt.all();
  res.json(pastes);
});

// Delete paste
app.delete('/api/pastes/:id', (req, res) => {
  const stmt = db.prepare('DELETE FROM pastes WHERE id = ?');
  stmt.run(req.params.id);
  res.json({ success: true });
});

// Raw paste (for embedding)
app.get('/api/pastes/:id/raw', (req, res) => {
  const stmt = db.prepare('SELECT content FROM pastes WHERE id = ?');
  const paste = stmt.get(req.params.id);
  
  if (!paste) {
    return res.status(404).send('Not found');
  }
  
  res.set('Content-Type', 'text/plain');
  res.send(paste.content);
});

// Stats
app.get('/api/stats', (req, res) => {
  const total = db.prepare('SELECT COUNT(*) as count FROM pastes').get().count;
  const totalViews = db.prepare('SELECT SUM(views) as views FROM pastes').get().views || 0;
  
  res.json({
    total_pastes: total,
    total_views: totalViews
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// Serve Vue app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Pastie Vue - Code Snippet Sharing running on port ${PORT}`);
  console.log(`📝 Share code instantly`);
});
