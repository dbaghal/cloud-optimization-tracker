<template>
  <div class="home">
    <h1>Cloud Optimization Tracker</h1>
    <p>Welcome to the Cloud Optimization Tracker application. Here you can monitor and optimize your cloud resources effectively.</p>
    <Dashboard />
    <ResourceUsage />
    <OptimizationChart />
  </div>
</template>

<script>
import Dashboard from '@/components/Dashboard.vue';
import ResourceUsage from '@/components/ResourceUsage.vue';
import OptimizationChart from '@/components/OptimizationChart.vue';

export default {
  name: 'Home',
  components: {
    Dashboard,
    ResourceUsage,
    OptimizationChart
  }
}
</script>

<style scoped>
.home {
  text-align: center;
  padding: 20px;
}
</style>