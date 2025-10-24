import React, { useState } from "react";

function Chat() {
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const users = ["John Doe", "Jane Smith"];

  const handleSend = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { sender: "You", text: input }]);
    setInput("");
  };

  return (
    <div className="row p-5 rounded shadow" style={{ background: 'linear-gradient(to bottom, #C7B8EA, #87CEEB)' }}>
      {/* Left: Conversation List */}
      <div className="col-md-4 border-end">
        <h5>Conversations</h5>
        <ul className="list-group">
          {users.map((u, i) => (
            <li
              key={i}
              className={`list-group-item ${selected === u ? "active" : ""}`}
              onClick={() => setSelected(u)}
              style={{ cursor: "pointer" }}
            >
              {u}
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Chat Window */}
      <div className="col-md-8">
        {selected ? (
          <>
            <h5>Chat with {selected}</h5>
            <div className="border p-3 mb-3" style={{ height: "300px", overflowY: "auto" }}>
              {messages.map((m, i) => (
                <div key={i}>
                  <strong>{m.sender}: </strong>{m.text}
                </div>
              ))}
            </div>
            <div className="d-flex">
              <input
                className="form-control me-2"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type message..."
              />
              <button className="btn btn-primary" onClick={handleSend}>Send</button>
            </div>
          </>
        ) : (
          <p>Select a conversation to start chatting</p>
        )}
      </div>
    </div>
  );
}

export default Chat;



