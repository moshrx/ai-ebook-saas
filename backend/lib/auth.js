const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const TOKEN_TTL_MINUTES = 30;

const hashToken = (token) =>
  crypto.createHash('sha256').update(token).digest('hex');

const generateToken = () => crypto.randomBytes(32).toString('hex');

const getTokenExpiry = () => {
  const expiresAt = new Date(Date.now() + TOKEN_TTL_MINUTES * 60 * 1000);
  return expiresAt.toISOString();
};

const signJwt = (payload) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured');
  }
  return jwt.sign(payload, secret, { expiresIn: '14d' });
};

const verifyJwt = (token) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured');
  }
  return jwt.verify(token, secret);
};

module.exports = {
  hashToken,
  generateToken,
  getTokenExpiry,
  signJwt,
  verifyJwt
};
