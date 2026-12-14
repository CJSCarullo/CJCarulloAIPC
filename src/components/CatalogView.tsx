import { ArrowRight, ArrowUpRight, BookOpen, Download } from 'lucide-react';
import { useState } from 'react';
import heroStudioImage from '../assets/images/hero_multimedia_studio_1797238368202.jpg';
import { COURSE_LESSONS, COURSE_SUMMARY } from '../data/courseData';
import { EBOOK_CHAPTERS, EBOOK_SUMMARY } from '../data/ebookData';
import { WORKBOOK_MODULES, WORKBOOK_SUMMARY } from '../data/workbookData';
import type { ProductFormat, ProductSummary, UserProgress } from '../types/products';

type MediumFilter = 'all' | 'drawing' | 'photography' | 'camera' | 'animation';

interface MediumFocusItem {
  ebookIndex: number;
  ebookNote: string;
  workbookIndex: number;
  workbookNote: string;
  courseIndex: number;
  courseNote: string;
}

const MEDIUM_FILTERS: { id: MediumFilter; label: string }[] = [
  { id: 'all', label: 'All Mediums' },
  { id: 'drawing', label: 'Drawing & Value' },
  { id: 'photography', label: 'Photography & Optics' },
  { id: 'camera', label: 'Camera & Editing' },
  { id: 'animation', label: 'Animation & Sound' },
];

const MEDIUM_FOCUS_MAP: Record<Exclude<MediumFilter, 'all'>, MediumFocusItem> = {
  drawing: {
    ebookIndex: 0,
    ebookNote: 'Ch. 01 · Loomis 8-head proportions & two-value shadow mapping',
    workbookIndex: 0,
    workbookNote: 'Module 01 · Two-value light plan & storyboard role assignment',
    courseIndex: 1,
    courseNote: 'Lesson 02 · Interactive Two-Value Shadow & Lighting Lab',
  },
  photography: {
    ebookIndex: 1,
    ebookNote: 'Ch. 02 · Full-stop exposure scale & 35mm / 50mm / 85mm lenses',
    workbookIndex: 2,
    workbookNote: 'Module 03 · Primary lens & Display P3 / sRGB spec sheet',
    courseIndex: 2,
    courseNote: 'Lesson 03 · Interactive Full-Stop Aperture & Shutter Lab',
  },
  camera: {
    ebookIndex: 3,
    ebookNote: 'Ch. 04 · Walter Murch’s Rule of Six & SMPTE 90% Title Safe',
    workbookIndex: 1,
    workbookNote: 'Module 02 · Shoot day-rate, cut review & finishing budget',
    courseIndex: 6,
    courseNote: 'Lesson 07 · Interactive 16:9 SMPTE Safe-Zone & Grid Lab',
  },
  animation: {
    ebookIndex: 2,
    ebookNote: 'Ch. 03 · 180° shutter & 24 fps animation timing on twos (12/s)',
    workbookIndex: 2,
    workbookNote: 'Module 03 · 24 fps cadence & ITU-R BS.1770 LUFS target',
    courseIndex: 4,
    courseNote: 'Lesson 05 · Interactive 24 fps Ones vs. Twos Timing Lab',
  },
};

const DISCIPLINE_DIRECTORY = [
  {
    index: '01',
    discipline: 'Observational Drawing & Light Massing',
    standards: 'Loomis 8-Head Canon · Comparative Sight-Size · Two-Value Terminator',
    summary:
      'Build grounded spatial structure in pencil and charcoal before lighting a set or blocking keyframes.',
    actions: [
      { product: 'ebook' as ProductFormat, index: 0, label: 'Read Ch. 01' },
      { product: 'course' as ProductFormat, index: 1, label: 'Open Value Lab' },
    ],
  },
  {
    index: '02',
    discipline: 'Photography & Portrait Optics',
    standards: 'f/1.4–f/16 Full Stops · 35mm / 50mm / 85mm Perspective · Display P3 & sRGB',
    summary:
      'Control light doubling, depth of field, and working distance so portraits read naturally without distortion.',
    actions: [
      { product: 'ebook' as ProductFormat, index: 1, label: 'Read Ch. 02' },
      { product: 'course' as ProductFormat, index: 2, label: 'Open Aperture Lab' },
    ],
  },
  {
    index: '03',
    discipline: 'Cinema Camera, Safe Framing & Editing',
    standards: '23.976 fps · 1/48s–1/50s Shutter · SMPTE 93%/90% · Murch Rule of Six',
    summary:
      'Pair organic 180-degree motion blur and safe-area typography with emotion-first editing.',
    actions: [
      { product: 'workbook' as ProductFormat, index: 2, label: 'Configure Specs' },
      { product: 'course' as ProductFormat, index: 6, label: 'Open Safe-Zone Lab' },
    ],
  },
  {
    index: '04',
    discipline: '2D Frame Animation & Acoustic Headroom',
    standards: '24 fps on Ones/Twos · EBU R128 (-23 LUFS) · Streaming (-14 LUFS / -1 dBTP)',
    summary:
      'Space hand-drawn keyframes with physical weight and finish mixes with clean inter-sample headroom.',
    actions: [
      { product: 'course' as ProductFormat, index: 4, label: 'Open 24 fps Lab' },
      { product: 'course' as ProductFormat, index: 7, label: 'Compare LUFS' },
    ],
  },
];

interface CatalogViewProps {
  progress: UserProgress;
  onSelectProduct: (product: ProductFormat) => void;
  onNavigateToSection: (product: ProductFormat, targetIndex: number) => void;
  onExportProduct: (product: ProductFormat) => void;
}

export default function CatalogView({
  progress,
  onSelectProduct,
  onNavigateToSection,
  onExportProduct,
}: CatalogViewProps) {
  const [mediumFilter, setMediumFilter] = useState<MediumFilter>('all');
  const products: ProductSummary[] = [EBOOK_SUMMARY, WORKBOOK_SUMMARY, COURSE_SUMMARY];

  const getProductProgressLabel = (id: ProductFormat): string => {
    if (id === 'ebook') {
      const done = progress.ebookCompletedChapters.length;
      return `${done} of ${EBOOK_CHAPTERS.length} chapters read`;
    }
    if (id === 'workbook') {
      const totalPrompts = WORKBOOK_MODULES.reduce((acc, m) => acc + m.prompts.length, 0);
      const answered = Object.values(progress.workbook.responses).filter(
        (v) => v.trim().length > 0,
      ).length;
      return `${answered} of ${totalPrompts} prompts filled`;
    }
    const done = progress.courseCompletedLessons.length;
    return `${done} of ${COURSE_LESSONS.length} lessons completed`;
  };

  const getProductProgressPct = (id: ProductFormat): number => {
    if (id === 'ebook') {
      return Math.round((progress.ebookCompletedChapters.length / EBOOK_CHAPTERS.length) * 100);
    }
    if (id === 'workbook') {
      const totalPrompts = WORKBOOK_MODULES.reduce((acc, m) => acc + m.prompts.length, 0);
      const answered = Object.values(progress.workbook.responses).filter(
        (v) => v.trim().length > 0,
      ).length;
      return Math.round((answered / totalPrompts) * 100);
    }
    return Math.round((progress.courseCompletedLessons.length / COURSE_LESSONS.length) * 100);
  };

  const getMediumSpotlight = (id: ProductFormat): { label: string; index: number } | null => {
    if (mediumFilter === 'all') return null;
    const entry = MEDIUM_FOCUS_MAP[mediumFilter];
    if (id === 'ebook') return { label: entry.ebookNote, index: entry.ebookIndex };
    if (id === 'workbook') return { label: entry.workbookNote, index: entry.workbookIndex };
    return { label: entry.courseNote, index: entry.courseIndex };
  };

  return (
    <div className="w-full">
      {/* Section 1: Multimedia Arts Studio Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#78736A]">
                Multimedia Arts Atelier · Camera, Photography, Drawing &amp; Animation
              </p>
              <h1
                className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal tracking-tight text-[#141312] leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                One quiet studio discipline across lens, charcoal, frame, and sound.
              </h1>
              <p className="mt-6 text-base text-[#57534E] leading-[1.75] max-w-xl">
                Three interconnected multimedia editions—study light, optics, and timing in{' '}
                <em>The Quiet Operating System</em>, scope real shoots and animation in the{' '}
                <em>90-Day Solo Studio Blueprint</em>, and practice inside interactive studio labs
                in <em>Visual Systems &amp; Editorial Craft</em>.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-stone-200 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectProduct('ebook')}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-white bg-[#1C2A44] hover:bg-[#141E33] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Read Edition 01</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectProduct('course')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#141312] bg-[#F3F1EC] hover:bg-[#E8E4DC] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Interactive Labs</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[400px] rounded-sm overflow-hidden bg-[#EBE7DF] border border-stone-200/80">
              <img
                src={heroStudioImage}
                alt="Cinema camera with 50mm lens, figure proportion sketchbook, pencil, and studio headphones on pale limestone and oak"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column Multimedia Discipline Ledger */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 border-y border-stone-200 divide-y lg:divide-y-0 lg:divide-x divide-stone-200">
          <div className="py-6 pr-6">
            <p className="font-mono text-lg sm:text-xl font-medium text-[#141312] tabular-nums">
              Drawing &amp; Value
            </p>
            <p className="mt-1.5 text-xs tracking-wide text-[#57534E]">
              Loomis 8-head · Two-value shadow maps
            </p>
          </div>
          <div className="py-6 px-0 lg:px-8">
            <p className="font-mono text-lg sm:text-xl font-medium text-[#141312] tabular-nums">
              Photography &amp; Optics
            </p>
            <p className="mt-1.5 text-xs tracking-wide text-[#57534E]">
              f/1.4–f/16 stops · 35 / 50 / 85mm glass
            </p>
          </div>
          <div className="py-6 pr-6 lg:px-8">
            <p className="font-mono text-lg sm:text-xl font-medium text-[#141312] tabular-nums">
              Camera &amp; Animation
            </p>
            <p className="mt-1.5 text-xs tracking-wide text-[#57534E]">
              23.976 fps 180° shutter · 24 fps on twos
            </p>
          </div>
          <div className="py-6 pl-0 lg:pl-8">
            <p className="font-mono text-lg sm:text-xl font-medium text-[#141312] tabular-nums">
              Safe Frame &amp; Mix
            </p>
            <p className="mt-1.5 text-xs tracking-wide text-[#57534E]">
              SMPTE 93%/90% · -23 / -14 LUFS
            </p>
          </div>
        </div>
      </section>

      {/* Recommended Studio Learning Path */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 border-t border-stone-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#78736A]">
              How to Learn With These Editions
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-[#141312]">
              A calm three-stage studio sequence
            </h2>
          </div>
          <p className="text-xs text-[#78736A] max-w-md">
            Start with foundational essays, test every rule inside interactive visual labs, then
            lock your specs into the 90-day production blueprint.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-stone-200 rounded-sm bg-[#F3F1EC]/50 divide-y md:divide-y-0 md:divide-x divide-stone-200">
          <button
            type="button"
            onClick={() => onNavigateToSection('ebook', 0)}
            className="p-6 text-left hover:bg-[#F3F1EC] transition-colors group cursor-pointer"
          >
            <p className="font-mono text-xs text-[#78736A] tabular-nums">Step 01 · Study Foundations</p>
            <p className="mt-1.5 font-serif text-xl text-[#141312] group-hover:text-[#1C2A44] transition-colors">
              Read The Quiet Operating System
            </p>
            <p className="mt-2 text-xs text-[#57534E] leading-relaxed">
              Grasp Loomis proportions, two-value shadow mapping, f-stops, and 24 fps cadence with
              clear visual diagrams and recall checks.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateToSection('course', 0)}
            className="p-6 text-left hover:bg-[#F3F1EC] transition-colors group cursor-pointer"
          >
            <p className="font-mono text-xs text-[#78736A] tabular-nums">Step 02 · Practice by Doing</p>
            <p className="mt-1.5 font-serif text-xl text-[#141312] group-hover:text-[#1C2A44] transition-colors">
              Explore Visual Systems &amp; Editorial Craft
            </p>
            <p className="mt-2 text-xs text-[#57534E] leading-relaxed">
              Manipulate focal lenses, aperture openings, 24 fps animation timing arcs, SMPTE safe
              zones, and LUFS targets in 8 live studio labs.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateToSection('workbook', 0)}
            className="p-6 text-left hover:bg-[#F3F1EC] transition-colors group cursor-pointer"
          >
            <p className="font-mono text-xs text-[#78736A] tabular-nums">Step 03 · Build Your Work</p>
            <p className="mt-1.5 font-serif text-xl text-[#141312] group-hover:text-[#1C2A44] transition-colors">
              Fill 90-Day Solo Studio Blueprint
            </p>
            <p className="mt-2 text-xs text-[#57534E] leading-relaxed">
              Scope your real photography, drawing, and film project with built-in day-rate math,
              studio example answers, and milestone gates.
            </p>
          </button>
        </div>
      </section>

      {/* Section 2: Multimedia Arts Catalog with Medium Filter */}
      <section
        id="catalog"
        className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-stone-200"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#78736A]">
              Multimedia Arts Catalog
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#141312] tracking-tight">
              Three Connected Editions
            </h2>
          </div>

          {/* Interactive Medium Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter edition highlights by multimedia discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F1EC] rounded-sm border border-stone-200"
          >
            {MEDIUM_FILTERS.map((tab) => {
              const active = mediumFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMediumFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1C2A44] text-white'
                      : 'text-[#57534E] hover:text-[#141312]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product) => {
            const pct = getProductProgressPct(product.id);
            const progressText = getProductProgressLabel(product.id);
            const spotlight = getMediumSpotlight(product.id);

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between bg-[#FAF9F7] border border-stone-200/90 rounded-sm p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.id)}
                    className="block w-full aspect-[3/4] rounded-sm overflow-hidden bg-[#EBE7DF] mb-6 cursor-pointer text-left"
                    aria-label={`Open ${product.title}`}
                  >
                    <img
                      src={product.coverImage}
                      alt={product.coverAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="flex items-center gap-2 text-xs text-[#78736A]">
                    <span className="font-mono tabular-nums">{product.editionNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.formatLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.unitCountLabel}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-[1.75rem] font-normal text-[#141312] leading-tight">
                    {product.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#44403C]">{product.subtitle}</p>
                  <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                    {product.description}
                  </p>

                  {spotlight && (
                    <div className="mt-5 pt-4 border-t border-stone-200">
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#78736A]">
                        Selected Medium Focus
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigateToSection(product.id, spotlight.index)}
                        className="mt-1.5 inline-flex items-start gap-1.5 text-left text-xs font-medium text-[#1C2A44] hover:underline cursor-pointer"
                      >
                        <span>{spotlight.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-5 border-t border-stone-200">
                  <div className="flex items-center justify-between text-xs text-[#78736A] mb-2">
                    <span className="tabular-nums">{progressText}</span>
                    <span className="font-mono tabular-nums">{pct}%</span>
                  </div>
                  <div className="w-full h-0.5 bg-[#E8E4DC] overflow-hidden mb-5">
                    <div
                      className="h-full bg-[#1C2A44] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        spotlight
                          ? onNavigateToSection(product.id, spotlight.index)
                          : onSelectProduct(product.id)
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#141312] hover:bg-[#1C2A44] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{spotlight ? 'Open Focus' : 'Open Edition'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onExportProduct(product.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#141312] bg-[#F3F1EC] hover:bg-[#E8E4DC] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      title={`Export ${product.title} as Markdown`}
                    >
                      <Download className="w-4 h-4" />
                      <span>.md</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 3: Multimedia Discipline Directory */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-stone-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#78736A]">
              Discipline Index
            </p>
            <h2
              className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#141312] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Every medium connected across theory, planning, and studio labs
            </h2>
            <p className="mt-4 text-sm text-[#57534E] leading-relaxed">
              Jump directly into any multimedia discipline below to read the essay, open the
              production worksheet, or launch the interactive lab.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-stone-200 border-y border-stone-200">
            {DISCIPLINE_DIRECTORY.map((row) => (
              <div
                key={row.index}
                className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start"
              >
                <div className="sm:col-span-5">
                  <p className="font-mono text-xs text-[#78736A] tabular-nums">
                    Discipline {row.index}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-normal text-[#141312]">
                    {row.discipline}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-4">
                    {row.actions.map((act) => (
                      <button
                        key={act.label}
                        type="button"
                        onClick={() => onNavigateToSection(act.product, act.index)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1C2A44] hover:underline cursor-pointer"
                      >
                        <span>{act.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-2.5">
                  <p className="font-mono text-xs text-[#44403C]">{row.standards}</p>
                  <p className="text-sm text-[#57534E] leading-relaxed">{row.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
