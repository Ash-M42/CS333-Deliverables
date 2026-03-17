import { useState } from "react";
import apiClient from "../api/apiClient";
import { useNavigate } from "react-router-dom";

export default function Signup(){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const signup = async ()=>{

try{
await apiClient.post("/api/auth/signup",{email,password});
navigate("/chat");
}
catch{
alert("Signup failed");
}

};

return(

<div style={{display:"flex",flexDirection:"column",alignItems:"center",marginTop:100}}>

<h2>Signup</h2>

<input placeholder="Email" onChange={e=>setEmail(e.target.value)} />

<input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />

<button onClick={signup}>Create Account</button>

</div>

);

}