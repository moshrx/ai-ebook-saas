const path = require('path');
const Database = require('better-sqlite3');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'db.sqlite');

const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS auth_tokens (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token_hash TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    used_at TEXT,
    created_at TEXT NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    stripe_customer_id TEXT,
    stripe_subscription_id TEXT,
    plan TEXT NOT NULL,
    status TEXT NOT NULL,
    current_period_end TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS usage (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    month TEXT NOT NULL,
    ebook_count INTEGER NOT NULL DEFAULT 0,
    page_count INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL,
    UNIQUE(user_id, month),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS team_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    owner_user_id INTEGER NOT NULL,
    member_email TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'invited',
    created_at TEXT NOT NULL,
    FOREIGN KEY(owner_user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS one_time_purchases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    sku TEXT NOT NULL,
    stripe_payment_intent_id TEXT,
    created_at TEXT NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

const nowIso = () => new Date().toISOString();

const getOrCreateUserByEmail = (email) => {
  const select = db.prepare('SELECT * FROM users WHERE email = ?');
  const insert = db.prepare('INSERT INTO users (email, created_at) VALUES (?, ?)');
  const existing = select.get(email);
  if (existing) return existing;
  const createdAt = nowIso();
  const result = insert.run(email, createdAt);
  return { id: result.lastInsertRowid, email, created_at: createdAt };
};

const getUserById = (id) => db.prepare('SELECT * FROM users WHERE id = ?').get(id);

const createAuthToken = (userId, tokenHash, expiresAt) => {
  db.prepare(
    'INSERT INTO auth_tokens (user_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?)'
  ).run(userId, tokenHash, expiresAt, nowIso());
};

const consumeAuthToken = (tokenHash) => {
  const token = db.prepare(
    'SELECT * FROM auth_tokens WHERE token_hash = ? AND used_at IS NULL AND expires_at > ?'
  ).get(tokenHash, nowIso());
  if (!token) return null;
  db.prepare('UPDATE auth_tokens SET used_at = ? WHERE id = ?').run(nowIso(), token.id);
  return token;
};

const getSubscriptionByUserId = (userId) => {
  return db.prepare('SELECT * FROM subscriptions WHERE user_id = ?').get(userId);
};

const upsertSubscription = ({
  userId,
  stripeCustomerId,
  stripeSubscriptionId,
  plan,
  status,
  currentPeriodEnd
}) => {
  const existing = getSubscriptionByUserId(userId);
  if (!existing) {
    db.prepare(
      `INSERT INTO subscriptions
       (user_id, stripe_customer_id, stripe_subscription_id, plan, status, current_period_end, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(userId, stripeCustomerId, stripeSubscriptionId, plan, status, currentPeriodEnd, nowIso(), nowIso());
    return;
  }

  db.prepare(
    `UPDATE subscriptions
     SET stripe_customer_id = ?, stripe_subscription_id = ?, plan = ?, status = ?, current_period_end = ?, updated_at = ?
     WHERE user_id = ?`
  ).run(stripeCustomerId, stripeSubscriptionId, plan, status, currentPeriodEnd, nowIso(), userId);
};

const getUsageForMonth = (userId, month) => {
  return db.prepare('SELECT * FROM usage WHERE user_id = ? AND month = ?').get(userId, month);
};

const incrementUsage = (userId, month, ebookDelta, pageDelta) => {
  const existing = getUsageForMonth(userId, month);
  if (!existing) {
    db.prepare(
      'INSERT INTO usage (user_id, month, ebook_count, page_count, updated_at) VALUES (?, ?, ?, ?, ?)'
    ).run(userId, month, ebookDelta, pageDelta, nowIso());
    return;
  }
  db.prepare(
    'UPDATE usage SET ebook_count = ?, page_count = ?, updated_at = ? WHERE id = ?'
  ).run(existing.ebook_count + ebookDelta, existing.page_count + pageDelta, nowIso(), existing.id);
};

const updateStripeCustomerId = (userId, stripeCustomerId) => {
  const existing = getSubscriptionByUserId(userId);
  if (!existing) {
    upsertSubscription({
      userId,
      stripeCustomerId,
      stripeSubscriptionId: null,
      plan: 'free',
      status: 'active',
      currentPeriodEnd: null
    });
    return;
  }
  db.prepare('UPDATE subscriptions SET stripe_customer_id = ?, updated_at = ? WHERE user_id = ?')
    .run(stripeCustomerId, nowIso(), userId);
};

module.exports = {
  db,
  getOrCreateUserByEmail,
  getUserById,
  createAuthToken,
  consumeAuthToken,
  getSubscriptionByUserId,
  upsertSubscription,
  getUsageForMonth,
  incrementUsage,
  updateStripeCustomerId,
  nowIso
};
