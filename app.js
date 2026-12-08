
const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

// GET API - Fetch all students
app.get('/students', (req, res) => {

    const sql = "SELECT * FROM students";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).send(err.message);
        }

        res.json(results);

    });

});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
