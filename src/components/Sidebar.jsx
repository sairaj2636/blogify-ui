import styles from './Sidebar.module.css'
import { HiViewGridAdd } from "react-icons/hi";
import { LuView } from "react-icons/lu";
import { GrLogout } from "react-icons/gr";
import { BsPersonCircle } from "react-icons/bs";
import {useNavigate} from 'react-router-dom'
import { useState } from 'react';



const Sidebar = () => {   
  
  const [token,setToken] = useState(sessionStorage.getItem('token'));

  const navigate = useNavigate();

  return (
    <div id={styles.main}>
      { token && <div id={styles.profile}>
        {/* <h1><span><BsPersonCircle /></span> {"Username"}</h1> */}
      </div>}
      { token && <div id={styles.LoginAccess}>
        <div className={styles.containers} onClick={()=>navigate("/add-blog")}><HiViewGridAdd /> Add-Blog</div>
        <div className={styles.containers} onClick={()=>navigate("/your-added")}><LuView /> Your-Added</div>
        <div className={styles.containers} onClick={()=>sessionStorage.removeItem("token")}><GrLogout /> Log-out</div>
      </div>}
      <div id={styles.info}>
        <h1>Welcome To BLOGIFY</h1>
        <p>Your all-in-one platform to write,share,and grow your voice online.</p>
        <button><a href="#">Start Writing</a></button>  
      </div>
    </div>
  )
}

export default Sidebar;
