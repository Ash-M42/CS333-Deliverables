import { useState } from "react";
import apiClient from "../api/apiClient";

export default function UserSearch({setSelectedUser}){

const [term,setTerm] = useState("");
const [results,setResults] = useState([]);

const search = async ()=>{
const res = await apiClient.post("/api/contacts/search",{searchTerm:term});
setResults(res.data.contacts);
};

return(

<div>

<input placeholder="Search users" onChange={e=>setTerm(e.target.value)} />

<button onClick={search}>Search</button>

{results.map(r=>(
<div key={r._id} onClick={()=>setSelectedUser(r)}>

{r.firstName} {r.lastName}

</div>
))}

</div>

);

}