const router = require('express').Router();

router.get('/', (req, res) => {
    let date;
    if (req.query.date) {
        const parts = req.query.date.split('-');
        if (parts.length === 3) {
            const [y, m, d] = parts.map(Number);
            date = new Date(y, m - 1, d);
        }
    }
    if (!date || isNaN(date.getTime())) {
        date = new Date();
    }

    const dayIndex = date.getDay();
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayName = dayNames[dayIndex];
    const isFriday = dayIndex === 5;

    const formattedDate = date.toLocaleDateString('en-SE', {
        year: 'numeric', month: 'long', day: 'numeric',
    });

    res.render('friday', { title: 'Friday?', date, formattedDate, dayName, isFriday });
});

module.exports = router;
