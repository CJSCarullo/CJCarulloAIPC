import { useEffect, useState } from 'react';
import CatalogView from './components/CatalogView';
import CoursePlayer from './components/CoursePlayer';
import EbookReader from './components/EbookReader';
import WorkbookStudio from './components/WorkbookStudio';
import type { ProductFormat, UserProgress, WorkbookState } from './types/products';
import {
  downloadMarkdownFile,
  generateCourseMarkdown,
  generateEbookMarkdown,
  generateWorkbookMarkdown,
} from './utils/exports';
import { DEFAULT_USER_PROGRESS, loadUserProgress, saveUserProgress } from './utils/storage';

type ActiveRoute = 'catalog' | ProductFormat;

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>('catalog');
  const [sectionIndices, setSectionIndices] = useState<Record<ProductFormat, number>>({
    ebook: 0,
    workbook: 0,
    course: 0,
  });
  const [progress, setProgress] = useState<UserProgress>(() => loadUserProgress());
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [confirmGlobalReset, setConfirmGlobalReset] = useState(false);

  useEffect(() => {
    saveUserProgress(progress);
  }, [progress]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route, sectionIndices]);

  const showNotice = (message: string) => {
    setExportNotice(message);
    window.setTimeout(() => {
      setExportNotice((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const handleNavigateToSection = (product: ProductFormat, targetIndex: number) => {
    setSectionIndices((prev) => ({
      ...prev,
      [product]: targetIndex,
    }));
    setRoute(product);
  };

  const handleExportProduct = (product: ProductFormat) => {
    if (product === 'ebook') {
      downloadMarkdownFile('the-quiet-operating-system-ebook.md', generateEbookMarkdown());
      showNotice('Downloaded The Quiet Operating System as Markdown.');
      return;
    }
    if (product === 'workbook') {
      downloadMarkdownFile(
        '90-day-solo-studio-blueprint-workbook.md',
        generateWorkbookMarkdown(progress.workbook),
      );
      showNotice('Downloaded 90-Day Solo Studio Blueprint as Markdown.');
      return;
    }
    downloadMarkdownFile(
      'visual-systems-editorial-craft-course.md',
      generateCourseMarkdown(progress),
    );
    showNotice('Downloaded Visual Systems & Editorial Craft as Markdown.');
  };

  const handleExportBundle = () => {
    if (route === 'ebook' || route === 'workbook' || route === 'course') {
      handleExportProduct(route);
      return;
    }
    const combined = [
      generateEbookMarkdown(),
      '\n\n================================================================================\n\n',
      generateWorkbookMarkdown(progress.workbook),
      '\n\n================================================================================\n\n',
      generateCourseMarkdown(progress),
    ].join('');
    downloadMarkdownFile('charles-young-publisher-multimedia-suite.md', combined);
    showNotice('Downloaded all three editions as Markdown.');
  };

  const toggleEbookComplete = (chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.ebookCompletedChapters.includes(chapterId);
      return {
        ...prev,
        ebookCompletedChapters: exists
          ? prev.ebookCompletedChapters.filter((id) => id !== chapterId)
          : [...prev.ebookCompletedChapters, chapterId],
      };
    });
  };

  const toggleEbookBookmark = (chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.ebookBookmarks.includes(chapterId);
      return {
        ...prev,
        ebookBookmarks: exists
          ? prev.ebookBookmarks.filter((id) => id !== chapterId)
          : [...prev.ebookBookmarks, chapterId],
      };
    });
  };

  const updateWorkbook = (nextWorkbook: WorkbookState) => {
    setProgress((prev) => ({
      ...prev,
      workbook: nextWorkbook,
    }));
  };

  const toggleCourseLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.courseCompletedLessons.includes(lessonId);
      return {
        ...prev,
        courseCompletedLessons: exists
          ? prev.courseCompletedLessons.filter((id) => id !== lessonId)
          : [...prev.courseCompletedLessons, lessonId],
      };
    });
  };

  const selectCourseQuizAnswer = (lessonId: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      courseQuizAnswers: {
        ...prev.courseQuizAnswers,
        [lessonId]: optionIndex,
      },
    }));
  };

  const updateCourseAssignmentNote = (lessonId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      courseAssignmentNotes: {
        ...prev.courseAssignmentNotes,
        [lessonId]: note,
      },
    }));
  };

  const navItems: { id: ActiveRoute; label: string }[] = [
    { id: 'catalog', label: 'Catalog' },
    { id: 'ebook', label: 'eBook' },
    { id: 'workbook', label: 'Workbook' },
    { id: 'course', label: 'Course' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#141312]">
      {/* Strict 3-Zone Luxury Top Bar */}
      <header className="no-print border-b border-stone-200 bg-[#FAF9F7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setRoute('catalog')}
            className="font-serif text-2xl font-medium tracking-tight text-[#141312] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Charles YoungPublisher
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navItems.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRoute(item.id)}
                  className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#1C2A44] text-[#141312]'
                      : 'border-transparent text-[#57534E] hover:text-[#141312] hover:border-stone-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleExportBundle}
              className="px-4 py-2 text-xs font-medium text-white bg-[#1C2A44] hover:bg-[#141E33] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {route === 'catalog' ? 'Download All (.md)' : 'Export Edition (.md)'}
            </button>
          </div>
        </div>

        {/* Mobile navigation row */}
        <nav className="md:hidden border-t border-stone-200 px-6 py-2.5 flex items-center gap-6 overflow-x-auto text-sm font-medium">
          {navItems.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setRoute(item.id)}
                className={`whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#1C2A44] font-semibold' : 'text-[#57534E]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Quiet export confirmation banner */}
      {exportNotice && (
        <div
          role="status"
          className="no-print bg-[#1C2A44] text-white text-xs font-medium text-center py-2 px-4"
        >
          {exportNotice}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {route === 'catalog' && (
          <CatalogView
            progress={progress}
            onSelectProduct={(product) => setRoute(product)}
            onNavigateToSection={handleNavigateToSection}
            onExportProduct={handleExportProduct}
          />
        )}

        {route === 'ebook' && (
          <EbookReader
            progress={progress}
            initialIndex={sectionIndices.ebook}
            onToggleComplete={toggleEbookComplete}
            onToggleBookmark={toggleEbookBookmark}
            onExportMarkdown={() => handleExportProduct('ebook')}
            onNavigateToSection={handleNavigateToSection}
            onBackToCatalog={() => setRoute('catalog')}
          />
        )}

        {route === 'workbook' && (
          <WorkbookStudio
            workbook={progress.workbook}
            initialIndex={sectionIndices.workbook}
            onChangeWorkbook={updateWorkbook}
            onExportMarkdown={() => handleExportProduct('workbook')}
            onNavigateToSection={handleNavigateToSection}
            onBackToCatalog={() => setRoute('catalog')}
          />
        )}

        {route === 'course' && (
          <CoursePlayer
            progress={progress}
            initialIndex={sectionIndices.course}
            onToggleLessonComplete={toggleCourseLessonComplete}
            onSelectQuizAnswer={selectCourseQuizAnswer}
            onUpdateAssignmentNote={updateCourseAssignmentNote}
            onExportMarkdown={() => handleExportProduct('course')}
            onNavigateToSection={handleNavigateToSection}
            onBackToCatalog={() => setRoute('catalog')}
          />
        )}
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="no-print border-t border-stone-200 bg-[#FAF9F7] mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#78736A]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-serif text-base font-medium text-[#141312]">Charles YoungPublisher</span>
            <span aria-hidden="true">·</span>
            <span>Multimedia Arts Editions · Camera, Photography, Drawing &amp; Animation</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setRoute('ebook')}
              className="hover:text-[#141312] transition-colors cursor-pointer"
            >
              eBook
            </button>
            <button
              type="button"
              onClick={() => setRoute('workbook')}
              className="hover:text-[#141312] transition-colors cursor-pointer"
            >
              Workbook
            </button>
            <button
              type="button"
              onClick={() => setRoute('course')}
              className="hover:text-[#141312] transition-colors cursor-pointer"
            >
              Course
            </button>

            {!confirmGlobalReset ? (
              <button
                type="button"
                onClick={() => setConfirmGlobalReset(true)}
                className="text-stone-400 hover:text-[#141312] transition-colors cursor-pointer"
              >
                Reset Saved Progress
              </button>
            ) : (
              <span className="inline-flex items-center gap-2 text-[#141312]">
                <span>Clear all progress?</span>
                <button
                  type="button"
                  onClick={() => {
                    setProgress(DEFAULT_USER_PROGRESS);
                    setConfirmGlobalReset(false);
                    showNotice('Cleared saved reading and workbook progress.');
                  }}
                  className="underline font-medium cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmGlobalReset(false)}
                  className="text-[#78736A] hover:text-[#141312] cursor-pointer"
                >
                  Cancel
                </button>
              </span>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
