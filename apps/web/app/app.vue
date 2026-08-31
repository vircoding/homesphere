<script setup lang="ts">
import * as locales from '@nuxt/ui/locale';
import type { ContentNavigationItem } from '@nuxt/content';
import { UDropdownMenu } from '#components';
import VirLogo from './components/VirLogo.vue';

const { locale, locales: availableLocales } = useI18n();
const { localePath } = useGetLocalePath();
const route = useRoute();

const localeFlags: Record<string, string> = {
  es: 'i-emojione-flag-for-spain',
  en: 'i-emojione-flag-for-united-states',
};

const localeItems = computed(() =>
  (availableLocales.value as { code: 'es' | 'en'; name: string }[]).map((l) => ({
    label: l.name,
    to: localePath(l.code, route.path),
    external: true,
    icon: localeFlags[l.code],
    checked: l.code === locale.value,
  })),
);

const navigationPrefixDepth: Record<string, number> = {
  es: 1, // prefix: /docs
  en: 2, // prefix: /en/docs
};

function unwrapNavigation(items: ContentNavigationItem[], depth: number): ContentNavigationItem[] {
  let current = items;
  for (let i = 0; i < depth; i++) {
    current = current[0]?.children ?? [];
  }
  return current;
}

const { data: rawNavigation } = await useAsyncData(`navigation-${locale.value}`, () =>
  queryCollectionNavigation(`docs_${locale.value}` as 'docs_es' | 'docs_en'),
);

const navigation = computed(() =>
  numberNavigation(
    unwrapNavigation(rawNavigation.value ?? [], navigationPrefixDepth[locale.value] ?? 1),
  ),
);

provide('navigation', navigation);

const { data: files } = useLazyAsyncData(
  `search-${locale.value}`,
  () => queryCollectionSearchSections(`docs_${locale.value}` as 'docs_es' | 'docs_en'),
  { server: false },
);

function numberNavigation(items: ContentNavigationItem[], prefix = ''): ContentNavigationItem[] {
  return items.map((item, index) => {
    const number = prefix ? `${prefix}.${index + 1}` : `${index + 1}`;

    return {
      ...item,
      title: `${number}. ${item.title}`,
      children: item.children ? numberNavigation(item.children, number) : undefined,
    };
  });
}

useHead({
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
  link: [{ rel: 'icon', href: '/favicon.ico' }],
  htmlAttrs: {
    lang: 'en',
  },
});

const title = 'Nuxt Starter Template';
const description =
  'A production-ready starter template powered by Nuxt UI. Build beautiful, accessible, and performant applications in minutes, not hours.';

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterCard: 'summary_large_image',
});

const { data: home } = await useAsyncData(`home-footer-${locale.value}`, () =>
  queryCollection(`home_${locale.value}` as 'home_es' | 'home_en')
    .select('hero')
    .first(),
);
const signatureParts = computed(() => (home.value?.hero?.signature ?? '').split('♥'));
</script>

<template>
  <UApp :locale="locales[locale]">
    <ClientOnly>
      <LazyUContentSearch
        :navigation="navigation"
        :files="files"
        :color-mode="false"
        :fuse="{ resultLimit: 20 }"
      />
    </ClientOnly>

    <UHeader>
      <template #left>
        <NuxtLink
          :to="localePath(locale, '/')"
          :external="true"
          class="focus-visible:outline-3 outline-primary/25 items-center flex rounded-md p-1 -ms-1"
        >
          <!-- <AppLogo class="w-auto h-6 shrink-0" /> -->
          <div class="inline-flex items-center gap-3">
            <VirLogo class="text-highlighted size-11" />
            <span class="text-2xl">·</span>
            <span class="text-2xl font-black">HomeSphere</span>
          </div>
        </NuxtLink>
      </template>

      <template #body>
        <UContentNavigation :navigation="navigation" highlight />
      </template>

      <template #right>
        <UContentSearchButton />

        <UDropdownMenu :items="localeItems">
          <UButton color="neutral" variant="ghost" icon="i-lucide-languages" />

          <template #item-trailing="{ item }">
            <UIcon v-if="item.checked" name="i-lucide-check" class="size-4 text-primary" />
          </template>
        </UDropdownMenu>

        <UColorModeButton />
      </template>
    </UHeader>

    <UMain>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>

    <USeparator />

    <UFooter>
      <template #left>
        <p class="text-muted">La Habana, Cuba, {{ new Date().getFullYear() }}</p>
      </template>

      <template #right>
        <p class="text-muted">
          {{ signatureParts[0] }}<span class="text-primary">♥</span>{{ signatureParts[1] }}
        </p>

        <UButton
          to="https://github.com/vircoding/homesphere"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
          color="neutral"
          variant="ghost"
        />
      </template>
    </UFooter>
  </UApp>
</template>
