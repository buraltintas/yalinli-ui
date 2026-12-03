'use client';

import { useEffect, useRef } from 'react';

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
      <h2 id='closure-title' tabIndex={-1} autoFocus className='text-lg font-semibold outline-none'>
        Yalınlı durduruldu
      </h2>
      <p className='mt-3 text-sm leading-6'>
        Bu proje, mahalle sakinleri tarafından yeterli ilgiyi görmediği ve
        işlerimden dolayı zaman ayıramadığım için durdurulmuştur. Destek olmak
        veya devam etmek isteyen olursa bana yazabilir.
      </p>
      <div className='mt-4 flex flex-col gap-1 text-sm'>
        <a
          href='mailto:burak.altintas@yahoo.com.tr'
          className='font-medium underline underline-offset-4'
        >
          burak.altintas@yahoo.com.tr
        </a>
        <a
          href='https://burak-altintas.com'
          target='_blank'
          rel='noopener'
          className='font-medium underline underline-offset-4'
        >
          burak-altintas.com
        </a>
      </div>
      <form method='dialog' className='mt-6 flex justify-end'>
        <button
          className='rounded-md bg-foreground px-5 py-2 text-sm font-medium text-background hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
        >
          Tamam
        </button>
      </form>
    </dialog>
  );
}
