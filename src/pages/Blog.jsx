import { useEffect ,useState} from 'react';
import  Navbar  from '../components/Navbar'
import { useParams } from 'react-router';
import Comment from '../components/comment';
import Footer from '../components/Footer';

const Blog = () => {

    const token = sessionStorage.getItem("token");

    const { id } = useParams(); 

    const [blog, setBlog] = useState([]);
    const [comments,setComments] = useState([]);

    const [emptyBox,setEmpty] = useState(false);
    const [save,setSaved] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      const res = await fetch(`http://localhost:5000/api/blog/${id}`);
      const data = await res.json();
    //   console.log(data);
      setBlog(data.Blog);
    };
    fetchBlog();
  }, [id]);


  useEffect(() => {
    const fetchComments = async () => {
      const res = await fetch(`http://localhost:5000/api/blog/comments/${id}`);
      const data = await res.json();
      setComments(data.comments);
      // console.log(data.comments);
    };
    fetchComments();
  }, [id]);



  const handleAddComment = async(event)=>{
  event.preventDefault();

  setEmpty(false);
  setSaved(false);
  
  const comment = event.target[0].value;

  if(comment.length === 0){
   setEmpty("Please Enter Comment :");
  }else if(comment){
   setEmpty(false);

   const res = await fetch('http://localhost:5000/api/blog/comments',{
    method:"POST",
    headers:{
      Authorization:`Bearer ${token}`,
      "Content-Type":"application/json",
    },
    body:JSON.stringify({comment,id}),
   });

   const Data = await res.json();
   console.log(Data);
   setSaved(Data.message);
   setTimeout(()=>{
   setSaved(false);
   event.target[0].value = "";
   },2000);
  }

  }

  return (
    <>
    <div id='blog-main'>
      <div id="nav-fixed">
        <Navbar></Navbar>
      </div>
     <div id="read-page">
      <div id="img">
        <img src={`http://localhost:5000${blog.BlogImageURL}`} alt="image" />
      </div>
       <h2>{blog.Title}</h2>
      <h6>{blog.Content}</h6>
        <div id='comment-box'>
          <div id="part1">
            <img src="/images/profile.jpg" alt="profile" />
           <span>Username</span>
          </div>
            <form id="part2" onSubmit={handleAddComment}>
              {emptyBox && <span id='empty'>{emptyBox}</span> || save && <span id='save'>{save}</span>}
            <textarea placeholder='Add a comment'></textarea>
            <br />
            <button type="submit" class="btn btn-primary add">Add Comment</button>
          </form>
        </div>
        <div id="comments">
         <h1>Comments :</h1>
          {comments ? comments.map((doc)=>{ return <Comment key={doc._id}  comment={doc} />}) :  <h2 id='no-comment'>No Comments.</h2>}
        </div>
         <Footer />
      </div>
    </div>
    </>
  )
}

export default Blog;
