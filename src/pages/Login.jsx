import { useState } from "react";
import apiClient from "../api/apiClient";
import { useNavigate } from "react-router-dom";

export default function Login(){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const login = async ()=>{

try{
await apiClient.post("/api/auth/login",{email,password});
navigate("/chat");
}
catch{
alert("Login failed");
}

};

return(
<div style={{display:"flex",flexDirection:"column",alignItems:"center",marginTop:100}}>

<h2>Login</h2>

<input placeholder="Email" onChange={e=>setEmail(e.target.value)} />

<input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />

<button onClick={login}>Login</button>

<p onClick={()=>navigate("/signup")} style={{cursor:"pointer"}}>
Create account
</p>

</div>
);

}