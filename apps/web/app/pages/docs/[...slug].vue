<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content';

definePageMeta({ layout: 'docs' });

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation');
const route = useRoute();
const { locale } = useI18n();

const { data: page } = await useAsyncData(route.path, () =>
  queryCollection(`docs_${locale.value}` as 'docs_es' | 'docs_en')
    .path(route.path)
    .first(),
);

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true });
}

const { data: surround } = await useAsyncData(`${route.path}-surround`, () =>
  queryCollectionItemSurroundings(`docs_${locale.value}` as 'docs_es' | 'docs_en', route.path, {
    fields: ['description'],
  }),
);

useSeoMeta({
  title: page.value.title,
  description: page.value.description,
});
</script>

<template>
  <UPage v-if="page">
    <template #left>
      <UPageAside>
        <UContentNavigation :navigation="navigation" highlight />
      </UPageAside>
    </template>

    <UPageHeader :title="page.title" :description="page.description" />

    <UPageBody>
      <ContentRenderer v-if="page" :value="page" />

      <USeparator v-if="surround?.length" />

      <UContentSurround :surround="surround" />
    </UPageBody>

    <template v-if="page?.body?.toc?.links?.length" #right>
      <UContentToc :links="page.body.toc.links" title="En esta página" />
    </template>
  </UPage>
</template>
