import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl text-blue-600 font-bold">
        Easy Study Dashboard 🎓
      </h1>

      <button
        onClick={() => navigate("/chat")}
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        Open Chat
      </button>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          navigate("/");
        }}
        className="bg-red-500 text-white px-6 py-2 rounded"
      >
        Logout
      </button>
      <button
  onClick={() => navigate("/notes")}
  className="bg-green-600 text-white px-6 py-2 rounded"
>
  Notes
</button>
<button
  onClick={() => navigate("/upload")}
  className="bg-purple-600 text-white px-6 py-2 rounded"
>
  Upload Files
</button>

    </div>
  );
}
