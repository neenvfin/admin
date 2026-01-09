<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Loans</h1>
        <p class="text-gray-500 dark:text-gray-400">Track and manage loan portfolio</p>
      </div>
      <div class="flex gap-3">
        <button class="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary-500/20">
          <Plus class="w-4 h-4" />
          Create Loan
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
            placeholder="Search by Loan ID, Borrower Name..." 
            class="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div class="flex gap-3">
          <select class="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            <option>All Products</option>
            <option>Invoice Financing</option>
            <option>Term Loan</option>
          </select>
          <select class="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            <option>All Statuses</option>
            <option>Active</option>
            <option>Closed</option>
            <option>Overdue</option>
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
              <th class="px-6 py-4">Loan ID</th>
              <th class="px-6 py-4">Borrower</th>
              <th class="px-6 py-4">Product</th>
              <th class="px-6 py-4 text-right">Amount</th>
              <th class="px-6 py-4">Disbursed On</th>
              <th class="px-6 py-4">Next Payment</th>
              <th class="px-6 py-4">Status</th>
              <th class="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
            <tr v-for="loan in loans" :key="loan.id" class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <td class="px-6 py-4 font-medium text-primary-600 dark:text-primary-400 font-mono">
                {{ loan.id }}
              </td>
              <td class="px-6 py-4 text-gray-900 dark:text-white font-medium">
                {{ loan.borrower }}
              </td>
              <td class="px-6 py-4">
                {{ loan.product }}
              </td>
              <td class="px-6 py-4 text-right font-medium text-gray-900 dark:text-white">
                {{ loan.amount }}
              </td>
              <td class="px-6 py-4 text-gray-500">
                {{ loan.disbursedDate }}
              </td>
               <td class="px-6 py-4 text-gray-500">
                {{ loan.nextDue }}
              </td>
              <td class="px-6 py-4">
                <span :class="[
                  'px-2 py-1 text-xs font-medium rounded-full',
                  loan.status === 'Active' ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 
                  (loan.status === 'Overdue' ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400')
                ]">
                  {{ loan.status }}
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
        <span class="text-sm text-gray-500">Showing 1-10 of 480 loans</span>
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

const loans = ref([
  { id: 'LN-2024-8821', borrower: 'Alpha Components Pvt Ltd', product: 'Invoice Financing', amount: '₹12.50 L', disbursedDate: 'Oct 24, 2024', nextDue: 'Nov 24, 2024', status: 'Active' },
  { id: 'LN-2024-8822', borrower: 'Beta Logistics', product: 'Term Loan', amount: '₹50.00 L', disbursedDate: 'Sep 10, 2024', nextDue: 'Nov 10, 2024', status: 'Active' },
  { id: 'LN-2024-8823', borrower: 'Shiva Distributors', product: 'Invoice Financing', amount: '₹4.20 L', disbursedDate: 'Aug 15, 2024', nextDue: 'Oct 15, 2024', status: 'Overdue' },
  { id: 'LN-2024-8824', borrower: 'Krishna Stores', product: 'Invoice Financing', amount: '₹1.50 L', disbursedDate: 'Oct 01, 2024', nextDue: 'Nov 01, 2024', status: 'Active' },
  { id: 'LN-2024-8825', borrower: 'Delta Auto Parts', product: 'Term Loan', amount: '₹25.00 L', disbursedDate: 'Jan 12, 2024', nextDue: '-', status: 'Closed' },
]);
</script>
