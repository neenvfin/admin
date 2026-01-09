<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Portfolio Analytics</h1>
        <p class="text-gray-500 dark:text-gray-400">Deep dive into portfolio performance and risk</p>
      </div>
      <div class="flex gap-3">
        <select class="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
          <option>Financial Year 2024-25</option>
          <option>Q3 2024</option>
          <option>Q2 2024</option>
        </select>
        <button class="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <Download class="w-4 h-4" />
          Download PDF
        </button>
      </div>
    </div>

    <!-- Summary Metrics -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <p class="text-sm font-medium text-gray-500">Total AUM</p>
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white mt-1">₹85.4 Cr</h3>
        <span class="text-xs text-green-600 flex items-center mt-2">
          <TrendingUp class="w-3 h-3 mr-1" /> +15.2% vs last quarter
        </span>
      </div>
      <div class="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <p class="text-sm font-medium text-gray-500">Total Active Loans</p>
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white mt-1">1,204</h3>
        <span class="text-xs text-green-600 flex items-center mt-2">
          <TrendingUp class="w-3 h-3 mr-1" /> +85 new this month
        </span>
      </div>
      <div class="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <p class="text-sm font-medium text-gray-500">Gross NPA %</p>
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white mt-1">1.2%</h3>
        <span class="text-xs text-green-600 flex items-center mt-2">
          <TrendingDown class="w-3 h-3 mr-1" /> -0.3% improvement
        </span>
      </div>
      <div class="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <p class="text-sm font-medium text-gray-500">Avg. Portfolio Yield</p>
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white mt-1">13.8%</h3>
        <span class="text-xs text-gray-500 flex items-center mt-2">
          Stable
        </span>
      </div>
    </div>

    <!-- Charts Area (Placeholders) -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Exposure by Industry -->
      <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Exposure by Anchor Industry</h3>
        <div class="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-dashed border-gray-200 dark:border-gray-700">
          <div class="text-center text-gray-400">
            <PieChart class="w-10 h-10 mx-auto mb-2 opacity-50" />
            <span class="text-sm">Chart Visualization Placeholder</span>
          </div>
        </div>
      </div>

      <!-- Aging Analysis -->
      <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Portfolio Aging Analysis</h3>
        <div class="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-dashed border-gray-200 dark:border-gray-700">
          <div class="text-center text-gray-400">
            <BarChart3 class="w-10 h-10 mx-auto mb-2 opacity-50" />
            <span class="text-sm">Chart Visualization Placeholder</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Breakdown Table -->
    <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
      <div class="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Program Breakdown</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm text-gray-600 dark:text-gray-400">
          <thead class="bg-gray-50 dark:bg-gray-900/50 text-xs uppercase font-medium">
            <tr>
              <th class="px-6 py-4">Program / Anchor</th>
              <th class="px-6 py-4 text-right">Total Exposure</th>
              <th class="px-6 py-4 text-right">Disbursed (YTD)</th>
              <th class="px-6 py-4 text-right">Collected (YTD)</th>
              <th class="px-6 py-4 text-right">Utilization %</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
            <tr v-for="program in programs" :key="program.name" class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">
                {{ program.name }}
              </td>
              <td class="px-6 py-4 text-right">{{ program.exposure }}</td>
              <td class="px-6 py-4 text-right">{{ program.disbursed }}</td>
              <td class="px-6 py-4 text-right">{{ program.collected }}</td>
              <td class="px-6 py-4 text-right">
                <div class="flex items-center justify-end gap-2">
                  <span>{{ program.utilization }}%</span>
                  <div class="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div class="h-full bg-primary-600 rounded-full" :style="{ width: program.utilization + '%' }"></div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Download, TrendingUp, TrendingDown, PieChart, BarChart3 } from 'lucide-vue-next';

definePageMeta({
  layout: 'default'
});

const programs = ref([
  { name: 'Reliance Retail SCF', exposure: '₹42.5 Cr', disbursed: '₹120 Cr', collected: '₹115 Cr', utilization: 85 },
  { name: 'Tata Motors Vendor Fin', exposure: '₹28.2 Cr', disbursed: '₹85 Cr', collected: '₹82 Cr', utilization: 62 },
  { name: 'HUL Distributor Fin', exposure: '₹14.7 Cr', disbursed: '₹45 Cr', collected: '₹44 Cr', utilization: 91 },
]);
</script>
