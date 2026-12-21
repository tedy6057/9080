import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 작업 하나 = src/content/work/ 안의 마크다운 파일 하나.
// 필드 설명은 README.md의 "작업 추가하기"를 보세요.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleEn: z.string().optional(),
      summary: z.string(),
      fields: z.array(z.string()).default([]),
      year: z.number().int().optional(),
      role: z.string().optional(),
      order: z.number().default(0),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { work };
