import API from "./api";

export const addNote = async (noteData) => {
  const res = await API.post("/notes", noteData);
  return res.data;
};

export const getNotes = async () => {
  const res = await API.get("/notes");
  return res.data;
};
