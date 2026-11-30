import React from "react";

// function FormHandle() {
//  return (
//  <form>
//  <label>Name: </label>
//  <input type="text" placeholder="Enter name" />
//  <button type="submit">Submit</button>
//  </form>
//  );
// }
// export default FormHandle;

// import { useState } from 'react';
// function FormHandle() {
//  const [name, setName] = useState('');
//  return (
//  <div>
//  <input value={name}
//  onChange={(e) => setName(e.target.value)} />
//  <h2>Name: {name}</h2>
//  </div>
//  );
// }
// export default FormHandle;

// import { useState } from 'react';
// function FormHandle() {
//  const [email, setEmail] = useState('');
//  return (
//  <div>
//  <input type="email" value={email}
//  onChange={(e) => setEmail(e.target.value)}
// />
//  <p>Email: {email}</p>
//  </div>
//  );
// }
// export default FormHandle;


// import { useState } from 'react';
// function FormHandle() {
//  const [student, setStudent] = useState({name: '',
// course: ''});
//  const handleChange = (e) => {
//  setStudent({...student, [e.target.name]:
// e.target.value});
//  };
//  return (
//  <div>
//  <input name="name" value={student.name}
//  onChange={handleChange} placeholder="Name"
// />
//  <input name="course" value={student.course}
//  onChange={handleChange} placeholder="Course"
// />
//  <p>{student.name} - {student.course}</p>
//  </div>
//  );
// }
// export default FormHandle;



import { useState } from 'react';
function FormHandle() {
 const [name, setName] = useState('');
 const [message, setMessage] = useState('');
 const handleSubmit = (e) => {
 e.preventDefault();
 setMessage(name.trim() ? 'Form Submitted' : 'Name isrequired');
 };
 return (
 <form onSubmit={handleSubmit}>
 <input value={name}
 onChange={(e) => setName(e.target.value)} />
 <button type="submit">Submit</button>
 <p>{message}</p>
 </form>
 );
}
export default FormHandle;
