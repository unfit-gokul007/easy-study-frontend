import { useEffect, useState } from "react";
import { getChats } from "../services/chatApi";

export default function ChatSidebar({ onSelect }) {
  const [chats, setChats] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getChats().then((res) => setChats(res.data));
  }, []);

  const filtered = chats.filter((c) =>
    c.messages[0]?.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full md:w-1/4 bg-blue-50 p-4 overflow-y-auto">
      <input
        type="text"
        placeholder="Search chats..."
        className="w-full p-2 mb-4 border rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((chat) => (
        <div
          key={chat._id}
          className="p-2 mb-2 bg-white rounded cursor-pointer hover:bg-blue-100"
          onClick={() => onSelect(chat)}
        >
          {chat.messages[0]?.text.slice(0, 30)}...
        </div>
      ))}
    </div>
  );
}
