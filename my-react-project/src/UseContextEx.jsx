import { createContext, useContext } from 'react';
const UserContext = createContext('Guest');
function Profile() {
 const user = useContext(UserContext);
 return <h2>Welcome, {user}</h2>;
}
function UseContextEx() {
 return (
    <>
 <UserContext.Provider value="John">
 <Profile />
 </UserContext.Provider>
  <UserContext.Provider value="Navadeep">
 <Profile />
 </UserContext.Provider>
 <UserContext.Provider value ="Narasimha">
  <Profile />
 </UserContext.Provider>
 <UserContext.Provider value ="Avinash">
  <Profile />
 </UserContext.Provider>
 </>
 
 );
}
export default UseContextEx;