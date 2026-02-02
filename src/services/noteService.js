import axios from "axios";

const API = "http://localhost:5000/api/notes";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
});

export const getNotes = (search = "") =>
  axios.get(`${API}?search=${search}`, authHeader());

export const createNote = (data) =>
  axios.post(API, data, authHeader());

export const updateNote = (id, data) =>
  axios.put(`${API}/${id}`, data, authHeader());

export const deleteNote = (id) =>
  axios.delete(`${API}/${id}`, authHeader());
