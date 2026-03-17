const db = require('../config/database');

const Item = {
    findAllByListId(listId) {
        return db
            .prepare('SELECT * FROM items WHERE list_id = ? ORDER BY created_at DESC')
            .all(listId);
    },

    findById(id) {
        return db.prepare('SELECT * FROM items WHERE id = ?').get(id);
    },

    findByIdAndListId(id, listId) {
        return db
            .prepare('SELECT * FROM items WHERE id = ? AND list_id = ?')
            .get(id, listId);
    },

    create({ listId, name, qty }) {
        const result = db
            .prepare('INSERT INTO items (list_id, name, qty) VALUES (?, ?, ?)')
            .run(listId, name, qty || '');
        return this.findById(result.lastInsertRowid);
    },

    update(id, { name, qty, checked } = {}) {
        const fields = ['updated_at = unixepoch()'];
        const values = [];
        if (name !== undefined) { fields.push('name = ?'); values.push(name); }
        if (qty !== undefined) { fields.push('qty = ?'); values.push(qty); }
        if (checked !== undefined) { fields.push('checked = ?'); values.push(checked ? 1 : 0); }
        values.push(id);
        db.prepare(`UPDATE items SET ${fields.join(', ')} WHERE id = ?`).run(...values);
        return this.findById(id);
    },

    delete(id) {
        return db.prepare('DELETE FROM items WHERE id = ?').run(id);
    },

    deleteCheckedByListId(listId) {
        return db
            .prepare('DELETE FROM items WHERE list_id = ? AND checked = 1')
            .run(listId);
    },
};

module.exports = Item;
