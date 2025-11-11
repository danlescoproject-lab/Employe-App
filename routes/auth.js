// routes/auth.js
const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../db');
const router = express.Router();

const saltRounds = 10;

router.get('/', (req, res) => {
  res.render('index');
});

router.get('/register', (req, res) => {
  res.render('register');
});

router.post('/register', async (req, res) => {
  const { username, password, fullname } = req.body;
  if (!username || !password) {
    req.flash('error', 'Username and password are required');
    return res.redirect('/register');
  }

  try {
    const [rows] = await pool.execute('SELECT id FROM employees WHERE username = ?', [username]);
    if (rows.length > 0) {
      req.flash('error', 'Username already taken');
      return res.redirect('/register');
    }

    const hash = await bcrypt.hash(password, saltRounds);
    await pool.execute('INSERT INTO employees (username, password_hash, fullname) VALUES (?, ?, ?)', [username, hash, fullname || null]);

    req.flash('success', 'Registration successful. You can log in now.');
    res.redirect('/');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Server error during registration');
    res.redirect('/register');
  }
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    req.flash('error', 'Please enter username and password');
    return res.redirect('/');
  }

  try {
    const [rows] = await pool.execute('SELECT id, username, password_hash, fullname FROM employees WHERE username = ?', [username]);
    if (rows.length === 0) {
      req.flash('error', 'Invalid credentials');
      return res.redirect('/');
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      req.flash('error', 'Invalid credentials');
      return res.redirect('/');
    }

    req.session.user = { id: user.id, username: user.username, fullname: user.fullname };
    req.flash('success', 'Logged in successfully');
    res.redirect('/dashboard');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Server error during login');
    res.redirect('/');
  }
});

router.get('/dashboard', (req, res) => {
  if (!req.session.user) {
    req.flash('error', 'Please login first');
    return res.redirect('/');
  }
  res.render('dashboard', { user: req.session.user });
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

module.exports = router;
