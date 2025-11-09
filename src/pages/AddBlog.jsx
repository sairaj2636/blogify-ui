import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const AddBlog = () => {

  const [fileError, setFileError] = useState(false);
  const [titleError, setTitleError] = useState(false);
  const [contentError, setContentError] = useState(false);
  const [loader,setLoader] = useState(false);

  const handleDataSubmit = async (event) => {
    event.preventDefault();

    setFileError(false);
    setTitleError(false);
    setContentError(false);
    setLoader(false);

    const FILE = event.target.file.files[0]; 
    const TITLE = event.target.title.value.trim();
    const CONTENT = event.target.content.value.trim();


    if (!FILE) {
      setFileError(true);
    }

    if (TITLE.length === 0) {
      setTitleError(true);
    }

    if (CONTENT.length === 0) {
      setContentError(true);
    }
  


    if(FILE && TITLE  && CONTENT){
     setLoader(true);

     const token = sessionStorage.getItem("token");

     const formData = new FormData();
     formData.append('title',TITLE);
     formData.append('content',CONTENT);
     formData.append('image',FILE);
     
     try {
      const res = await fetch('http://localhost:5000/api/blog/add-blog',{
     method:"POST",
     headers:{
      Authorization:`Bearer ${token}`,
     },
     body:formData,
     });

     const data = await res.json();
     console.log("Server response :",data);
     
     setTimeout(()=>{
      setLoader(false);
      event.target.reset();
    },1000);
  }catch(err){
  console.error("upload failed !:",err);
  setLoader(false);
  }

    };
  };

  return (
    <div id="AddBlog">
      <Navbar  />
      <div id="Mainbox">
        <Sidebar />
        <div id="AddBox">
          <div id="input-box">
            <p>Choose image for your blog:</p>
            <form onSubmit={handleDataSubmit}>
              {fileError && (
                <small className="ErrMessage">Please select image:</small>
              )}
              <input id="file" type="file" name="file" />

              {titleError && (
                <small className="ErrMessage">Please enter a title:</small>
              )}
              <input
                id="title"
                type="text"
                name="title"
                placeholder="Enter your title..."
              />

              {contentError && (
                <small className="ErrMessage">Please enter content:</small>
              )}
              <textarea
                id="textarea"
                name="content"
                placeholder="Enter your content here..."
              ></textarea>

              <button id="btn" type="submit">{ loader && <div class="spinner-border text-light loader" role="status" style={{width:"18px",height:"18px",margin:"0 8px 0 0"}}>
  <span class="visually-hidden">Loading...</span>
</div>}
                Add Blog
              </button>
            </form>
          </div>
          <div id="YourBlogs">
            <h2>There are no previously added blogs...</h2>
             
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBlog;
