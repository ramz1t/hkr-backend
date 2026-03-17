const db = require('../config/database');

const List = {
    findAllByUserId(userId) {
        return db
            .prepare('SELECT * FROM lists WHERE user_id = ? ORDER BY created_at DESC')
            .all(userId);
    },

    findById(id) {
        return db.prepare('SELECT * FROM lists WHERE id = ?').get(id);
    },

    findByIdAndUserId(id, userId) {
        return db
            .prepare('SELECT * FROM lists WHERE id = ? AND user_id = ?')
            .get(id, userId);
    },

    create({ userId, name, emoji }) {
        const result = db
            .prepare('INSERT INTO lists (user_id, name, emoji) VALUES (?, ?, ?)')
            .run(userId, name, emoji || '🛒');
        return this.findById(result.lastInsertRowid);
    },

    update(id, { name, emoji } = {}) {
        const fields = [];
        const values = [];
        if (name !== undefined) { fields.push('name = ?'); values.push(name); }
        if (emoji !== undefined) { fields.push('emoji = ?'); values.push(emoji); }
        if (fields.length) {
            values.push(id);
            db.prepare(`UPDATE lists SET ${fields.join(', ')} WHERE id = ?`).run(...values);
        }
        return this.findById(id);
    },

    delete(id) {
        return db.prepare('DELETE FROM lists WHERE id = ?').run(id);
    },
};

module.exports = List;
