import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";

export default function ChatWindow({messages,sendMessage,selectedUser}){

if(!selectedUser){
return <div style={{flex:1}}>Select a conversation</div>
}

return(

<div style={{flex:1,display:"flex",flexDirection:"column"}}>

<h3 style={{padding:10}}>
{selectedUser.firstName} {selectedUser.lastName}
</h3>

<div style={{flex:1,overflowY:"scroll"}}>

{messages.map(m=>(
<MessageBubble key={m._id} msg={m}/>
))}

</div>

<MessageInput sendMessage={sendMessage}/>

</div>

);

}