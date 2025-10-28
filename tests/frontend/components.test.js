import { mount } from '@vue/test-utils';
import Dashboard from '../../frontend/src/components/Dashboard.vue';
import OptimizationChart from '../../frontend/src/components/OptimizationChart.vue';
import ResourceUsage from '../../frontend/src/components/ResourceUsage.vue';

describe('Dashboard.vue', () => {
  it('renders the dashboard component', () => {
    const wrapper = mount(Dashboard);
    expect(wrapper.exists()).toBe(true);
  });
});

describe('OptimizationChart.vue', () => {
  it('renders the optimization chart component', () => {
    const wrapper = mount(OptimizationChart);
    expect(wrapper.exists()).toBe(true);
  });
});

describe('ResourceUsage.vue', () => {
  it('renders the resource usage component', () => {
    const wrapper = mount(ResourceUsage);
    expect(wrapper.exists()).toBe(true);
  });
});