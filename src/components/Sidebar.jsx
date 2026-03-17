import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import UserSearch from "./UserSearch";

export default function Sidebar({setSelectedUser,loadMessages}){

const [contacts,setContacts] = useState([]);

useEffect(()=>{
loadContacts();
},[]);

const loadContacts = async ()=>{
const res = await apiClient.get("/api/contacts/get-contacts-for-list");
setContacts(res.data.contacts);
};

return(

<div style={{width:300,borderRight:"1px solid gray",padding:10}}>

<h3>Direct Messages</h3>

<UserSearch setSelectedUser={setSelectedUser}/>

{contacts.map(c=>(
<div
key={c._id}
onClick={()=>{
setSelectedUser(c);
loadMessages(c._id);
}}
style={{cursor:"pointer",padding:10}}
>

{c.firstName} {c.lastName}

</div>
))}

</div>

);

}