import { useState } from "react";
import {useNavigate} from 'react-router-dom'

const SignUp = () => {

  const navigate = useNavigate();

  const [loader,setLoader] = useState(false);

  const [message1,setMessage] = useState(false);
  const [error1,setError] = useState(false);


  const [usernameErr,setUsernameErr] = useState(false);
  const [emailErr,setEmailErr] = useState(false);
  const [passwordErr,setPasswordErr] = useState(false);
  const [confirmPErr,setConfirmPErr] = useState(false);
  const [checkboxErr,setCheckboxErr] = useState(false);

  const[boxAnimation,setBoxAnimation] = useState(false);

  const handleSignupSubmit = async (event) =>{
  event.preventDefault();

  setUsernameErr(false);
  setEmailErr(false);
  setPasswordErr(false);
  setConfirmPErr(false);
  setCheckboxErr(false);

  setBoxAnimation(false);
  setMessage(false);
  setError(false);

  const Username = event.target[0].value;
  const Email = event.target[1].value;
  const Password = event.target[2].value;
  const Confirm_Password = event.target[3].value;
  const Checkbox = event.target[4].checked;


  if(Username.length === 0){
    setUsernameErr(true);
  }

  if(Email.length === 0){
    setEmailErr(true)
  }

  if(Password.length === 0 && Confirm_Password.length === 0){
    setPasswordErr(true);
    setConfirmPErr("Please enter confirm password:");
  }else if(Password.length === 0){
    setPasswordErr(true);
  }else if(Confirm_Password.length === 0){
    setConfirmPErr("Please enter confirm password:");
  }else if(Password && Confirm_Password){
    if(Password === Confirm_Password){

    if(Username && Email && Password && Confirm_Password && Checkbox){
      setLoader(true);
      const res = await fetch('http://localhost:5000/api/user/signup',{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({Username,Email,Password})
      });
      

      if(!res.ok){
      const errorData = await res.json();
      setTimeout(()=>{
        setError(errorData.error);
        setLoader(false);
      },2000)
      }else if(res.ok){
      const messageData = await res.json();
      setMessage(messageData.message);
      setTimeout(()=>{
      setLoader(false);
      navigate("/");
      },3000)
      }
    }
    }else{
      return setConfirmPErr("Does not match password:");
    }
  }

  if(Checkbox === false){
   setCheckboxErr(true);
  }else if(Checkbox === true){
    setTimeout(()=>{
    event.target.reset();
    },3000);
  }
  
  if(!Username && !Email && !Password && !Confirm_Password && !Checkbox){
   setBoxAnimation(true);
  }
  
  }

  return (
    <div id="main1">
      <div id={ boxAnimation ? "box1-animation" : "box1" }>
         <div id="heading">
          <h1>Sign up</h1>
         </div>
         <div id="inputs">
      { message1 && <h3 id="Message1">{message1}</h3> || error1 && <h3 id="Error1">{error1}</h3> }
          <form onSubmit={handleSignupSubmit}>
          { usernameErr && <span id="error">Please Enter Username:</span> }
          <input className="input-val" type="text" placeholder="Username" />
          { emailErr && <span id="error">Please Enter Email:</span>}
          <input className="input-val" type="email"  placeholder="Email"/>
          { passwordErr && <span id="error">Please Enter Password:</span>}
          <input className="input-val" type="password" placeholder="Password" />
          { confirmPErr && <span id="error">{confirmPErr}</span>}
          <input className="input-val" type="password" placeholder="Confirm Password" />
          <input id="checkbox" type="checkbox"/>
          <small id="check-info">Agree with Terms & Conditions.</small>
          <br />
          {checkboxErr && <span id="error">Please Select checkbox.</span>}
          <button id="btn1" type="submit">
            { loader && <div className="spinner-border text-light" role="status" style={{width:"15px",height:"15px",margin:"0 8px 0 0"}}>
            <span className="visually-hidden">Loading...</span>
          </div>}Sign up</button>
          </form>
         </div>
         <div id="Login-info">
           <span>Already signup ?</span> <a href="/log-in">Log-in here</a>
         </div>
      </div>
    </div>
  )
}

export default SignUp;
