import FileItem from "./FileItem";

export default function Sidebar({ files, onSelect }) {
  return (
    <div className="w-64 h-screen bg-blue-600 text-white fixed">
      <h1 className="p-4 font-bold text-xl">Easy Study</h1>

      <div className="p-2">
        {files.map((file) => (
          <FileItem
            key={file._id}
            file={file}
            onClick={() => onSelect(file)}
          />
        ))}
      </div>
    </div>
  );
}
