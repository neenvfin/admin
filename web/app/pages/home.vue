<template>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p class="text-gray-500 dark:text-gray-400">Overview of your Supply Chain Financing portfolio</p>
      </div>
      <div class="flex gap-3">
        <button class="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <Download class="w-4 h-4" />
          Export Report
        </button>
        <button class="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary-500/20">
          <Plus class="w-4 h-4" />
          New Application
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- Total Outstanding -->
      <div class="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm relative overflow-hidden group">
        <div class="relative z-10">
          <div class="flex items-center justify-between mb-4">
            <span class="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
              <Banknote class="w-6 h-6" />
            </span>
            <span class="flex items-center text-sm font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
              <ArrowUpRight class="w-3 h-3 mr-1" />
              12.5%
            </span>
          </div>
          <h3 class="text-3xl font-bold text-gray-900 dark:text-white">₹24.5 Cr</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Total Outstanding</p>
        </div>
        <div class="absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-xl group-hover:scale-110 transition-transform duration-500"></div>
      </div>

      <!-- Active Anchors -->
      <div class="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm relative overflow-hidden group">
        <div class="relative z-10">
          <div class="flex items-center justify-between mb-4">
            <span class="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600 dark:text-purple-400">
              <Building2 class="w-6 h-6" />
            </span>
            <span class="flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-full">
              4 Pending
            </span>
          </div>
          <h3 class="text-3xl font-bold text-gray-900 dark:text-white">18</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Active Anchors</p>
        </div>
      </div>

      <!-- Active Sellers -->
      <div class="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm relative overflow-hidden group">
        <div class="relative z-10">
          <div class="flex items-center justify-between mb-4">
            <span class="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-emerald-600 dark:text-emerald-400">
              <Store class="w-6 h-6" />
            </span>
            <span class="flex items-center text-sm font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
              <ArrowUpRight class="w-3 h-3 mr-1" />
              8.2%
            </span>
          </div>
          <h3 class="text-3xl font-bold text-gray-900 dark:text-white">1,245</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Active Sellers</p>
        </div>
      </div>

      <!-- Collections (Overdue) -->
      <div class="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm relative overflow-hidden group">
        <div class="relative z-10">
          <div class="flex items-center justify-between mb-4">
            <span class="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg text-amber-600 dark:text-amber-400">
              <AlertCircle class="w-6 h-6" />
            </span>
            <span class="flex items-center text-sm font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-full">
              Action Req
            </span>
          </div>
          <h3 class="text-3xl font-bold text-gray-900 dark:text-white">₹1.2 Cr</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Overdue Collections</p>
        </div>
      </div>
    </div>

    <!-- Recent Activity Section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Recent Loans Table -->
      <div class="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <div class="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Disbursements</h2>
          <button class="text-sm text-primary-600 hover:text-primary-700 font-medium">View All</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm text-gray-600 dark:text-gray-400">
            <thead class="bg-gray-50 dark:bg-gray-900/50 text-xs uppercase font-medium">
              <tr>
                <th class="px-6 py-3">Loan ID</th>
                <th class="px-6 py-3">Anchor/Seller</th>
                <th class="px-6 py-3">Amount</th>
                <th class="px-6 py-3">Status</th>
                <th class="px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
              <tr v-for="i in 5" :key="i" class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">LN-2024-00{{i}}</td>
                <td class="px-6 py-4">
                  <div class="flex flex-col">
                    <span class="text-gray-900 dark:text-white font-medium">Reliance Retail</span>
                    <span class="text-xs text-gray-500">Supplier A{{i}} Pvt Ltd</span>
                  </div>
                </td>
                <td class="px-6 py-4 font-medium">₹{{(Math.random() * 50 + 10).toFixed(2)}} L</td>
                <td class="px-6 py-4">
                  <span class="px-2 py-1 text-xs font-medium rounded-full bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                    Disbursed
                  </span>
                </td>
                <td class="px-6 py-4 text-xs">Today, 10:30 AM</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Quick Actions / Notifications -->
      <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <div class="p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Pending Assignments</h2>
        </div>
        <div class="p-4 space-y-4">
          <div class="flex gap-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-100 dark:border-gray-700">
            <div class="mt-1">
              <FileCheck class="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h4 class="text-sm font-medium text-gray-900 dark:text-white">Underwriting Approval</h4>
              <p class="text-xs text-gray-500 mt-1">Loan application #LN-8839 requires credit approval.</p>
              <button class="mt-2 text-xs font-medium text-primary-600 hover:text-primary-700">Review Application &rarr;</button>
            </div>
          </div>
          
          <div class="flex gap-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-100 dark:border-gray-700">
            <div class="mt-1">
              <UserPlus class="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <h4 class="text-sm font-medium text-gray-900 dark:text-white">New Anchor Onboarding</h4>
              <p class="text-xs text-gray-500 mt-1">Tata Consumer Products pending KYC verification.</p>
            </div>
          </div>

          <div class="flex gap-4 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-100 dark:border-yellow-900/20">
            <div class="mt-1">
              <AlertCircle class="w-5 h-5 text-yellow-600 dark:text-yellow-500" />
            </div>
            <div>
              <h4 class="text-sm font-medium text-gray-900 dark:text-white">Overdue Alert</h4>
              <p class="text-xs text-gray-500 mt-1">3 Accounts have crossed 60 DPD threshold.</p>
              <button class="mt-2 text-xs font-medium text-yellow-700 dark:text-yellow-500 hover:underline">View Collections &rarr;</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { 
  Banknote, 
  Users, 
  Building2, 
  Store, 
  ArrowUpRight, 
  ArrowDownRight,
  Download,
  Plus,
  AlertCircle,
  FileCheck,
  UserPlus
} from 'lucide-vue-next';
import { storeToRefs } from "pinia";

definePageMeta({
  layout: 'default',
  // middleware: 'auth' 
});

const userStore = useUserStore();
const { isLoggedIn } = storeToRefs(userStore);

onMounted(() => {
  if (!isLoggedIn.value) {
    // navigateTo('/login') // Temporarily disabled for dev flow if needed
  }
});
</script>
