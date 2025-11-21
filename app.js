require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/database');
const session = require('express-session');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Request logging middleware
app.use((req, res, next) => {
  const start = process.hrtime();
  res.on('finish', () => {
    const end = process.hrtime(start);
    const duration = (end[0] * 1000 + end[1] / 1e6).toFixed(3);
    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} ${duration} ms - ${res.get('Content-Length') || '-'}`
    );
  });
  next();
});

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'fallback-secret-key',
    resave: false,
    saveUninitialized: false, // Changed to false for security
    cookie: {
      secure: process.env.NODE_ENV === 'production', // Secure in production
      httpOnly: true, // Prevent XSS attacks
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

// Routes
const loginRouter = require('./routes/login');
const indexRouter = require('./routes/index');
const categoryRouter = require('./routes/category');
const quizRouter = require('./routes/quiz');
const aboutRouter = require('./routes/about');
const recordsRouter = require('./routes/records');

// Root route - redirect to login
app.get('/', (req, res) => {
  res.redirect('/login');
});

app.use('/login', loginRouter);
app.use('/home', indexRouter);
app.use('/category', categoryRouter);
app.use('/quiz', quizRouter);
app.use('/about', aboutRouter);
app.use('/records', recordsRouter);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).render('404', {
    title: 'Page Not Found',
    message: 'The page you are looking for does not exist.',
    error: {
      status: 404,
    },
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);

  // Don't leak error details in production
  const isDevelopment = process.env.NODE_ENV === 'development';

  res.status(err.status || 500).render('error', {
    title: 'Something went wrong!',
    message: isDevelopment
      ? err.message
      : 'An error occurred while processing your request.',
    error: isDevelopment ? err : {},
    status: err.status || 500,
  });
});

module.exports = app;
