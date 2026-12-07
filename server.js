const path = require('path');
const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const PORT = 3000;

// Connect to SQLite database
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'tasks.db');
const db = new Database(DB_PATH);

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Create table if it doesn't exist
db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL
    )
`);

// GET API: Retrieve all tasks
app.get('/api/tasks', (req, res) => {
    const tasks = db.prepare('SELECT * FROM tasks').all();
    res.json(tasks);
});

// POST API: Save a new task
app.post('/api/tasks', (req, res) => {
    const { title } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({ error: 'Task title is required' });
    }

    const result = db.prepare(
        'INSERT INTO tasks (title) VALUES (?)'
    ).run(title.trim());

    const newTask = db.prepare(
        'SELECT * FROM tasks WHERE id = ?'
    ).get(result.lastInsertRowid);

    res.status(201).json(newTask);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
