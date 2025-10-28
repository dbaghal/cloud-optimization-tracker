import Vue from 'vue';
import Vuex from 'vuex';

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    optimizationData: null,
    resourceUsage: null,
  },
  mutations: {
    setOptimizationData(state, data) {
      state.optimizationData = data;
    },
    setResourceUsage(state, data) {
      state.resourceUsage = data;
    },
  },
  actions: {
    fetchOptimizationData({ commit }) {
      // Fetch optimization data from the backend API
      // Example: axios.get('/api/optimization').then(response => {
      //   commit('setOptimizationData', response.data);
      // });
    },
    fetchResourceUsage({ commit }) {
      // Fetch resource usage data from the backend API
      // Example: axios.get('/api/resource-usage').then(response => {
      //   commit('setResourceUsage', response.data);
      // });
    },
  },
  getters: {
    optimizationData: (state) => state.optimizationData,
    resourceUsage: (state) => state.resourceUsage,
  },
});