
import { useState, useEffect } from "react";
import axios from "axios";

function ApiEx() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  function addUser() {
    axios.post("https://jsonplaceholder.typicode.com/users", {
      name: name
    })
    .then((res) => {
      setUsers([...users, res.data]);
      setName("");
    })
    .catch((err) => {
      console.log(err);
    });
  }

  return (
    <div>
      <h2>Student Details</h2>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addUser}>Add Student</button>

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default ApiEx;
