<script setup lang="ts">
import { computed, provide } from "vue";
import { dataSymbol, useData } from "vitepress";
import DefaultTheme from "vitepress/theme";

const data = useData();

// The language switcher keeps the page, except where the other language does not have it.
const theme = computed(() => ({
  ...data.theme.value,
  i18nRouting: !data.theme.value.singleLanguagePages.includes(data.page.value.relativePath),
}));

provide(dataSymbol, { ...data, theme });
</script>

<template>
  <DefaultTheme.Layout />
</template>
