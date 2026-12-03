'use client';

import { useEffect, useRef } from 'react';
import { CLOSURE_NOTICE } from '@/lib/archive';

export function ClosureModal() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby='closure-title'
      className='m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-border bg-background p-6 text-foreground shadow-xl backdrop:bg-black/50'
    >
      <h2 id='closure-title' className='text-lg font-semibold'>
        Yalınlı durduruldu
      </h2>
      <p className='mt-3 text-sm leading-6'>{CLOSURE_NOTICE}</p>
      <form method='dialog' className='mt-6 flex justify-end'>
        <button
          autoFocus
          className='rounded-md bg-foreground px-5 py-2 text-sm font-medium text-background hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
        >
          Tamam
        </button>
      </form>
    </dialog>
  );
}
