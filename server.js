import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';

const app = express();

// MySQL connection pool
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'bharath25',
  database: 'ppm',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// ===== AUTH LOGIN =====
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required' });
    }

    const [rows] = await pool.query('SELECT * FROM u WHERE username = ? AND pwd = ?', [username, password]);
    const user = rows[0];

    if (user) {
      console.log(`✅ User logged in: ${username}`);
      res.json({ success: true, user: { uid: user.uid, username: user.username } });
    } else {
      console.warn(`❌ Login failed for: ${username}`);
      res.status(401).json({ success: false, message: 'Invalid username or password' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Database error occurred', error: error.message });
  }
});

// ===== AUTH REGISTER =====
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required' });
    }

    const [existing] = await pool.query('SELECT * FROM u WHERE username = ?', [username]);
    if (existing.length > 0) {
      console.warn(`❌ Registration failed: username already exists (${username})`);
      return res.status(409).json({ success: false, message: 'Username already exists' });
    }

    const [result] = await pool.query(
      'INSERT INTO u (username, pwd) VALUES (?, ?)',
      [username, password]
    );
    console.log(`✅ User registered - New user ID: ${result.insertId}, username: ${username}`);
    res.json({
      success: true,
      message: 'User created successfully',
      user: { uid: result.insertId, username }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Database error occurred', error: error.message });
  }
});

// ===== AUTH DELETE ACCOUNT =====
app.delete('/api/auth/delete/:uid', async (req, res) => {
  try {
    const uid = req.params.uid;
    const [result] = await pool.query('DELETE FROM u WHERE uid = ?', [uid]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    console.log(`User deleted (UID: ${uid})`);
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ success: false, message: 'Error deleting user', error: error.message });
  }
});

// ===== POLICE GET ALL =====
app.get('/api/police', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM p');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching police records:', error);
    res.status(500).json({ error: error.message });
  }
});

// ===== POLICE GET BY ID ===== ✅
app.get('/api/police/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM p WHERE pid = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Police record not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error('Error fetching police record:', error);
    res.status(500).json({ error: error.message });
  }
});

// ===== POLICE CREATE =====
app.post('/api/police', async (req, res) => {
  try {
    const { name, home, dob, dedstat, missions, batchno, trainloc, mobno, salary, post } = req.body;
    const [result] = await pool.query(
      `INSERT INTO p (name, home, dob, dedstat, missions, batchno, trainloc, mobno, salary, post) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, home, dob, dedstat, missions, batchno, trainloc, mobno, salary, post]
    );
    console.log(`✅ New police record added (PID: ${result.insertId})`);
    res.json({ id: result.insertId, ...req.body });
  } catch (error) {
    console.error('Error creating police record:', error);
    res.status(500).json({ error: error.message });
  }
});

// ===== POLICE UPDATE =====
app.put('/api/police/:id', async (req, res) => {
  try {
    const { name, home, dob, dedstat, missions, batchno, trainloc, mobno, salary, post } = req.body;
    await pool.query(
      `UPDATE p SET name=?, home=?, dob=?, dedstat=?, missions=?, batchno=?, trainloc=?, mobno=?, salary=?, post=? WHERE pid=?`,
      [name, home, dob, dedstat, missions, batchno, trainloc, mobno, salary, post, req.params.id]
    );
    console.log(`✅ Police record updated (PID: ${req.params.id})`);
    res.json({ id: req.params.id, ...req.body });
  } catch (error) {
    console.error('Error updating police record:', error);
    res.status(500).json({ error: error.message });
  }
});

// ===== POLICE DELETE =====
app.delete('/api/police/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM p WHERE pid=?', [req.params.id]);
    console.log(`🗑️ Police record deleted (PID: ${req.params.id})`);
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    console.error('Error deleting police record:', error);
    res.status(500).json({ error: error.message });
  }
});

// ===== CRIMINAL GET ALL =====
app.get('/api/criminals', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM c');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching criminal records:', error);
    res.status(500).json({ error: error.message });
  }
});

// ===== CRIMINAL GET BY ID ===== ✅
app.get('/api/criminals/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM c WHERE cid = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Criminal record not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error('Error fetching criminal record:', error);
    res.status(500).json({ error: error.message });
  }
});

// ===== CRIMINAL CREATE =====
app.post('/api/criminals', async (req, res) => {
  try {
    const { name, criminalacts, dob, curloc, pid, ttlcases, addrs, adstats } = req.body;
    const [result] = await pool.query(
      `INSERT INTO c (name, criminalacts, dob, curloc, pid, ttlcases, addrs, adstats) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, criminalacts, dob, curloc, pid, ttlcases, addrs, adstats]
    );
    console.log(`✅ New criminal record added (CID: ${result.insertId})`);
    res.json({ id: result.insertId, ...req.body });
  } catch (error) {
    console.error('Error creating criminal record:', error);
    res.status(500).json({ error: error.message });
  }
});

// ===== CRIMINAL UPDATE =====
app.put('/api/criminals/:id', async (req, res) => {
  try {
    const { name, criminalacts, dob, curloc, pid, ttlcases, addrs, adstats } = req.body;
    await pool.query(
      `UPDATE c SET name=?, criminalacts=?, dob=?, curloc=?, pid=?, ttlcases=?, addrs=?, adstats=? WHERE cid=?`,
      [name, criminalacts, dob, curloc, pid, ttlcases, addrs, adstats, req.params.id]
    );
    console.log(`✅ Criminal record updated (CID: ${req.params.id})`);
    res.json({ id: req.params.id, ...req.body });
  } catch (error) {
    console.error('Error updating criminal record:', error);
    res.status(500).json({ error: error.message });
  }
});

// ===== CRIMINAL DELETE =====
app.delete('/api/criminals/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM c WHERE cid=?', [req.params.id]);
    console.log(`🗑️ Criminal record deleted (CID: ${req.params.id})`);
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    console.error('Error deleting criminal record:', error);
    res.status(500).json({ error: error.message });
  }
});

// ===== SERVER START =====
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
