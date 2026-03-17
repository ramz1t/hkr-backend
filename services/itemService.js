const Item = require('../models/Item');
const List = require('../models/List');

function getItems(listId, userId) {
    _assertListOwner(listId, userId);
    return Item.findAllByListId(listId);
}

function addItem(listId, userId, { name, qty }) {
    _assertListOwner(listId, userId);
    if (!name || !name.trim()) {
        throw Object.assign(new Error('Item name is required'), { status: 400 });
    }
    return Item.create({ listId, name: name.trim(), qty: qty || '' });
}

function updateItem(listId, userId, itemId, data) {
    _assertListOwner(listId, userId);
    const item = Item.findByIdAndListId(itemId, listId);
    if (!item) throw Object.assign(new Error('Item not found'), { status: 404 });
    return Item.update(itemId, data);
}

function deleteItem(listId, userId, itemId) {
    _assertListOwner(listId, userId);
    const item = Item.findByIdAndListId(itemId, listId);
    if (!item) throw Object.assign(new Error('Item not found'), { status: 404 });
    Item.delete(itemId);
}

function clearChecked(listId, userId) {
    _assertListOwner(listId, userId);
    const result = Item.deleteCheckedByListId(listId);
    return { deleted: result.changes };
}

function _assertListOwner(listId, userId) {
    const list = List.findByIdAndUserId(listId, userId);
    if (!list) throw Object.assign(new Error('List not found'), { status: 404 });
}

module.exports = { getItems, addItem, updateItem, deleteItem, clearChecked };
