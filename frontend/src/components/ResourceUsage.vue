<template>
  <div class="resource-usage">
    <h2>Resource Usage Statistics</h2>
    <div v-if="loading">Loading...</div>
    <div v-else>
      <ul>
        <li v-for="(resource, index) in resources" :key="index">
          {{ resource.name }}: {{ resource.usage }}%
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';

export default {
  name: 'ResourceUsage',
  setup() {
    const resources = ref([]);
    const loading = ref(true);

    const fetchResourceUsage = async () => {
      try {
        const response = await axios.get('/api/resource-usage');
        resources.value = response.data;
      } catch (error) {
        console.error('Error fetching resource usage:', error);
      } finally {
        loading.value = false;
      }
    };

    onMounted(fetchResourceUsage);

    return {
      resources,
      loading,
    };
  },
};
</script>

<style scoped>
.resource-usage {
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
}
</style>