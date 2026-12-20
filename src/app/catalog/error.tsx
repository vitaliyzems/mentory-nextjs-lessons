'use client';

import { useTransition } from 'react';

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [isPending, startTransition] = useTransition();

  const handleRecover = () => {
    startTransition(() => {
      reset();
    });
  };

  return (
    <div
      style={{ padding: '24px', border: '1px solid red', borderRadius: '8px' }}
    >
      <h2>Произошла ошибка!</h2>
      <p style={{ color: 'red' }}>Не удалось загрузить данные</p>

      <button
        onClick={handleRecover}
        disabled={isPending}
        style={{ marginTop: '12px', padding: '8px 16px', cursor: 'pointer' }}
      >
        {isPending ? 'Восстановление...' : 'Повторить (Retry)'}
      </button>
    </div>
  );
}
