const db = require('./db');

const students = [
    { id: 4, name: "John", age:19,email:"John@gmail.com" },
    { id: 5, name: "Munna", age:20,email:"Munna@gmail.com" }
];

const sql = "INSERT INTO students (id, name,age,email) VALUES ?";

const values = students.map(student => [
    student.id,
    student.name,
    student.age,
    student.email
]);

db.query(sql, [values], (err, result) => {
    if (err) {
        console.log("Insertion failed:", err.message);
    } else {
        console.log("Students inserted successfully!");
        console.log("Rows affected:", result.affectedRows);
    }

    db.end();
});