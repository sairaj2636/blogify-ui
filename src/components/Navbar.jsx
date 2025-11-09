import { useState } from 'react';
import styles from './Navbar.module.css'
import {useNavigate} from 'react-router-dom'
import { useEffect } from 'react';

const Navbar = () => {

   const [token,setToken] = useState(sessionStorage.getItem('token'));

  const navigate = useNavigate();

  return (
    <div id={styles.nav}>
      <h1>BLOGIFY</h1>
      <div id={styles.links}>
      <div onClick={()=>navigate("/")}>Home</div>
      {/* { token && <div onClick={()=>navigate("/")}>Visited</div>} */}
      <div onClick={()=>navigate("/new-one")}>NewOne</div>
      </div>
      <input type="text" placeholder='Search here for other blogs...' />
      <div id={styles.Auth}>
        {  !token && <button onClick={()=>{navigate("/log-in")}}>Log-in</button>}
        {  !token && <button onClick={()=>{navigate("/sign-up")}}>Sign-up</button>}
      </div>
    </div>  
  )
}

export default Navbar
