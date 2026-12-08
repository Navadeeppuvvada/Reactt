const db = require('./db');

const students = [
   
     { id: 9, name: "Lucky", age:18,email:"Lucky@gmail.com" },
     { id: 10, name: "chandu", age:21,email:"chandhu@gmail.com" },
    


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