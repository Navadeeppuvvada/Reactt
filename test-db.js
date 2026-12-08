
const db = require('./db');

db.query('SHOW DATABASES', (err, results) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log(results);

    db.end();
});

