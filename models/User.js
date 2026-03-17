const db = require('../config/database');

const User = {
    findById(id) {
        return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    },

    findByUsername(username) {
        return db.prepare('SELECT * FROM users WHERE username = ?').get(username);
    },

    create({ username, passwordHash }) {
        const result = db
            .prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)')
            .run(username, passwordHash);
        return this.findById(result.lastInsertRowid);
    },
};

module.exports = User;
