<template>
  <div class="dashboard">
    <h1>Cloud Optimization Dashboard</h1>
    <OptimizationChart />
    <ResourceUsage />
    <div class="metrics">
      <h2>Optimization Metrics</h2>
      <!-- Additional metrics can be displayed here -->
    </div>
  </div>
</template>

<script>
import OptimizationChart from './OptimizationChart.vue';
import ResourceUsage from './ResourceUsage.vue';

export default {
  name: 'Dashboard',
  components: {
    OptimizationChart,
    ResourceUsage
  }
};
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.metrics {
  margin-top: 20px;
}
</style>