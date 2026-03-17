export default function MessageBubble({msg}){

return(

<div style={{padding:10}}>

<div style={{
background:"#eee",
display:"inline-block",
padding:10,
borderRadius:8
}}>

<div style={{fontSize:12,fontWeight:"bold"}}>
{msg.senderName}
</div>

<p style={{margin:0}}>
{msg.content}
</p>

<span style={{fontSize:10}}>
{new Date(msg.timestamp).toLocaleTimeString()}
</span>

</div>

</div>

);

}