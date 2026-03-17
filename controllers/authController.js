const authService = require('../services/authService');
const { selectPublicUser } = require('../selectors/userSelectors');

async function register(req, res, next) {
    try {
        const { username, password } = req.body;
        const { user, token } = await authService.register(username, password);
        res.status(201).json({ user: selectPublicUser(user), token });
    } catch (err) {
        next(err);
    }
}

async function login(req, res, next) {
    try {
        const { username, password } = req.body;
        const { user, token } = await authService.login(username, password);
        res.json({ user: selectPublicUser(user), token });
    } catch (err) {
        next(err);
    }
}

function me(req, res) {
    res.json({ user: req.user });
}

module.exports = { register, login, me };
