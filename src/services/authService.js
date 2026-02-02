import axios from "axios";

// ✅ USE YOUR RENDER BACKEND URL
const API_URL = "https://easy-study-backend.onrender.com/api/auth";

// LOGIN
export const loginUser = async (data) => {
  const res = await axios.post(`${API_URL}/login`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.data;
};

// SIGNUP
export const signupUser = async (data) => {
  const res = await axios.post(`${API_URL}/register`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.data;
};
