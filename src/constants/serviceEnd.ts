import { SITE_NAME } from '@/constants/site';

export const SERVICE_END_DISMISSED_KEY = 'service_end_notice_dismissed';

export const SERVICE_END_NOTICE = {
  title: `${SITE_NAME} 서비스 종료 안내`,
  body: [
    '웰스토리 직원식당이 2026년 12월 31일(목) 중식을 끝으로 운영을 마치고 구내식당 업체가 바뀌어요.',
    `이에 따라 ${SITE_NAME}도 웰스토리 운영 종료와 함께 서비스를 중단하기로 했어요.`,
    `그동안 ${SITE_NAME}를 이용해 주셔서 진심으로 감사드립니다.`,
  ],
} as const;
