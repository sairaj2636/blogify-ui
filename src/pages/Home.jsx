import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar";
import BlogBox from "../components/BlogBox";
import {useEffect, useState} from 'react'

const Home = () => {

  // const [token,setToken] = useState(sessionStorage.getItem("token"));

  const [allBlogs,setAllBlogs] = useState([]);

 useEffect(()=>{
  const fetchData = async ()=>{
   const res = await fetch('http://localhost:5000/api/blog/all-blogs',{
    method:"GET",
    headers:{
      "Content-Type":"application/json",
    },
   });
   const Data = await res.json();
  //  console.log(Data);
   const ALL = Data.blogs;
   setAllBlogs(ALL);
  }
  fetchData();
 },[]);

 
  return (
    <div id="home">
      <Navbar />   
      <div id="MainComp">
       <Sidebar />  
       <div id="ContentComp">
         <div className="row">
      {allBlogs.map((blog) => { 
        return <BlogBox key={blog._id} blog={blog} />
         })}
  </div>
       </div>
      </div>
    </div>
  )
}

export default Home;
