export default function FileItem({ file, onClick }) {
  return (
    <div
      onClick={onClick}
      className="p-2 bg-blue-500 rounded mb-2 cursor-pointer hover:bg-blue-400"
    >
      {file.originalName}
    </div>
  );
}
