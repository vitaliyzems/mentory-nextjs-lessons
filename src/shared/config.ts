import 'server-only';

const courseApiUrl = process.env.COURSE_API_URL;

if (!courseApiUrl) {
  throw new Error('COURSE_API_URL is not defined');
}

export { courseApiUrl };
