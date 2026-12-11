import { notFound } from 'next/navigation';
import { getCourseData } from './data';
import { ErrorToggle } from './ErrorToggle';

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function CoursePage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;

  const shouldFail = error === 'true';

  const course = await getCourseData(id, shouldFail);

  if (!course) {
    notFound();
  }

  return (
    <>
      <div>
        <h1>{course.title}</h1>
        <p>{course.category}</p>
        <p>{course.seats}</p>

        <ErrorToggle />
      </div>
    </>
  );
}
