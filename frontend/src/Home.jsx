import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import '/.Home.css'


const socket = io("http://localhost:3000");

const Home = () => {
  const [message,setMessage] = useState("");
 const [chat, setChat] = useState([]);

 const handleChange = (e) => {
    setMessage(e.target.value);
  }

  useEffect(() => {
    socket.on('chat message', (msg) => {
        setChat((prevChat) => [...prevChat, msg]);
    });

    return () => {
        socket.off('chat message');
    }
}, []);

  const sendMessage = (e) => {
    e.preventDefault();
    if(message.trim()){
        socket.emit('chat message', message);
        setMessage("");
    }
    };

  return (
    <div>
      <h2>Chat App</h2>
      <div>
        {chat.map((msg,idx)=>(
            <div key={idx}>{msg}</div>
        ))}
      </div>
      <form onSubmit={sendMessage}>
        <label htmlFor="Type"><b>Type:</b></label>
        <input type="text" placeholder="Tyoe Your Message"value={message} onChange={handleChange}  />
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>

      {/* {submit && <p>You typed: {text}</p>} */}
    </div>
  );
};

export default Home;
