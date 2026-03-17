const itemService = require('../services/itemService');
const { selectItem, selectItems } = require('../selectors/itemSelectors');

function getAll(req, res, next) {
    try {
        res.json(selectItems(itemService.getItems(Number(req.params.listId), req.user.id)));
    } catch (err) {
        next(err);
    }
}

function create(req, res, next) {
    try {
        res.status(201).json(
            selectItem(itemService.addItem(Number(req.params.listId), req.user.id, req.body))
        );
    } catch (err) {
        next(err);
    }
}

function update(req, res, next) {
    try {
        res.json(
            selectItem(
                itemService.updateItem(
                    Number(req.params.listId),
                    req.user.id,
                    Number(req.params.itemId),
                    req.body
                )
            )
        );
    } catch (err) {
        next(err);
    }
}

function remove(req, res, next) {
    try {
        itemService.deleteItem(
            Number(req.params.listId),
            req.user.id,
            Number(req.params.itemId)
        );
        res.status(204).end();
    } catch (err) {
        next(err);
    }
}

function clearChecked(req, res, next) {
    try {
        res.json(itemService.clearChecked(Number(req.params.listId), req.user.id));
    } catch (err) {
        next(err);
    }
}

module.exports = { getAll, create, update, remove, clearChecked };
