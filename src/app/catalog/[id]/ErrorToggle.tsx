'use client';

import { useRouter, usePathname } from 'next/navigation';

export function ErrorToggle() {
  const router = useRouter();
  const pathname = usePathname();

  const triggerError = () => {
    router.push(`${pathname}?error=true`);
  };

  return (
    <div
      style={{ marginTop: '20px', padding: '12px', border: '1px dashed #ccc' }}
    >
      <p>Тестирование Error Boundary:</p>
      <button
        onClick={triggerError}
        style={{ cursor: 'pointer', padding: '6px 12px' }}
      >
        Включить искусственную ошибку
      </button>
    </div>
  );
}
