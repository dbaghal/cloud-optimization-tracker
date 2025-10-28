<template>
  <div>
    <h2>Optimization Chart</h2>
    <chartjs-line :data="chartData" :options="chartOptions" />
  </div>
</template>

<script>
import { Line } from 'vue-chartjs';
import { ref } from 'vue';

export default {
  name: 'OptimizationChart',
  components: {
    'chartjs-line': Line,
  },
  setup() {
    const chartData = ref({
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
        {
          label: 'Optimization Data',
          backgroundColor: '#42A5F5',
          data: [40, 20, 12, 39, 10, 40, 39],
        },
      ],
    });

    const chartOptions = ref({
      responsive: true,
      maintainAspectRatio: false,
    });

    return {
      chartData,
      chartOptions,
    };
  },
};
</script>

<style scoped>
h2 {
  text-align: center;
}
</style>