import Link from 'next/link';

export default function CourseNotFound() {
  return (
    <div>
      <h1>Курс не найден</h1>
      <p>Извините, но запрашиваемый курс не существует.</p>
      <Link href="/catalog">Вернуться к списку курсов</Link>
    </div>
  );
}
