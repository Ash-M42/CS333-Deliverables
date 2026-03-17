import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import { socket } from "../socket/socket";

export default function Chat() {

  const [user,setUser] = useState(null);
  const [selectedUser,setSelectedUser] = useState(null);
  const [messages,setMessages] = useState([]);
  const [contactsMap,setContactsMap] = useState({});

  // Load logged in user + contacts
  useEffect(()=>{
    loadUser();
    loadContacts();
  },[]);


  // Refresh messages every 0.5 seconds
  useEffect(() => {

    if (!selectedUser) return;

    const interval = setInterval(() => {
      loadMessages(selectedUser._id);
    }, 500);

    return () => clearInterval(interval);

  }, [selectedUser]);


  const loadUser = async ()=>{
    const res = await apiClient.get("/api/auth/userinfo");
    setUser(res.data);
  };


  const loadContacts = async ()=>{
    const res = await apiClient.get("/api/contacts/all-contacts");

    const map = {};
    res.data.contacts.forEach(c=>{
      map[c.value] = c.label;
    });

    setContactsMap(map);
  };


  const loadMessages = async (contactId)=>{

  const res = await apiClient.post(
    "/api/messages/get-messages",
    {id:contactId}
  );

  const msgs = res.data.messages.map(m => {

    let senderName;

    if(m.sender === user?.id){
      senderName = "You";
    } else {
      senderName = contactsMap[m.sender] || m.sender;
    }

    return {
      ...m,
      senderName
    };

  });

  setMessages(msgs);

};


  const sendMessage = (text)=>{

    if(!text || !selectedUser) return;

    const messageData = {
      sender: user.id,
      recipient: selectedUser._id,
      content: text,
      messageType: "text"
    };

    socket.emit("sendMessage", messageData);

    setMessages(prev => [
      ...prev,
      {
        ...messageData,
        senderName: contactsMap[user.id] || "You",
        timestamp: new Date()
      }
    ]);

  };


  return(

  <div style={{display:"flex",height:"100vh"}}>

    <Sidebar
      setSelectedUser={setSelectedUser}
      loadMessages={loadMessages}
    />

    <ChatWindow
      messages={messages}
      sendMessage={sendMessage}
      selectedUser={selectedUser}
    />

  </div>

  );

}