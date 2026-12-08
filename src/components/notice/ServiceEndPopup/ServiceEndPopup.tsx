'use client';

import { useEffect, useRef } from 'react';

import { SERVICE_END_NOTICE } from '@/constants/serviceEnd';
import { useServiceEndNotice } from '@/hooks/useServiceEndNotice';

import {
  bodyClass,
  closeButtonClass,
  dialogClass,
  dismissButtonClass,
  eyebrowClass,
  titleClass,
} from './ServiceEndPopup.styles';

const ServiceEndPopup = () => {
  const { isOpen, close, dismissForever } = useServiceEndNotice();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      dialog.focus();
    }
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      className={dialogClass}
      aria-labelledby="service-end-title"
      onClose={close}
    >
      <div className="flex flex-col gap-3 px-6 pt-6 pb-5">
        <span className={eyebrowClass}>공지</span>
        <h2 id="service-end-title" className={titleClass}>
          {SERVICE_END_NOTICE.title}
        </h2>
        <div className="flex flex-col gap-2">
          {SERVICE_END_NOTICE.body.map((line) => (
            <p key={line} className={bodyClass}>
              {line}
            </p>
          ))}
        </div>
      </div>
      <div className="flex">
        <button
          type="button"
          className={dismissButtonClass}
          onClick={dismissForever}
        >
          다시 보지 않기
        </button>
        <button
          type="button"
          className={closeButtonClass}
          onClick={close}
        >
          닫기
        </button>
      </div>
    </dialog>
  );
};

export default ServiceEndPopup;
