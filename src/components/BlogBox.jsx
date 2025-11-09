import { useNavigate } from 'react-router';
import styles from './BlogBox.module.css'
import { FaArrowRightLong } from "react-icons/fa6";
import { useEffect, useState } from 'react';

const BlogBox = (props) => {

  const {blog,newOne} = props;

  // const title = blog?.Title || newOne?.Title || "Loading..." ;

  // const [title,setTitle] = useState("");

  // useEffect(()=>{
  // if(blog){
  // setTitle(blog.Title);
  // }else if(newOne){
  // setTitle(newOne.Title);
  // }
  // },[blog,newOne]);

  if(!blog && !newOne){
   return <p>Loading...</p> ;
  }
  
  
  const navigate = useNavigate();
  return (
    <div className="col-6 col-md-6">
    <div id={styles.box} onClick={()=>{navigate(`/${blog._id || newOne._id}`)}}>
     <div id={styles.img}>
      <img src={`http://localhost:5000${blog.BlogImageURL}`} alt="image" />
     </div>
     <div id={styles.info}>
      <p>{blog?.Title || newOne?.Title}</p> 
      <span>Continue to read </span><FaArrowRightLong />
     </div>
    </div>
     </div>
  )
}

export default BlogBox;
