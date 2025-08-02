const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Setup database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // your user
  password: '',      // your password
  database: 'login_system'
});

// Register Endpoint
app.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  db.query(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, password],
    (err, result) => {
      if (err) res.status(500).json('Error registering user');
      else res.json('User Registered');
    }
  );
});

// Login Endpoint
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.query(
    'SELECT * FROM users WHERE email = ? AND password = ?',
    [email, password],
    (err, data) => {
      if (err) res.status(500).json('Error logging in');
      else if (data.length > 0) res.json('Success');
      else res.status(401).json('Wrong email or password');
    }
  );
});

// Start server
app.listen(8081, () => {
  console.log('Server started on port 8081');
});
