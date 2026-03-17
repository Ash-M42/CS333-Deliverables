import { useState } from "react";

export default function MessageInput({sendMessage}){

const [text,setText] = useState("");

return(

<div style={{display:"flex",padding:10}}>

<input
style={{flex:1}}
value={text}
onChange={e=>setText(e.target.value)}
/>

<button
onClick={()=>{
sendMessage(text);
setText("");
}}
>
Send
</button>

</div>

);

}