<|vq_12345|>Sure, here are the contents for the file /cloud-optimization-tracker/cloud-optimization-tracker/frontend/src/views/Analytics.vue:

<|diff_marker|> 
<|diff_marker|> <template>
  <div class="analytics">
    <h1>Analytics Overview</h1>
    <OptimizationChart />
    <ResourceUsage />
  </div>
</template>

<script>
import OptimizationChart from '../components/OptimizationChart.vue';
import ResourceUsage from '../components/ResourceUsage.vue';

export default {
  name: 'Analytics',
  components: {
    OptimizationChart,
    ResourceUsage,
  },
};
</script>

<style scoped>
.analytics {
  padding: 20px;
}
</style>
