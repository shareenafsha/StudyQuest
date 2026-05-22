import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

// Quiz API calls
export const quizAPI = {
  saveResult: async (quizData, token) => {
    const response = await axios.post(`${API_BASE_URL}/quiz/save`, quizData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  getHistory: async (token) => {
    const response = await axios.get(`${API_BASE_URL}/quiz/history`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  getStats: async (token) => {
    const response = await axios.get(`${API_BASE_URL}/quiz/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

// AI API calls
export const aiAPI = {
  generateFromTopic: async (topic, numQuestions = 5) => {
    const response = await axios.post(`${API_BASE_URL}/ai/generate-from-topic`, {
      topic,
      numQuestions,
    });
    return response.data;
  },

  generateFromPDF: async (file, numQuestions = 5, token) => {
    const formData = new FormData();
    formData.append("pdf", file);
    formData.append("numQuestions", numQuestions);

    const response = await axios.post(`${API_BASE_URL}/ai/generate-from-pdf`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },
};

// Admin API calls
export const adminAPI = {
  getStats: async (token) => {
    const response = await axios.get(`${API_BASE_URL}/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  getAllUsers: async (token) => {
    const response = await axios.get(`${API_BASE_URL}/admin/users`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  deleteUser: async (userId, token) => {
    const response = await axios.delete(`${API_BASE_URL}/admin/users/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  getLeaderboard: async (token) => {
    const response = await axios.get(`${API_BASE_URL}/admin/leaderboard`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  updateUserRole: async (userId, role, token) => {
    const response = await axios.put(`${API_BASE_URL}/admin/users/${userId}/role`, { role }, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};
