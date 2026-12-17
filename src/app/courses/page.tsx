import { redirect } from 'next/navigation';

export const instant = false;

interface Props {
  searchParams: Promise<{
    returnTo?: string | string[];
  }>;
}

export function isLocalPath(
  path: string | string[] | null | undefined,
): path is string {
  if (!path || typeof path !== 'string') {
    return false;
  }

  const trimmed = path.trim();

  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('/\\')
  ) {
    return false;
  }

  try {
    const parsed = new URL(trimmed, 'http://localhost');
    return parsed.origin === 'http://localhost';
  } catch {
    return false;
  }
}

export default async function CoursesPage({ searchParams }: Props) {
  const { returnTo } = await searchParams;

  const safePath = isLocalPath(returnTo) ? returnTo : '/catalog';

  return redirect(safePath);
}
