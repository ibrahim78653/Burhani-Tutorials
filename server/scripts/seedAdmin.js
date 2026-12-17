const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

module.exports = async function seedAdmin() {
  try {
    const username = process.env.ADMIN_USERNAME?.trim();
    const password = process.env.ADMIN_PASSWORD;
    if (!username || !password) {
      console.warn('⚠️ ADMIN_USERNAME or ADMIN_PASSWORD not set; skipping admin seed.');
      return;
    }

    const existing = await Admin.findOne({ username });
    if (!existing) {
      const hash = await bcrypt.hash(password, 12);
      await Admin.create({ username, password: hash });
      console.log('✅ Admin seeded:', username);
    }
  } catch (err) {
    console.error('Seed error:', err.message);
  }
};
