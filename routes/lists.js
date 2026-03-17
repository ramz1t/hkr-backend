const router = require('express').Router();
const lists = require('../controllers/listController');
const authenticate = require('../middleware/authenticate');

router.use(authenticate);

router.get('/', lists.getAll);
router.get('/:id', lists.getOne);
router.post('/', lists.create);
router.put('/:id', lists.update);
router.delete('/:id', lists.remove);

module.exports = router;
