import { CourseCategory } from './types';

export function isCourseCategory(value: unknown): value is CourseCategory {
  return value === 'frontend' || value === 'fullstack' || value === 'quality';
}
