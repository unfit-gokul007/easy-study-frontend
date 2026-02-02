import axios from "axios";

const API = "http://localhost:5000/api/files";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
});

export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return axios.post(API, formData, {
    headers: {
      ...authHeader().headers,
      "Content-Type": "multipart/form-data"
    }
  });
};

export const getFiles = () =>
  axios.get(API, authHeader());
