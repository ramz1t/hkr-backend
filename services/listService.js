const List = require('../models/List');
const Item = require('../models/Item');

function getLists(userId) {
    return List.findAllByUserId(userId).map(_withCounts);
}

function getListById(listId, userId) {
    const list = List.findByIdAndUserId(listId, userId);
    if (!list) throw Object.assign(new Error('List not found'), { status: 404 });
    return _withCounts(list);
}

function createList(userId, { name, emoji }) {
    if (!name || !name.trim()) {
        throw Object.assign(new Error('List name is required'), { status: 400 });
    }
    return _withCounts(List.create({ userId, name: name.trim(), emoji }));
}

function updateList(listId, userId, data) {
    _assertOwner(listId, userId);
    return _withCounts(List.update(listId, data));
}

function deleteList(listId, userId) {
    _assertOwner(listId, userId);
    List.delete(listId);
}

function _assertOwner(listId, userId) {
    const list = List.findByIdAndUserId(listId, userId);
    if (!list) throw Object.assign(new Error('List not found'), { status: 404 });
}

function _withCounts(list) {
    const items = Item.findAllByListId(list.id);
    return {
        ...list,
        total: items.length,
        done: items.filter(i => i.checked).length,
    };
}

module.exports = { getLists, getListById, createList, updateList, deleteList };
