'use client';

import { useCallback, useEffect, useState } from 'react';

import { SERVICE_END_DISMISSED_KEY } from '@/constants/serviceEnd';
import { trackEvent } from '@/utils/analytics';

export const useServiceEndNotice = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(SERVICE_END_DISMISSED_KEY) !== 'true') {
      setIsOpen(true);
    }
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const dismissForever = useCallback(() => {
    trackEvent('service_end_notice_dismiss');
    localStorage.setItem(SERVICE_END_DISMISSED_KEY, 'true');
    setIsOpen(false);
  }, []);

  return { isOpen, close, dismissForever };
};
