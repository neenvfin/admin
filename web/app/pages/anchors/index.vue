<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Anchors</h1>
        <p class="text-gray-500 dark:text-gray-400">Manage corporate anchors and their credit limits</p>
      </div>
      <div class="flex gap-3">
        <button class="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary-500/20">
          <Plus class="w-4 h-4" />
          Onboard Anchor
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
            placeholder="Search by name, industry or ID..." 
            class="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div class="flex gap-3">
          <select class="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            <option>All Industries</option>
            <option>Retail</option>
            <option>Automotive</option>
            <option>FMCG</option>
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
              <th class="px-6 py-4">Anchor Name</th>
              <th class="px-6 py-4">Industry</th>
              <th class="px-6 py-4 text-right">Credit Limit</th>
              <th class="px-6 py-4 text-center">Active Loans</th>
              <th class="px-6 py-4">Status</th>
              <th class="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
            <tr v-for="anchor in anchors" :key="anchor.id" class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold">
                    {{ anchor.name.charAt(0) }}
                  </div>
                  <div>
                    <div class="font-medium text-gray-900 dark:text-white">{{ anchor.name }}</div>
                    <div class="text-xs text-gray-500">{{ anchor.id }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700">
                  <Building2 class="w-3 h-3" />
                  {{ anchor.industry }}
                </span>
              </td>
              <td class="px-6 py-4 text-right font-medium text-gray-900 dark:text-white">
                {{ anchor.creditLimit }}
              </td>
              <td class="px-6 py-4 text-center">
                {{ anchor.activeLoans }}
              </td>
              <td class="px-6 py-4">
                <span :class="[
                  'px-2 py-1 text-xs font-medium rounded-full',
                  anchor.status === 'Active' ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
                ]">
                  {{ anchor.status }}
                </span>
              </td>
              <td class="px-6 py-4 text-right">
                <button class="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <MoreVertical class="w-5 h-5" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- Pagination -->
      <div class="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <span class="text-sm text-gray-500">Showing 1-10 of 45 anchors</span>
        <div class="flex gap-2">
          <button class="px-3 py-1 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-sm">Previous</button>
          <button class="px-3 py-1 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-sm">Next</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Plus, Search, Filter, Building2, MoreVertical } from 'lucide-vue-next';

definePageMeta({
  layout: 'default'
});

const anchors = ref([
  { id: 'ANC-001', name: 'Reliance Retail', industry: 'Retail', creditLimit: '₹500 Cr', activeLoans: 124, status: 'Active' },
  { id: 'ANC-002', name: 'Tata Motors', industry: 'Automotive', creditLimit: '₹350 Cr', activeLoans: 85, status: 'Active' },
  { id: 'ANC-003', name: 'Hul Private Ltd', industry: 'FMCG', creditLimit: '₹800 Cr', activeLoans: 210, status: 'Active' },
  { id: 'ANC-004', name: 'Maruti Suzuki', industry: 'Automotive', creditLimit: '₹400 Cr', activeLoans: 145, status: 'Details Pending' },
  { id: 'ANC-005', name: 'Asian Paints', industry: 'Manufacturing', creditLimit: '₹250 Cr', activeLoans: 56, status: 'Active' },
]);
</script>
