const usersByEmail = new Map();

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function findUserByEmail(email) {
  return usersByEmail.get(normalizeEmail(email));
}

function createUser({ name, email, passwordHash }) {
  const normalizedEmail = normalizeEmail(email);
  const user = {
    name: String(name || '').trim(),
    email: normalizedEmail,
    passwordHash,
  };

  usersByEmail.set(normalizedEmail, user);
  return user;
}

function toSessionUser(user) {
  return {
    name: user.name,
    email: user.email,
  };
}

module.exports = {
  normalizeEmail,
  findUserByEmail,
  createUser,
  toSessionUser,
};
