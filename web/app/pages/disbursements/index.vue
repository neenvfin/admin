<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Disbursements</h1>
        <p class="text-gray-500 dark:text-gray-400">View and track payout transactions</p>
      </div>
      <div class="flex gap-3">
        <button class="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <Download class="w-4 h-4" />
          Export Log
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
            placeholder="Search by Transaction ID or Loan Ref..." 
            class="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div class="flex gap-3">
          <input type="date" class="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300" />
          <select class="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            <option>All Statuses</option>
            <option>Successful</option>
            <option>Processing</option>
            <option>Failed</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm text-gray-600 dark:text-gray-400">
          <thead class="bg-gray-50 dark:bg-gray-900/50 text-xs uppercase font-medium">
            <tr>
              <th class="px-6 py-4">Transaction ID</th>
              <th class="px-6 py-4">Loan Ref</th>
              <th class="px-6 py-4">Beneficiary</th>
              <th class="px-6 py-4 text-right">Amount</th>
              <th class="px-6 py-4">Date & Time</th>
              <th class="px-6 py-4">Status</th>
              <th class="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
            <tr v-for="txn in transactions" :key="txn.id" class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <td class="px-6 py-4 font-mono text-gray-500 text-xs">
                {{ txn.id }}
              </td>
              <td class="px-6 py-4 font-medium text-primary-600 dark:text-primary-400">
                {{ txn.loanRef }}
              </td>
              <td class="px-6 py-4 text-gray-900 dark:text-white font-medium">
                {{ txn.beneficiary }}
              </td>
              <td class="px-6 py-4 text-right font-medium text-gray-900 dark:text-white">
                {{ txn.amount }}
              </td>
              <td class="px-6 py-4 text-gray-500 text-xs">
                {{ txn.date }}
              </td>
              <td class="px-6 py-4">
                <span :class="[
                  'px-2 py-1 text-xs font-medium rounded-full',
                  txn.status === 'Successful' ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 
                  (txn.status === 'Failed' ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' : 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400')
                ]">
                  {{ txn.status }}
                </span>
              </td>
              <td class="px-6 py-4 text-right">
                <button class="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <ExternalLink class="w-4 h-4" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- Pagination -->
      <div class="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <span class="text-sm text-gray-500">Showing 1-10 of 1,890 transactions</span>
        <div class="flex gap-2">
          <button class="px-3 py-1 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-sm">Previous</button>
          <button class="px-3 py-1 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-sm">Next</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Download, Search, ExternalLink } from 'lucide-vue-next';

definePageMeta({
  layout: 'default'
});

const transactions = ref([
  { id: 'TXN_9938201', loanRef: 'LN-2024-8821', beneficiary: 'Alpha Components', amount: '₹12.50 L', date: 'Oct 24, 2024 10:30 AM', status: 'Successful' },
  { id: 'TXN_9938202', loanRef: 'LN-2024-8822', beneficiary: 'Beta Logistics', amount: '₹50.00 L', date: 'Sep 10, 2024 02:15 PM', status: 'Successful' },
  { id: 'TXN_9938203', loanRef: 'LN-2024-8824', beneficiary: 'Krishna Stores', amount: '₹1.50 L', date: 'Oct 01, 2024 11:45 AM', status: 'Successful' },
  { id: 'TXN_9938204', loanRef: 'LN-2024-8829', beneficiary: 'Gamma Packaging', amount: '₹5.00 L', date: 'Today, 09:10 AM', status: 'Processing' },
  { id: 'TXN_9938205', loanRef: 'LN-2024-8818', beneficiary: 'Delta Auto', amount: '₹8.20 L', date: 'Yesterday, 04:20 PM', status: 'Failed' },
]);
</script>
