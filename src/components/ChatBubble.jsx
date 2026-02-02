export default function ChatBubble({ role, text }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg text-white ${
          isUser ? "bg-blue-600" : "bg-gray-400"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
