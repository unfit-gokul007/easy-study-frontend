export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-bold text-blue-600">{note.title}</h3>
      <p className="text-gray-700 mt-2">{note.content}</p>

      <div className="flex justify-end gap-2 mt-4">
        <button
          onClick={() => onEdit(note)}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(note._id)}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
