import { defineCollection, defineContentConfig, z } from '@nuxt/content';

const pageSchema = z.object({
  title: z.string(),
  description: z.string(),
  order: z.number().optional(),
});

const heroLinkSchema = z.object({
  label: z.string(),
  to: z.string(),
  icon: z.string().optional(),
  trailingIcon: z.string().optional(),
  color: z
    .enum(['error', 'neutral', 'primary', 'secondary', 'success', 'info', 'warning'])
    .optional(),
  variant: z.enum(['solid', 'outline', 'soft', 'subtle', 'ghost', 'link']).optional(),
  target: z.string().optional(),
});

export default defineContentConfig({
  collections: {
    docs_es: defineCollection({
      type: 'page',
      source: { include: 'es/docs/**', prefix: '/docs' },
      schema: pageSchema,
    }),
    home_es: defineCollection({
      type: 'data',
      source: 'es/home.yml',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        seo: z
          .object({
            title: z.string().optional(),
            description: z.string().optional(),
          })
          .optional(),
        hero: z.object({
          headline: z.string(),
          signature: z.string(),
          links: z.array(heroLinkSchema),
        }),
        about: z.object({
          title: z.string(),
          description: z.string(),
        }),
        stack: z.object({
          title: z.string(),
          description: z.string(),
          items: z.array(
            z.object({
              title: z.string(),
              description: z.string(),
              icon: z.string(),
              url: z.string(),
            }),
          ),
        }),
      }),
    }),
  },
});
