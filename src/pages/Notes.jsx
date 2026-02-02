import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../services/notesApi";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  const loadNotes = async () => {
    const res = await getNotes();
    setNotes(res.data);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const saveNote = async () => {
    if (!title || !content) return;

    if (editId) {
      await updateNote(editId, { title, content });
    } else {
      await createNote({ title, content });
    }

    setTitle("");
    setContent("");
    setEditId(null);
    loadNotes();
  };

  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note._id);
  };

  const removeNote = async (id) => {
    await deleteNote(id);
    loadNotes();
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-6">
        <h2 className="text-3xl font-bold text-blue-600 mb-4">
          My Notes
        </h2>

        <input
          type="text"
          placeholder="Search notes..."
          className="w-full mb-4 p-2 border rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="bg-white p-4 rounded shadow mb-6">
          <input
            type="text"
            placeholder="Title"
            className="w-full p-2 border mb-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Content"
            className="w-full p-2 border mb-2"
            rows="4"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button
            onClick={saveNote}
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            {editId ? "Update Note" : "Add Note"}
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onEdit={editNote}
              onDelete={removeNote}
            />
          ))}
        </div>
      </div>
    </>
  );
}
