<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Buyers</h1>
        <p class="text-gray-500 dark:text-gray-400">Manage distributors and retailers financing repayment</p>
      </div>
      <div class="flex gap-3">
        <button class="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary-500/20">
          <Plus class="w-4 h-4" />
          Add Buyer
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
            placeholder="Search buyer name, location or ID..." 
            class="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div class="flex gap-3">
          <select class="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            <option>All Types</option>
            <option>Distributor</option>
            <option>Retailer</option>
            <option>Stockist</option>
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
              <th class="px-6 py-4">Buyer Name</th>
              <th class="px-6 py-4">Type</th>
              <th class="px-6 py-4 text-right">Outstanding Balance</th>
              <th class="px-6 py-4 text-center">DPD</th>
              <th class="px-6 py-4">Status</th>
              <th class="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
            <tr v-for="buyer in buyers" :key="buyer.id" class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                    {{ buyer.name.charAt(0) }}
                  </div>
                  <div>
                    <div class="font-medium text-gray-900 dark:text-white">{{ buyer.name }}</div>
                    <div class="text-xs text-gray-500">{{ buyer.location }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
                  {{ buyer.type }}
                </span>
              </td>
              <td class="px-6 py-4 text-right font-medium text-gray-900 dark:text-white">
                {{ buyer.outstanding }}
              </td>
              <td class="px-6 py-4 text-center">
                <span :class="[
                  'font-medium',
                  buyer.dpd > 30 ? 'text-red-500' : (buyer.dpd > 0 ? 'text-amber-500' : 'text-green-500')
                ]">
                  {{ buyer.dpd }} days
                </span>
              </td>
              <td class="px-6 py-4">
                <span :class="[
                  'px-2 py-1 text-xs font-medium rounded-full',
                  buyer.status === 'Active' ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                ]">
                  {{ buyer.status }}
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
        <span class="text-sm text-gray-500">Showing 1-10 of 1,245 buyers</span>
        <div class="flex gap-2">
          <button class="px-3 py-1 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-sm">Previous</button>
          <button class="px-3 py-1 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-sm">Next</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Plus, Search, Filter, MoreHorizontal } from 'lucide-vue-next';

definePageMeta({
  layout: 'default'
});

const buyers = ref([
  { id: 'BUY-201', name: 'Krishna Stores', location: 'Mumbai, MH', type: 'Retailer', outstanding: '₹2.5 L', dpd: 0, status: 'Active' },
  { id: 'BUY-202', name: 'Shiva Distributors', location: 'Pune, MH', type: 'Distributor', outstanding: '₹45 L', dpd: 5, status: 'Active' },
  { id: 'BUY-203', name: 'Laxmi Supermarket', location: 'Bangalore, KA', type: 'Retailer', outstanding: '₹12 L', dpd: 45, status: 'Blocked' },
  { id: 'BUY-204', name: 'Patel Agencies', location: 'Ahmedabad, GJ', type: 'Stockist', outstanding: '₹1.8 Cr', dpd: 12, status: 'Active' },
  { id: 'BUY-205', name: 'Ravi General Stores', location: 'Delhi, DEL', type: 'Retailer', outstanding: '₹50 K', dpd: 0, status: 'Active' },
]);
</script>
