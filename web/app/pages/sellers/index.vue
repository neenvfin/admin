<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Sellers</h1>
        <p class="text-gray-500 dark:text-gray-400">Manage suppliers and their invoice financing utilization</p>
      </div>
      <div class="flex gap-3">
        <button class="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary-500/20">
          <Plus class="w-4 h-4" />
          Onboard Seller
        </button>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
      <div class="flex flex-col md:flex-row gap-4">
        <div class="flex-1 relative">
          <Search class="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search seller name, GST or ID..." 
            class="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div class="flex gap-3">
          <select class="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            <option>All Anchors</option>
            <option>Reliance Retail</option>
            <option>Tata Motors</option>
          </select>
          <button class="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
            <Filter class="w-4 h-4" />
            More Filters
          </button>
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm text-gray-600 dark:text-gray-400">
          <thead class="bg-gray-50 dark:bg-gray-900/50 text-xs uppercase font-medium">
            <tr>
              <th class="px-6 py-4">Seller Name</th>
              <th class="px-6 py-4">Linked Anchor</th>
              <th class="px-6 py-4 text-right">Limit Utilized</th>
              <th class="px-6 py-4 text-right">Available Limit</th>
              <th class="px-6 py-4">Status</th>
              <th class="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
            <tr v-for="seller in sellers" :key="seller.id" class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold">
                    {{ seller.name.charAt(0) }}
                  </div>
                  <div>
                    <div class="font-medium text-gray-900 dark:text-white">{{ seller.name }}</div>
                    <div class="text-xs text-gray-500">{{ seller.gst }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <Building2 class="w-4 h-4 text-gray-400" />
                  <span class="text-gray-900 dark:text-white">{{ seller.anchor }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-right font-medium text-gray-900 dark:text-white">
                {{ seller.utilized }}
              </td>
              <td class="px-6 py-4 text-right">
                {{ seller.available }}
              </td>
              <td class="px-6 py-4">
                <span :class="[
                  'px-2 py-1 text-xs font-medium rounded-full',
                  seller.status === 'Active' ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                ]">
                  {{ seller.status }}
                </span>
              </td>
              <td class="px-6 py-4 text-right">
                <button class="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <MoreHorizontal class="w-5 h-5" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- Pagination -->
      <div class="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <span class="text-sm text-gray-500">Showing 1-10 of 230 sellers</span>
        <div class="flex gap-2">
          <button class="px-3 py-1 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-sm">Previous</button>
          <button class="px-3 py-1 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-sm">Next</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Plus, Search, Filter, Building2, MoreHorizontal } from 'lucide-vue-next';

definePageMeta({
  layout: 'default'
});

const sellers = ref([
  { id: 'SEL-101', name: 'Alpha Components Pvt Ltd', gst: '27AABCU9603R1ZN', anchor: 'Tata Motors', utilized: '₹2.5 Cr', available: '₹50 L', status: 'Active' },
  { id: 'SEL-102', name: 'Beta Logistics', gst: '07AAPCA8603R2ZM', anchor: 'Reliance Retail', utilized: '₹40 L', available: '₹1.2 Cr', status: 'Active' },
  { id: 'SEL-103', name: 'Gamma Packaging', gst: '29AAACW4903R1ZQ', anchor: 'Hul Private Ltd', utilized: '₹85 L', available: '₹15 L', status: 'Inactive' },
  { id: 'SEL-104', name: 'Delta Auto Parts', gst: '19AABCD2203R1ZR', anchor: 'Maruti Suzuki', utilized: '₹3.2 Cr', available: '₹80 L', status: 'Active' },
  { id: 'SEL-105', name: 'Epsilon Traders', gst: '33AABCT9903R1ZS', anchor: 'Reliance Retail', utilized: '₹12 L', available: '₹88 L', status: 'Active' },
]);
</script>
