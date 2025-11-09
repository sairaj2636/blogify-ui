import styles from './Footer.module.css'
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaGoogle } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";

import { FaHome } from "react-icons/fa";
import { MdPhone } from "react-icons/md";
import { MdEmail } from "react-icons/md";
const Footer = () => {
  return (
    <>
     <div id={styles.footer}>
      <div id={styles.box1}>
        <span>Get connected with us on social networks!</span>
        <div>
          <a href="#"><FaFacebookF /></a>
        <a href="#"><FaXTwitter /></a>
        <a href="#"><FaGoogle /></a>
        <a href="#"><FaLinkedinIn /></a>
        <a href="#"><FaInstagram /></a>
        </div>
      </div>
      <div id={styles.box2}>
        <div id={styles.part1}>
          <h4>BLOGIFY</h4>
          <p>Blogify is a modern blogging platform built to empower writers, creators, and readers. It allows users to create, share, and explore blogs effortlessly in a clean and interactive interface. Whether you're a passionate writer or an avid reader, Blogify brings your ideas to life with a simple and beautiful experience.</p>
        </div>
        <div id={styles.part2}>
          <h4>Follow Us</h4>
           <span>Facebook</span><br />
           <span>Instagram</span><br />
           <span>Twitter</span><br />
           <span>Linkdin</span>
        </div>
        <div id={styles.part3}>
          <h4>Contact Us</h4>
          <span><FaHome /> Dombivali,Maharashtra</span><br />
          <span><MdPhone /> +91 9321235728</span><br />
          <span><MdEmail /> sairajshinde972@gmail.com</span>
        </div>
      </div>
      <div id={styles.box3}>
        <span id={styles.span1}><FaRegCopyright /> 2025 Copyright :</span><span id={styles.span2}>BLOGIFY.com | Made with ❤️ by Sairaj Shinde </span>
      </div>
     </div>
     <div id={styles.footerGap}></div> 
    </>
  )
}

export default Footer;
