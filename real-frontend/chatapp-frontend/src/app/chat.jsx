'use client'
import React, { useState, useEffect } from 'react'
import io from 'socket.io-client'

const Chat = () => {
  const [msg, setMsg] = useState('Hello everyone')
  const [socket, setSocket] = useState(null)
  const [messages, setMessages] = useState([]);

  // Create socket connection on mount; clean up on unmount.
  useEffect(() => {
    const newSocket = io('http://localhost:8000')
    setSocket(newSocket)
    return () => newSocket.close()
  }, [])

  const sndMsg = (e) => {
    e.preventDefault()
    console.log("Message", msg)
    if (!socket || !msg.trim()) return
    socket.emit('chat message', msg)
    setMessages([...messages, msg]);
    setMsg('')
  }

  return (
    <div>
      <form onSubmit={sndMsg}>
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Type a message"
          className="border px-3 py-2 mr-2"
        />
        <button
          type="submit"
          className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg"
        >
          Send
        </button>
      </form>
    </div>
  )
}

export default Chat
