import { useState, useEffect } from "react";
import axios from "axios";
function ApiEx() {
 const [users, setUsers] = useState([]);
 useEffect(() => {
 axios.get("https://jsonplaceholder.typicode.com/users")
 .then(response => {
 setUsers(response.data);
 })
 .catch(error => {
 console.log(error);
 });
 }, []);
 return (
 <>
 <h2>User Details</h2>
 {users.map(user => (
 <p key={user.id}>{user.name}</p>
 ))}
 </>
 );
}
export default ApiEx;
