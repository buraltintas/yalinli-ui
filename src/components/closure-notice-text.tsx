import { CLOSURE_NOTICE } from '@/lib/archive';

const EMAIL = 'burak.altintas＠yahoo.com.tr';

export function ClosureNoticeText() {
  const [before, after] = CLOSURE_NOTICE.split(EMAIL);
  return (
    <>
      {before}
      <span className='whitespace-nowrap'>{EMAIL}</span>
      {after}
    </>
  );
}
