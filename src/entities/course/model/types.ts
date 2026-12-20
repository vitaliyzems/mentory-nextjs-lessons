export type CourseCategory = 'frontend' | 'fullstack' | 'quality';

export interface ICourse {
  id: string;
  title: string;
  category: CourseCategory;
  seats: number;
  version: number;
}

export interface ValidationError {
  path: string;
  message: string;
}

export type ValidationResult =
  | { success: true; data: ICourse[] }
  | { success: false; error: ValidationError };
