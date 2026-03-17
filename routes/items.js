const router = require('express').Router();
const items = require('../controllers/itemController');
const authenticate = require('../middleware/authenticate');

router.use(authenticate);

router.get('/:listId/items', items.getAll);
router.post('/:listId/items', items.create);
router.put('/:listId/items/:itemId', items.update);
router.delete('/:listId/items/checked', items.clearChecked);
router.delete('/:listId/items/:itemId', items.remove);

module.exports = router;
