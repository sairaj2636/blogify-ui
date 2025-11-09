import { useNavigate } from 'react-router';
import styles from './BlogBoxNew2.module.css'
import { useState } from 'react';

const BlogBoxNew2 = ({yours}) => {
  
  const navigate = useNavigate();

  const token = sessionStorage.getItem("token");
  

  const handleDeleteBlog = async(id)=>{
   if(id){
   const res = await fetch(`http://localhost:5000/api/blog/delete/${id}`,{
    method:"DELETE",
    headers:{
    Authorization:`Bearer ${token}`,
    },
   });
   const Data = await res.json();
   }
   
  }


  return (

    <div id={styles.box} >
     <div id={styles.part1} onClick={()=>{navigate(`/${yours._id}`)}}>
        <div id={styles.img}>
      <img src={`http://localhost:5000${yours.BlogImageURL}`} alt="image" />
     </div>
     </div>
     <div id={styles.part2}>
     <div id={styles.info}>
        <div id={styles.info1} onClick={()=>{navigate(`/${yours._id}`)}}><p id={styles.title}>{yours.Title}</p></div>
        <div id={styles.info2} onClick={()=>{navigate(`/${yours._id}`)}}><p id={styles.content}>{yours.Content}</p> </div>
        <div id={styles.info3}>
        <button type="button" id='btn-edit' class={`btn btn-success ${styles["btn-edit"]}`}>Edit</button>
        <button type="button" id='btn-delete' onClick={()=>{handleDeleteBlog(yours._id)}} class={`btn btn-danger ${styles["btn-delete"]}`}>Delete</button></div>
     </div>
     </div>
    </div>
  )
}

export default BlogBoxNew2;
