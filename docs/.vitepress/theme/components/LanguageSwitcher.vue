<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()

const currentPath = computed(() => {
  const path = route.path.replace(/^\/(th|en)(?=\/|$)/, '')
  return path === '' ? '/' : path
})

function hrefFor(lang: 'th' | 'en') {
  return currentPath.value === '/' ? `/${lang}/` : `/${lang}${currentPath.value}`
}

function isActive(lang: 'th' | 'en') {
  return route.path.startsWith(`/${lang}`)
}
</script>

<template>
  <nav class="language-switcher" aria-label="Language switcher">
    <a class="language-switcher__link" :class="{ 'is-active': isActive('th') }" :href="hrefFor('th')">TH</a>
    <a class="language-switcher__link" :class="{ 'is-active': isActive('en') }" :href="hrefFor('en')">EN</a>
  </nav>
</template>
