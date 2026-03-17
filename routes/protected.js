const express = require('express');
const verifyAPIKey = require('../middleware/verifyAPIKey');
const authenticate = require('../middleware/authenticate');

const router = express.Router();

router.get('/api-key-demo', verifyAPIKey, (req, res) => {
    res.json({ message: 'You reached the API-key-protected route.' });
});

router.get('/jwt-demo', authenticate, (req, res) => {
    res.json({
        message: `Hello, ${req.user.username}! You reached the JWT-protected route.`,
        user: req.user,
    });
});

module.exports = router;
