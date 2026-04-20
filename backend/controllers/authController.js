const bcrypt = require('bcryptjs');
const passport = require('passport');
const {
  createUser,
  findUserByEmail,
  normalizeEmail,
} = require('../models/userModel');

async function signIn(req, res, next) {
  const { name, email, password } = req.body;
  const normalizedEmail = normalizeEmail(email);

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email and password are required' });
  }

  if (!findUserByEmail(normalizedEmail)) {
    const passwordHash = await bcrypt.hash(String(password), 10);
    createUser({
      name,
      email: normalizedEmail,
      passwordHash,
    });
  }

  return passport.authenticate('local', (error, user, info) => {
    if (error) {
      return next(error);
    }

    if (!user) {
      return res.status(401).json({ error: info?.message || 'Invalid email or password' });
    }

    return req.login(user, (loginError) => {
      if (loginError) {
        return next(loginError);
      }

      return res.json({
        message: 'Signed in successfully',
        user,
      });
    });
  })(req, res, next);
}

function getCurrentUser(req, res) {
  if (!req.isAuthenticated || !req.isAuthenticated()) {
    return res.status(401).json({ error: 'Not signed in' });
  }

  return res.json({ user: req.user });
}

function signOut(req, res, next) {
  req.logout((error) => {
    if (error) {
      return next(error);
    }

    return req.session.destroy((sessionError) => {
      if (sessionError) {
        return next(sessionError);
      }

      res.clearCookie('connect.sid');
      return res.json({ message: 'Signed out successfully' });
    });
  });
}

module.exports = {
  signIn,
  getCurrentUser,
  signOut,
};
