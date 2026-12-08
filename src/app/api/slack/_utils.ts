import { unstable_cache } from 'next/cache';

import getMenu from '@/api/getMenu';
import { MENU_CATEGORIES, MenuCategoryLabel } from '@/constants/menu';
import { SERVICE_END_NOTICE } from '@/constants/serviceEnd';
import { SITE_NAME } from '@/constants/site';
import {
  CommandKeyword,
  DAY_OFFSET_MAP,
  DEFAULT_KEYWORD,
} from '@/constants/slack';
import dayjs, { SEOUL_TIMEZONE } from '@/lib/dayjs';
import { MenuCategory, MenuType } from '@/models/menu';

export type SlackMenuCache = {
  menus: MenuType[];
  cachedAt: number;
};

export const getCachedMenu = unstable_cache(
  async (date: string): Promise<SlackMenuCache> => {
    const menus = await getMenu({ start: date, end: date });
    return { menus, cachedAt: Date.now() };
  },
  ['slack-menu'],
  { tags: ['menu'], revalidate: 86400 }
);

export const toDateInfo = (text: string | null) => {
  const keyword = (text || '').trim() as CommandKeyword;
  const base = dayjs().tz(SEOUL_TIMEZONE);

  if (!keyword) {
    const date = base.format('YYYY-MM-DD');
    return { keyword: DEFAULT_KEYWORD, date };
  }

  const offset = DAY_OFFSET_MAP[keyword];
  if (offset === undefined) return null;

  const date = base.add(offset, 'day').format('YYYY-MM-DD');
  return { keyword, date };
};

const toCategoryLabel = (category: MenuCategory) => {
  if (!category) return '';
  return MenuCategoryLabel[category].ko;
};

export const toSlackFormat = (
  records: MenuType[],
  keyword: string,
  date: string
) => {
  const header = `🍚 ${SITE_NAME} *${keyword} 메뉴 (${date})* 🍚`;

  const sections = MENU_CATEGORIES.map((category) => {
    const label = toCategoryLabel(category);
    const record = records.find((r) => r.category === category);
    const items = record?.items ?? [];

    if (!items.length) return `_${label}: 메뉴 없음_`;

    const lines = items.map((item) =>
      item.kcal ? `• ${item.name} (${item.kcal} kcal)` : `• ${item.name}`
    );
    return [`*${label}*`, ...lines].join('\n');
  }).join('\n\n');

  const notice = [
    `📢 *${SERVICE_END_NOTICE.title}*`,
    ...SERVICE_END_NOTICE.body,
  ].join('\n');

  return [header, sections, notice].filter(Boolean).join('\n\n');
};
