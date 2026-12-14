import { DEFAULT_WORKBOOK_STATE } from '../data/workbookData';
import type { UserProgress } from '../types/products';

const STORAGE_KEY = 'monograph_press_multimedia_v3';

export const DEFAULT_USER_PROGRESS: UserProgress = {
  ebookCompletedChapters: [],
  ebookBookmarks: [],
  workbook: DEFAULT_WORKBOOK_STATE,
  courseCompletedLessons: [],
  courseQuizAnswers: {},
  courseAssignmentNotes: {},
};

export function loadUserProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return DEFAULT_USER_PROGRESS;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_USER_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ebookCompletedChapters: Array.isArray(parsed.ebookCompletedChapters)
        ? parsed.ebookCompletedChapters
        : [],
      ebookBookmarks: Array.isArray(parsed.ebookBookmarks) ? parsed.ebookBookmarks : [],
      workbook: parsed.workbook
        ? {
            responses: parsed.workbook.responses ?? {},
            deliverables: Array.isArray(parsed.workbook.deliverables)
              ? parsed.workbook.deliverables
              : DEFAULT_WORKBOOK_STATE.deliverables,
            techSpecs: parsed.workbook.techSpecs ?? DEFAULT_WORKBOOK_STATE.techSpecs,
            qaChecked: Array.isArray(parsed.workbook.qaChecked) ? parsed.workbook.qaChecked : [],
            milestonesCompleted: Array.isArray(parsed.workbook.milestonesCompleted)
              ? parsed.workbook.milestonesCompleted
              : [],
          }
        : DEFAULT_WORKBOOK_STATE,
      courseCompletedLessons: Array.isArray(parsed.courseCompletedLessons)
        ? parsed.courseCompletedLessons
        : [],
      courseQuizAnswers: parsed.courseQuizAnswers ?? {},
      courseAssignmentNotes: parsed.courseAssignmentNotes ?? {},
    };
  } catch {
    return DEFAULT_USER_PROGRESS;
  }
}

export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
