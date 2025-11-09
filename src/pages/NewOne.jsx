import Navbar from "../components/Navbar"
import BlogBoxNew from '../components/BlogBoxNew'
import { useEffect, useState } from "react"
import Footer from "../components/Footer"

const NewOne = () => {

  const [newOne,setNewOne] = useState([]);

  useEffect(()=>{
   const fetchData = async()=>{
   const res = await fetch('http://localhost:5000/api/blog/new-one',{
    method:"GET",
    headers:{
      "Content-Type":"application/json",
    }
   }); 
   const Data = await res.json();
   setNewOne(Data.newBlogs);
   console.log(Data.newBlogs);
   }
   fetchData();
  },[])

  return (
    <div id="main-whole">
      <div id="nav-new-one">
        <Navbar  />
      </div>
      <div id="main-new-one">
        {newOne.map((blog)=>{ return <BlogBoxNew key={blog._id} newOne={blog}/>})}
        <Footer />
      </div>
    </div>
  )
}

export default NewOne
