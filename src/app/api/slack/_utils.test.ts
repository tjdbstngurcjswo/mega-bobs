import { describe, expect, it, vi } from 'vitest';

vi.mock('@/api/getMenu', () => ({ default: vi.fn() }));
vi.mock('next/cache', () => ({
  unstable_cache: (fn: unknown) => fn,
}));

import { SERVICE_END_NOTICE } from '@/constants/serviceEnd';

import { toSlackFormat } from './_utils';

describe('toSlackFormat', () => {
  it('appends the service end notice after the menu', () => {
    const text = toSlackFormat([], '오늘', '2026-12-08');

    expect(text).toContain(`*${SERVICE_END_NOTICE.title}*`);
    SERVICE_END_NOTICE.body.forEach((line) => expect(text).toContain(line));
    expect(text.indexOf('메뉴 없음')).toBeLessThan(
      text.indexOf(SERVICE_END_NOTICE.title)
    );
  });
});
