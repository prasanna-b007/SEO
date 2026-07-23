import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/dashboard';

export const dashboardService = {
  getDashboardStats: async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch dashboard stats');
    }
  }
};
