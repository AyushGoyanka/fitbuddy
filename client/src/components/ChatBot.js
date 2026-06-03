import { useState } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    const res = await fetch("http://localhost:PORT/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    setMessages([...newMessages, { role: "ai", text: data.reply }]);
  };

  return (
    <div className="flex flex-col h-full border rounded overflow-hidden">

      {/* HEADER */}
      <div className="bg-blue-600 text-white p-2 font-bold">
        FitBuddy AI
      </div>

      {/* MESSAGES */}
      <div className="flex-1 p-2 overflow-y-auto">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`my-1 ${
              msg.role === "user" ? "text-right" : "text-left"
            }`}
          >
            <span className="inline-block bg-gray-200 p-2 rounded">
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="flex border-t p-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border p-1 rounded"
          placeholder="Ask FitBuddy..."
        />

        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-3 ml-2 rounded"
        >
          Send
        </button>
      </div>

    </div>
  );
}