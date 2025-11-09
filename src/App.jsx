import Home from "./pages/Home"
import AddBlog from "./pages/AddBlog"
import YourAdded from "./pages/YourAdded"
import {Route,Routes,useLocation} from 'react-router-dom'
import SignUp from "./pages/SignUp"
import LogIn from "./pages/LogIn"
import NewOne from "./pages/NewOne"
import Blog from "./pages/Blog"
import { useEffect, useState } from "react"

const App = () => {

  const [token,setToken] = useState(sessionStorage.getItem('token'));
  
  useEffect(()=>{
   if(token){
    const fetchUser = async() =>{
    const res = await fetch('http://localhost:5000/api/user/me',{
    method:"GET",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`,
    }
    });
    const Data = await res.json();

    if(Data.message){
     console.log(Data.message);
    }else if(Data.error){
     sessionStorage.removeItem("token");
    }else if(Data.confirm){
      setUser(Data.User);
    }

    }
    fetchUser();
   }
  },[token]);

  return (
    <>
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/add-blog" element={<AddBlog  />}></Route>
      <Route path="/your-added" element={<YourAdded />}></Route>
      <Route path="/sign-up" element={<SignUp />}></Route>
      <Route path="/log-in" element={<LogIn />}></Route>
      <Route path="/new-one" element={<NewOne />}></Route>
      <Route path="/:id" element={<Blog />}></Route>
    </Routes>
    </>
  )
}

export default App
