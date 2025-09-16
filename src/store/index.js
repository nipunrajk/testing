import { createStore } from 'vuex';
import axios from 'axios';

export default createStore({
  state: {
    users: [],
    currentPage: 1,
    totalPages: 1,
  },
  mutations: {
    SET_USERS(state, payload) {
      state.users = payload.data || [];
      state.currentPage = payload.page || 1;
      state.totalPages = payload.total_pages || 1;
    },
    SET_ADD_USER(state, payload) {
      state.users.push(payload);
    },
    SET_DELETE_USER(state, userId) {
      state.users = state.users.filter((user) => user.id !== userId);
    },
  },
  actions: {
    async fetchUsers({ commit }) {
      try {
        const response = await axios.get('/api/users');
        commit('SET_USERS', response.data);
      } catch (error) {
        console.error('Error fetching users:', {
          message: error.message,
          status: error.response?.status,
          statusText: error.response?.statusText
        });
        throw error;
      }
    },
    async addUser({ commit }, newUser) {
      commit('SET_ADD_USER', newUser);
    },
    async deleteUser({ commit }, userId) {
      commit('SET_DELETE_USER', userId);
    },
  },
  getters: {
    allUsers: (state) => state.users,
    currentPage: (state) => state.currentPage,
    totalPages: (state) => state.totalPages,
  },
});
