import { useState } from "react";
import {useNavigate} from 'react-router-dom'

const LogIn = () => {

  const [notFound,setNotFound] = useState("");
  const [okMessage,setOKMessage] = useState("");

  const navigate = useNavigate();
  

  const [emailErr,setEmailErr] = useState(false);
  const [passwordErr,setPasswordErr] = useState(false);
  const [checkboxErr,setCheckboxErr] = useState(false);

  const [loader,setLoader] = useState(false);
  const[boxAnimation,setBoxAnimation] = useState(false);

  const handleLoginSubmit = async(event)=>{
  event.preventDefault();

  setEmailErr(false);
  setPasswordErr(false);
  setCheckboxErr(false);
  setBoxAnimation(false)

  const Email = event.target[0].value;
  const Password = event.target[1].value;
  const Checkbox = event.target[2].checked;

  if(Email.length === 0){
   setEmailErr("Please Enter Email:");
  }

  if(Password.length === 0){
  setPasswordErr("Please Enter Password:");
  }

  if(Email.length === 0 && Password.length === 0 ){
   setBoxAnimation(true);
  }


  if(Checkbox === false){
  setCheckboxErr(true);
  }else if(Checkbox === true){
   if(Email && Password && Checkbox){
    setLoader(true);

    const res = await fetch('http://localhost:5000/api/user/login',{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({Email,Password})
    });

    if(!res.ok){
      const errorData = await res.json();
      if(errorData.error && errorData.emailErr && errorData.passwordErr){
        setEmailErr(errorData.emailErr);
        setPasswordErr(errorData.passwordErr);
        setNotFound(errorData.error);
        setLoader(false);
      }else if(errorData.passwordErr){
        setNotFound(false);
        setOKMessage(false);
       setPasswordErr(errorData.passwordErr);
       setLoader(false);
      }
    }

    if(res.ok){
     const okMessage = await res.json();
     sessionStorage.setItem("token",okMessage.token);
     setTimeout(()=>{
     setOKMessage(okMessage.message);
     },1000);
     setTimeout(()=>{
     navigate("/");
    },3000);
    }

   }
  }

  }
  
  return (
    <div id="main2">
      <div id={ boxAnimation ? "box2-A" : "box2"}>
         <div id="heading2">
          <h1>Log in</h1>
         </div>
         <div id="inputs2">
          <h1>Welcome Back</h1>
          {notFound && <h2 id="not-found">{notFound}</h2> || okMessage && <h2 id="found">{okMessage}</h2>}
          <form onSubmit={handleLoginSubmit}>
          { emailErr && <span id="error2">{emailErr}</span> }
          <input className="input-val2" type="email"  placeholder="Email"/>
          { passwordErr && <span id="error2">{passwordErr}</span> }
          <input className="input-val2" type="password" placeholder="Password"/>
          <input id="checkbox2" type="checkbox"/>
          <small id="check-info2">Remember me for 30 days.</small>
          <br />
          {checkboxErr && <span id="error2">Please Select checkbox.</span> }
          <button id="btn2" type="submit">{ loader && <div class="spinner-border text-light" role="status" style={{width:"15px",height:"15px",margin:"0 8px 0 0"}}>
            <span class="visually-hidden">Loading...</span>
          </div>}Log in</button>
          </form>
         </div>
         <div id="Login-info2">
           <span>Don't have an account ?</span> <a href="/sign-up">Sign-up here</a>
         </div>
      </div>
    </div>
  )
}

export default LogIn;
