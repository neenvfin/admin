<template>
  <NuxtLoadingIndicator/>
  <NuxtLayout>
    <NuxtPage/>
  </NuxtLayout>
</template>

<script setup lang="ts">
import {useUserStore} from "./stores/user";
import {useAuthClient} from "./composables/useAuthClient";

const isLoading = ref<boolean>(true)

const forceLogOut = async (signOutFromAuth: boolean) => {
  if (signOutFromAuth) {
    const {signOut} = useAuthClient()
    await signOut()
  }

  const userStore = useUserStore()
  userStore.clearProfile()
}

const updateSession = async () => {
  try {
    const {getSession, setJwtToken} = useAuthClient()

    await setJwtToken()

    // Get session data
    const session = await getSession({fetchOptions: {credentials: 'include'}})

    if (session.data) {
      const userStore = useUserStore()
      userStore.setProfile({
        ...session.data.user,
      })
    }
  } catch (e: any) {
    await forceLogOut(e.status !== 401)
  }
}

onMounted(async () => {
  await updateSession()
  isLoading.value = false
});

const config = useRuntimeConfig()

useHead({
  title: 'Lending',
  link: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: config.public.favicon as string
    }
  ],
  meta: [
    {
      name: 'description',
      content: 'Lending'
    }
  ]
})

useSeoMeta({
  title: 'Lending',
  description: 'Lending',
  ogTitle: 'Lending',
  ogDescription: 'Lending',
  ogImage: 'https://rhobots.ai/images/og-image.png',
  ogUrl: 'https://rhobots.ai',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Lending',
  twitterDescription: 'Lending',
  twitterImage: 'https://rhobots.ai/images/og-image.png',
  robots: 'index, follow',
});
</script>