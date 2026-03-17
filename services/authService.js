const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const SALT_ROUNDS = 12;

async function register(username, password) {
    if (!username || username.trim().length < 3) {
        throw Object.assign(new Error('Username must be at least 3 characters'), { status: 400 });
    }
    if (!password || password.length < 6) {
        throw Object.assign(new Error('Password must be at least 6 characters'), { status: 400 });
    }
    if (User.findByUsername(username.trim())) {
        throw Object.assign(new Error('Username already taken'), { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = User.create({ username: username.trim(), passwordHash });
    return { user, token: _sign(user) };
}

async function login(username, password) {
    if (!username || !password) {
        throw Object.assign(new Error('Username and password are required'), { status: 400 });
    }

    const user = User.findByUsername(username.trim());
    const hash = user ? user.password_hash : 'this_is_not_a_valid_hash';
    const valid = await bcrypt.compare(password, hash);

    if (!user || !valid) {
        throw Object.assign(new Error('Invalid credentials'), { status: 401 });
    }

    return { user, token: _sign(user) };
}

function _sign(user) {
    return jwt.sign(
        { sub: user.id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
}

module.exports = { register, login };
