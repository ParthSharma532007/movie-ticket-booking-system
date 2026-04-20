const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
const {
  findUserByEmail,
  normalizeEmail,
  toSessionUser,
} = require('../models/userModel');

function configurePassport(passport) {
  passport.use(
    new LocalStrategy(
      {
        usernameField: 'email',
        passwordField: 'password',
      },
      async (email, password, done) => {
        try {
          const user = findUserByEmail(email);

          if (!user) {
            return done(null, false, { message: 'Account not found' });
          }

          const passwordMatches = await bcrypt.compare(password, user.passwordHash);
          if (!passwordMatches) {
            return done(null, false, { message: 'Invalid email or password' });
          }

          return done(null, toSessionUser(user));
        } catch (error) {
          return done(error);
        }
      }
    )
  );

  passport.serializeUser((user, done) => {
    done(null, user.email);
  });

  passport.deserializeUser((email, done) => {
    const user = findUserByEmail(normalizeEmail(email));
    if (!user) {
      return done(null, false);
    }

    return done(null, toSessionUser(user));
  });
}

module.exports = configurePassport;
