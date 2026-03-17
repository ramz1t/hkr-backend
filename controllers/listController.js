const listService = require('../services/listService');
const { selectList, selectLists } = require('../selectors/listSelectors');

function getAll(req, res, next) {
    try {
        res.json(selectLists(listService.getLists(req.user.id)));
    } catch (err) {
        next(err);
    }
}

function getOne(req, res, next) {
    try {
        res.json(selectList(listService.getListById(Number(req.params.id), req.user.id)));
    } catch (err) {
        next(err);
    }
}

function create(req, res, next) {
    try {
        res.status(201).json(selectList(listService.createList(req.user.id, req.body)));
    } catch (err) {
        next(err);
    }
}

function update(req, res, next) {
    try {
        res.json(selectList(listService.updateList(Number(req.params.id), req.user.id, req.body)));
    } catch (err) {
        next(err);
    }
}

function remove(req, res, next) {
    try {
        listService.deleteList(Number(req.params.id), req.user.id);
        res.status(204).end();
    } catch (err) {
        next(err);
    }
}

module.exports = { getAll, getOne, create, update, remove };
