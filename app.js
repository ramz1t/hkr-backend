require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const helmet = require('helmet');
const session = require('express-session');
const flash = require('connect-flash');

const authRoutes = require('./routes/auth');
const listRoutes = require('./routes/lists');
const itemRoutes = require('./routes/items');
const protectedRoutes = require('./routes/protected');
const fridayRoutes = require('./routes/friday');

const app = express();

app.use(helmet({ contentSecurityPolicy: false }));
app.disable('x-powered-by');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: process.env.SESSION_SECRET || 'change-me',
    resave: false,
    saveUninitialized: false,
    cookie: { sameSite: 'lax' },
}));
app.use(flash());

app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    next();
});

app.get('/', (req, res) => res.render('index', { title: 'Home' }));
app.get('/app', (req, res) => res.render('shopping'));
app.use('/friday', fridayRoutes);

app.use('/api/auth', authRoutes);
app.use('/api/lists', listRoutes);
app.use('/api/lists', itemRoutes);
app.use('/api/protected', protectedRoutes);

app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
