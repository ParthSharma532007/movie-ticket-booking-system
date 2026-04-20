const mongoose = require('mongoose');

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.statics.findByEmail = function findByEmail(email) {
  return this.findOne({ email: normalizeEmail(email) });
};

userSchema.statics.createUser = function createUser({ name, email, passwordHash }) {
  return this.create({
    name: String(name || '').trim(),
    email: normalizeEmail(email),
    passwordHash,
  });
};

function toSessionUser(user) {
  return {
    name: user.name,
    email: user.email,
  };
}

const User = mongoose.models.User || mongoose.model('User', userSchema);

module.exports = {
  User,
  normalizeEmail,
  toSessionUser,
};
