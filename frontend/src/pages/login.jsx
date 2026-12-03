import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { email } from 'zod';
import API from '../components/api';
import {jwtDecode} from "jwt-decode";

function Login() {
  //const [email, setEmail] = useState(" ")
  //const [pass,setPass] = useState(" ")
  const location=useLocation();
  const [logindata,setLogindata]=useState({
    email:" ",
    password:" "
  })
  const navigate=useNavigate();

  function handlechange(e){
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
    })
  }
  const formsubmit = async(e)=>{
    //const registerdata=location.state
    e.preventDefault();
    try{
      const response=await API.post("/api/auth/login",logindata)
      if(response.data.success===true){
        localStorage.setItem("token",response.data.token)
        const decode=jwtDecode(response.data.token)
        if(decode.role==="admin"){
          alert("Login successful");
          navigate("/admin/dashboard",{state:response.data.message})
        }
        else{
          alert("Login successful");
        navigate("/dashboard",{state:response.data.message})
        }
      }
    }
    catch(error){
      console.log(error.response.data)
    }
  }
  return(
  <div className="h-screen bg-green-100 flex justify-center items-center">
    {/*}
    <div>
      <label>Email:</label>
      <input type="email" placeholder="Enter your email" required value={email} onChange={(e)=>setEmail(e.target.value)}></input>
      <br></br>
      <label>Password:</label>
      <input type="password" placeholder="Enter your password" required value={pass} onChange={(e)=>setPass(e.target.value)}></input>
      <br></br>
      <button type="submit" onClick={console.log(name,email,pass)}>Submit</button>
      <button type="submit" onClick={()=>print()}>Submit</button>
    </div>
    */}
    <form onSubmit={formsubmit} className="bg-white p-5 rounded-3xl shadow-2xl shadow-green-500 w-full max-w-2xl">

      <h2 className="text-2xl font-bold text-center mb-5">Login</h2>
      <input type="email" placeholder="Enter your email" required name="email" onChange={handlechange} className="w-full border border-gray-300 p-2 rounded-2xl mb-4 text-md"></input>
      <br></br>
      <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange} className="w-full border border-gray-300 p-2 rounded-2xl mb-4 text-md"></input>
      <br></br>
      <button type="submit" className="w-full bg-green-500 text-white p-3 font-bold rounded-3xl hover:bg-green-900">Submit</button>
    </form>
  </div>
  )
}

export default Login