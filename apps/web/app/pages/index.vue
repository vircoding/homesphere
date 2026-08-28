<script setup lang="ts">
import { Motion } from 'motion-v';

const { data: page } = await useAsyncData('home', () => queryCollection('home_es').first());

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true });
}

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title,
  description: page.value?.seo?.description || page.value?.description,
  ogTitle: page.value?.seo?.title || page.value?.title,
  ogDescription: page.value?.seo?.description || page.value?.description,
});

const heroTitle = computed(() => {
  const [primary = '', ...secondaryParts] = (page.value?.title ?? '').split('\n');
  return {
    primary,
    secondary: secondaryParts.join(' ').trim(),
  };
});

function enterMotion(delay: number = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay },
  };
}

function staggerMotion(index: number = 0) {
  return {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    inViewOptions: { once: true, amount: 1 },
    transition: { duration: 0.6, delay: index * 0.08 },
  };
}
</script>

<template>
  <div v-if="page">
    <UPageHero
      :ui="{
        root: 'pb-24 sm:pb-32',
        container: 'relative z-10 lg:py-32',
        wrapper: 'flex flex-col items-center',
        title: 'sm:text-6xl lg:text-7xl xl:text-[80px] tracking-tighter leading-[1.05]',
        description: 'mt-5 max-w-xl mx-auto text-base sm:text-lg leading-relaxed text-default',
        links: 'gap-3',
      }"
    >
      <template #top>
        <Motion v-bind="enterMotion(0)">
          <HeroShaders class="absolute top-0 inset-x-0 opacity-15 h-full" />
        </Motion>
        <GradientGlow class="top-0 w-2/3 h-1/2" />
      </template>

      <template #headline>
        <Motion v-bind="enterMotion(0.2)">
          <UBadge
            color="neutral"
            variant="soft"
            :label="page.hero.headline"
            class="rounded-full px-3 py-1.5 gap-1.5 dark:bg-white/5 bg-zinc-950/5 backdrop-blur-sm"
          >
            <template #leading>
              <UChip inset standalone :ui="{ base: 'animate-pulse ring-0' }" />
            </template>
          </UBadge>
        </Motion>
      </template>

      <template #title>
        <Motion as="span" v-bind="enterMotion(0.35)" class="inline-block">
          {{ heroTitle.primary }}
          <br v-if="heroTitle.secondary" />
          <span
            v-if="heroTitle.secondary"
            class="animate-shimmer bg-size-[200%_auto] bg-clip-text text-transparent bg-[linear-gradient(135deg,var(--ui-color-primary-600),var(--ui-color-primary-700),var(--ui-color-primary-800),var(--ui-color-primary-900),var(--ui-color-primary-800),var(--ui-color-primary-700),var(--ui-color-primary-600))] dark:bg-[linear-gradient(135deg,var(--ui-color-primary-400),var(--ui-color-primary-300),var(--ui-color-primary-200),var(--ui-color-primary-100),var(--ui-color-primary-200),var(--ui-color-primary-300),var(--ui-color-primary-400))]"
            :style="{
              animationDuration: '10s',
            }"
          >
            {{ heroTitle.secondary }}
          </span>
        </Motion>
      </template>

      <template #description>
        <Motion as="span" v-bind="enterMotion(0.5)" class="inline-block">
          {{ page.description }}
        </Motion>
      </template>

      <template #links>
        <Motion class="flex flex-col items-center gap-4" v-bind="enterMotion(0.65)">
          <div class="flex flex-wrap justify-center gap-3">
            <UButton
              v-for="link in page.hero.links"
              :key="link.label"
              v-bind="link"
              class="min-w-38 inline-flex justify-center"
            />
          </div>
          <p class="text-sm mt-8 text-muted">{{ page.hero.signature }}</p>
        </Motion>
      </template>
    </UPageHero>

    <UPageSection
      :title="page.about.title"
      :description="page.about.description"
      :ui="{
        container: 'py-16 sm:py-20 max-w-3xl mx-auto text-center',
        title: 'text-2xl sm:text-3xl',
        description: 'mt-4 text-base sm:text-lg leading-relaxed text-muted',
      }"
    />

    <UPageSection
      :title="page.stack.title"
      :description="page.stack.description"
      :ui="{ container: 'py-16 sm:py-20' }"
    >
      <div class="rounded-2xl border border-default bg-default overflow-hidden">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px">
          <Motion
            v-for="(item, index) in page.stack.items"
            :key="item.title"
            v-bind="staggerMotion(index)"
          >
            <UPageCard
              :icon="item.icon"
              :title="item.title"
              :description="item.description"
              class="rounded-none duration-300"
              :to="item.url"
              target="_blank"
              :ui="{
                leading: 'mb-3 flex size-9 justify-center rounded-lg bg-primary/10',
                title: 'tracking-tight',
                description: 'leading-relaxed sm:line-clamp-2 lg:line-clamp-3 text-dimmed',
              }"
            />
          </Motion>
        </div>
      </div>
    </UPageSection>
  </div>
</template>
