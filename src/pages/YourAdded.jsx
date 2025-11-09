import Navbar from "../components/Navbar"
import BlogBoxNew2 from "../components/BlogBoxNew2"
import { useEffect, useState } from "react"
import Footer from "../components/Footer"

const YourAdded = () => {
  const [yours,setYours] = useState([]);
  const [Error,setError] = useState("");

  const token = sessionStorage.getItem("token");

  if(token){
  useEffect(()=>{
  const fetchData = async()=>{
    const res = await fetch('http://localhost:5000/api/blog/your-added',{
    method:"GET",
    headers:{
      Authorization:`Bearer ${token}`,
    },
    });
    const Data = await res.json();
    // console.log(Data.blogs);
    // console.log(Data.Error);
    setError(Data.Error);
    setYours(Data.blogs);
  }
  fetchData();
  },[]);
}




  return (
    <>
    <div id="Your-Whole">
      <div id="Your-added-main">
      <Navbar />
    </div>
    <div id="Your-main2">
      {!token && <h1>No Results!.</h1> } 
     { yours ? yours.map((blog)=>{ return <BlogBoxNew2   key={blog._id} yours={blog}/>}) : <h1>{Error}</h1>}
        { token && <Footer />}
       <div id="last"></div>
    </div>
    </div>
    </>
  )
}

export default YourAdded;
