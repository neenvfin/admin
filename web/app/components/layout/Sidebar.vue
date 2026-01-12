<template>
  <aside
    class="fixed top-0 left-0 z-20 h-screen transition-[width,transform] duration-500 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800"
    :class="{
      'translate-x-0 w-64': isSidebarOpen,
      '-translate-x-full w-0': !isSidebarOpen,
    }"
  >
    <!-- Logo -->
    <div class="flex items-center gap-3 h-16 px-6 border-b border-gray-100 dark:border-gray-800">
      <div class="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
        <LayoutDashboard class="w-5 h-5 text-white" />
      </div>
      <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
        Lending
      </span>
      <button 
        class="ml-auto lg:hidden text-gray-400 hover:text-gray-600"
        @click="$emit('update:isSidebarOpen', false)"
      >
        <X class="w-5 h-5" />
      </button>
    </div>

    <!-- Navigation -->
    <div class="flex flex-col h-[calc(100vh-4rem)] overflow-y-auto py-6 px-4 space-y-6">
      
      <!-- Dashboard -->
      <div>
        <NuxtLink to="/home" 
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="$route.path === '/home' ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'"
        >
          <LayoutDashboard class="w-5 h-5" />
          Dashboard
        </NuxtLink>
      </div>

      <!-- Party Management -->
      <div class="space-y-1">
        <h3 class="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Party Management
        </h3>
        <NuxtLink to="/anchors"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="$route.path.startsWith('/anchors') ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'"
        >
          <Building2 class="w-5 h-5" />
          Anchors
        </NuxtLink>
        <NuxtLink to="/sellers"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="$route.path.startsWith('/sellers') ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'"
        >
          <Store class="w-5 h-5" />
          Sellers
        </NuxtLink>
        <NuxtLink to="/buyers"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="$route.path.startsWith('/buyers') ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'"
        >
          <Users class="w-5 h-5" />
          Buyers
        </NuxtLink>
      </div>

      <!-- Lending -->
      <div class="space-y-1">
        <h3 class="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Lending
        </h3>
        <NuxtLink to="/loans"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="$route.path.startsWith('/loans') ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'"
        >
          <Banknote class="w-5 h-5" />
          Loans
        </NuxtLink>
        <NuxtLink to="/disbursements"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="$route.path.startsWith('/disbursements') ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'"
        >
          <ArrowRightLeft class="w-5 h-5" />
          Disbursements
        </NuxtLink>
      </div>

      <!-- Reports -->
      <div class="space-y-1">
        <h3 class="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Reports
        </h3>
        <NuxtLink to="/reports/portfolio"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="$route.path.includes('/reports') ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'"
        >
          <PieChart class="w-5 h-5" />
          Analytics
        </NuxtLink>
      </div>

      <div class="flex-1"></div>

      <!-- Bottom Actions -->
      <div class="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-4">
        <div class="flex items-center gap-3 px-3">
          <ThemeToggle :is-dark="isDark" @toggle="$emit('update:isDark', $event)" />
        </div>
        
        <ProfileMenu />
      </div>

    </div>
  </aside>
</template>

<script setup lang="ts">
import { 
  LayoutDashboard, 
  Building2, 
  Store, 
  Users, 
  Banknote, 
  ArrowRightLeft, 
  PieChart,
  X 
} from 'lucide-vue-next';
import ThemeToggle from './ThemeToggle.vue';
import ProfileMenu from './ProfileMenu.vue';

defineProps<{
  isSidebarOpen: boolean;
  isDark: boolean;
}>();

defineEmits<{
  (e: 'update:isSidebarOpen', value: boolean): void;
  (e: 'update:isDark', value: boolean): void;
}>();
</script>

<style scoped>
/* Add any specific styles here if needed */
</style>