import { getCollection } from 'astro:content';

// 목록 순서: order가 큰 것이 위, 같으면 연도가 최신인 것이 위.
export async function getWorks() {
  const works = await getCollection('work', ({ data }) => !data.draft);
  return works.sort(
    (a, b) =>
      b.data.order - a.data.order || (b.data.year ?? 0) - (a.data.year ?? 0),
  );
}

export const pad = (n: number) => String(n).padStart(2, '0');
