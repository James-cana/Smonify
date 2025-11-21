const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const { sendPasswordResetEmail } = require('../utils/emailService');

// JWT secret key (move this to environment variables in production)
const JWT_SECRET = 'your-secret-key';

// Forgot password page render
router.get('/forgot-password', (req, res) => {
  res.render('forgot-password', { title: 'Forgot Password' });
});

// Handle forgot password request
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({
        success: false,
        message: 'Email not found in our records',
      });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');

    // Set reset token and expiry (10 minutes from now)
    user.resetToken = resetToken;
    user.resetTokenExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await user.save();

    // Send email with OTP
    const emailResult = await sendPasswordResetEmail(email, otp);

    if (emailResult.success) {
      // Store OTP in session for verification (in production, use Redis or similar)
      req.session.resetOTP = otp;
      req.session.resetEmail = email;
      req.session.resetToken = resetToken;

      res.json({
        success: true,
        message: 'Verification code sent to your email',
      });
    } else {
      res.json({
        success: false,
        message: 'Failed to send verification code. Please try again.',
      });
    }
  } catch (error) {
    console.error('Forgot password error:', error);
    res.json({
      success: false,
      message: 'An error occurred. Please try again.',
    });
  }
});

// Verify OTP
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Check if OTP matches
    if (req.session.resetOTP !== otp || req.session.resetEmail !== email) {
      return res.json({ success: false, message: 'Invalid verification code' });
    }

    // Check if reset token is still valid
    const user = await User.findOne({
      email,
      resetToken: req.session.resetToken,
      resetTokenExpiry: { $gt: new Date() },
    });

    if (!user) {
      return res.json({
        success: false,
        message: 'Verification code has expired. Please request a new one.',
      });
    }

    // Clear OTP from session
    delete req.session.resetOTP;

    res.json({
      success: true,
      message: 'Verification successful',
      resetToken: req.session.resetToken,
    });
  } catch (error) {
    console.error('OTP verification error:', error);
    res.json({
      success: false,
      message: 'An error occurred. Please try again.',
    });
  }
});

// Reset password
router.post('/reset-password', async (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;

    // Find user with valid reset token
    const user = await User.findOne({
      resetToken,
      resetTokenExpiry: { $gt: new Date() },
    });

    if (!user) {
      return res.json({
        success: false,
        message: 'Invalid or expired reset token',
      });
    }

    // Update password
    user.password = newPassword;
    user.resetToken = null;
    user.resetTokenExpiry = null;
    await user.save();

    // Clear session data
    delete req.session.resetOTP;
    delete req.session.resetEmail;
    delete req.session.resetToken;

    res.json({ success: true, message: 'Password reset successfully' });
  } catch (error) {
    console.error('Password reset error:', error);
    res.json({
      success: false,
      message: 'An error occurred. Please try again.',
    });
  }
});

// Middleware to check authentication
const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.redirect('/');
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.redirect('/');
  }
};

// Login page render
router.get('/', (req, res) => {
  res.render('login', { title: 'Login' });
});

// Handle login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: 'Invalid email or password' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.json({ success: false, message: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        name: user.name, // Include name in token
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Set session data
    req.session.userId = user._id;
    req.session.username = user.name;
    req.session.email = user.email;
    req.session.isAuthenticated = true;

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      sessionId: req.session.id, // Include session ID in response
    });
  } catch (error) {
    console.error('Login error:', error);
    res.json({ success: false, message: 'An error occurred during login' });
  }
});

// Handle signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ success: false, message: 'Email already registered' });
    }

    // Create new user
    const user = new User({
      name,
      email,
      password,
    });

    console.log('Attempting to save new user:', user); // Debug log
    await user.save();

    res.json({ success: true, message: 'Registration successful' });
  } catch (error) {
    console.error('Signup error:', error);
    res.json({
      success: false,
      message: error.message || 'An error occurred during registration',
    });
  }
});

// Add a logout route
router.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.json({ success: false, message: 'Error logging out' });
    }
    res.json({ success: true, message: 'Logged out successfully' });
  });
});

// Add a route to check authentication status
router.get('/check-auth', authenticateToken, (req, res) => {
  res.json({
    isAuthenticated: true,
    user: {
      name: req.session.username,
      email: req.session.email,
    },
  });
});

module.exports = router;
