// src/components/ProjectChat.jsx
import { useState, useEffect, useContext, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import useAxios from "../hooks/useAxios";
import { io } from "socket.io-client";

let socket;

export default function ProjectChat({ projectId, projectName = "Project Chat" }) {
  const { user } = useContext(AuthContext);
  const axios = useAxios();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  // Load chat history
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        if (!projectId) return;
        const res = await axios.get(`/messages/${projectId}`);
        setMessages(res.data || []);
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };

    fetchMessages();
  }, [projectId]);

  // Setup socket connection
  useEffect(() => {
    if (!projectId || !user) return;

    if (!socket) {
      socket = io("http://localhost:5000", {
        transports: ["websocket"],
      });
    }

    socket.emit("joinProject", projectId);

    // Listen for new messages
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.emit("leaveProject", projectId);
      socket.off("receiveMessage");
    };
  }, [projectId, user]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    // Emit to backend → backend saves + broadcasts
    socket.emit("sendMessage", {
      projectId,
      user: { _id: user._id, name: user.name, email: user.email },
      message: newMessage,
    });

    setNewMessage("");
  };

  return (
    <div className="flex flex-col bg-white dark:bg-gray-800 dark:text-white shadow-md rounded-xl w-full md:w-96 p-4 transition-colors">
      <h2 className="font-bold text-gray-700 dark:text-gray-200 mb-4">
        {projectName}
      </h2>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto mb-4 max-h-80 space-y-2">
        {messages.map((msg, idx) => (
          <div
            key={msg._id || idx}
            className={`p-2 rounded-lg max-w-[80%] ${
              String(msg.user?._id) === String(user?._id)
                ? "bg-blue-100 dark:bg-blue-900 self-end text-right ml-auto"
                : "bg-gray-100 dark:bg-gray-700"
            }`}
          >
            <span className="font-semibold text-sm">
              {msg.user?.name || "Unknown"}:{" "}
            </span>
            <span className="text-sm">{msg.text}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form className="flex" onSubmit={handleSend}>
        <input
          type="text"
          className="flex-1 border rounded-l-xl p-2 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-r-xl"
        >
          Send
        </button>
      </form>
    </div>
  );
}
