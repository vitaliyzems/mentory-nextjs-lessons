'use client';

import { useTransition } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleRecover = () => {
    startTransition(() => {
      router.replace(pathname);
      reset();
    });
  };

  return (
    <div
      style={{ padding: '24px', border: '1px solid red', borderRadius: '8px' }}
    >
      <h2>Произошла ошибка!</h2>
      <p style={{ color: 'red' }}>{error.message}</p>

      <button
        onClick={handleRecover}
        disabled={isPending}
        style={{ marginTop: '12px', padding: '8px 16px', cursor: 'pointer' }}
      >
        {isPending
          ? 'Восстановление...'
          : 'Отключить ошибку и повторить (Retry)'}
      </button>
    </div>
  );
}
