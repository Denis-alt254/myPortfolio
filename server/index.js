const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

async function initializeDatabase() {
  await pool.query(
    `CREATE TABLE IF NOT EXISTS contacts (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`
  );

  await pool.query(
    `CREATE TABLE IF NOT EXISTS projects (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      link VARCHAR(1024) NOT NULL
    );`
  );

  const { rowCount } = await pool.query('SELECT id FROM projects LIMIT 1');
  if (rowCount === 0) {
    await pool.query(
      `INSERT INTO projects (title, description, link) VALUES
        ($1, $2, $3),
        ($4, $5, $6);`,
      [
        'JobHive',
        'A platform connecting employers and job seekers with job posting, resume review, and candidate communication features.',
        'https://github.com/Denis-alt254/jobhive2.git',
        'To-Do App',
        'A productivity tool to manage tasks, deadlines, reminders, and progress tracking with a clean interface.',
        'https://github.com/Denis-alt254/VSSamble/blob/main/todolist.c'
      ]
    );
  }
}

initializeDatabase().catch((error) => {
  console.error('Database initialization failed:', error);
  process.exit(1);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/projects', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, title, description, link FROM projects ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to load projects' });
  }
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3) RETURNING id, created_at',
      [name, email, message]
    );

    res.status(201).json({ success: true, contactId: result.rows[0].id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to save contact message.' });
  }
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
