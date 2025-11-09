import { useNavigate } from 'react-router';
import styles from './BlogBoxNew.module.css'
import { FaArrowRightLong } from "react-icons/fa6";
import { useEffect, useState } from 'react';

const BlogBoxNew = ({newOne}) => {
  
  const navigate = useNavigate();
  return (

    <div id={styles.box} onClick={()=>{navigate(`/${newOne._id}`)}}>
     <div id={styles.part1}>
        <div id={styles.img}>
      <img src={`http://localhost:5000${newOne.BlogImageURL}`} alt="image" />
     </div>
     </div>
     <div id={styles.part2}>
     <div id={styles.info}>
        <div id={styles.info1}><p id={styles.title}>{newOne.Title}</p></div>
        <div id={styles.info2}><p id={styles.content}>{newOne.Content}</p> </div>
        <div id={styles.info3}><p>...read more</p><span>Continue to read </span><FaArrowRightLong /></div>
     </div>
     </div>
    </div>
  )
}

export default BlogBoxNew;
