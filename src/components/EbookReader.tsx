import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  Download,
  Eye,
  Printer,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { EBOOK_CHAPTERS, EBOOK_SUMMARY } from '../data/ebookData';
import type { EbookChapter, ProductFormat, UserProgress } from '../types/products';

interface EbookReaderProps {
  progress: UserProgress;
  initialIndex?: number;
  onToggleComplete: (chapterId: string) => void;
  onToggleBookmark: (chapterId: string) => void;
  onExportMarkdown: () => void;
  onNavigateToSection: (product: ProductFormat, targetIndex: number) => void;
  onBackToCatalog: () => void;
}

function ChapterVisualFigure({ figure }: { figure: EbookChapter['visualFigure'] }) {
  return (
    <figure className="my-10 p-5 sm:p-6 bg-[#F3F1EC] border border-stone-200 rounded-sm">
      {figure.id === 'loomis-diagram' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center bg-[#FAF9F7] p-5 border border-stone-200 rounded-sm">
          <svg viewBox="0 0 220 210" className="w-full max-w-[210px] mx-auto">
            {/* 8 Head ruler */}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((h) => {
              const y = 16 + h * 22;
              return (
                <g key={h}>
                  <line x1="28" y1={y} x2="200" y2={y} stroke="#E5E0D8" strokeWidth="1" />
                  <text x="8" y={y + 3} fontSize="8" fill="#78736A" fontFamily="monospace">
                    {h}H
                  </text>
                </g>
              );
            })}
            {/* Simplified standing mannequin */}
            <ellipse cx="90" cy="27" rx="8" ry="11" fill="none" stroke="#141312" strokeWidth="1.4" />
            <line x1="90" y1="38" x2="90" y2="104" stroke="#141312" strokeWidth="1.4" />
            <line x1="68" y1="48" x2="112" y2="48" stroke="#141312" strokeWidth="1.4" />
            <line x1="74" y1="104" x2="106" y2="104" stroke="#141312" strokeWidth="1.4" />
            <line x1="77" y1="104" x2="77" y2="192" stroke="#141312" strokeWidth="1.4" />
            <line x1="103" y1="104" x2="103" y2="192" stroke="#141312" strokeWidth="1.4" />
            {/* Labels */}
            <text x="124" y="41" fontSize="8.5" fill="#44403C">1H · Chin</text>
            <text x="124" y="63" fontSize="8.5" fill="#44403C">2H · Chest</text>
            <text x="124" y="85" fontSize="8.5" fill="#44403C">3H · Navel</text>
            <text x="124" y="107" fontSize="8.5" fontWeight="600" fill="#1C2A44">4H · Pelvis (Mid)</text>
            <text x="124" y="151" fontSize="8.5" fill="#44403C">6H · Below Knee</text>
            <text x="124" y="195" fontSize="8.5" fill="#44403C">8H · Soles</text>
          </svg>

          <div className="space-y-3 text-xs text-[#44403C]">
            <p className="font-mono uppercase tracking-wider text-[#78736A]">
              Two-Value Rule
            </p>
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-xs bg-[#FAF9F7] border border-stone-300 shrink-0" />
              <span>
                <strong>Light Family:</strong> Direct key-lit planes and bright halftones
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-xs bg-[#1C1917] shrink-0" />
              <span>
                <strong>Shadow Family:</strong> Core shadow, reflected bounce, and cast shadow
              </span>
            </div>
            <p className="pt-1 text-[#57534E] leading-relaxed">
              Always separate the two families at the terminator before adding fine surface detail.
            </p>
          </div>
        </div>
      )}

      {figure.id === 'aperture-stops' && (
        <div className="bg-[#FAF9F7] p-5 border border-stone-200 rounded-sm space-y-5">
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 text-center">
            {[
              { f: 'f/1.4', r: 16 },
              { f: 'f/2', r: 13.5 },
              { f: 'f/2.8', r: 11 },
              { f: 'f/4', r: 9 },
              { f: 'f/5.6', r: 7 },
              { f: 'f/8', r: 5.5 },
              { f: 'f/11', r: 4 },
              { f: 'f/16', r: 2.8 },
            ].map((item) => (
              <div key={item.f} className="flex flex-col items-center gap-1.5">
                <svg viewBox="0 0 40 40" className="w-10 h-10">
                  <circle cx="20" cy="20" r="18" fill="#141312" />
                  <circle cx="20" cy="20" r={item.r} fill="#FAF9F7" />
                </svg>
                <span className="font-mono text-[11px] text-[#141312] tabular-nums">{item.f}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-stone-200 text-xs">
            <div className="p-3 bg-[#F3F1EC] rounded-sm">
              <p className="font-mono font-medium text-[#141312]">35mm (~63.4° diag)</p>
              <p className="mt-1 text-[#57534E]">Wide environmental context; step back for faces.</p>
            </div>
            <div className="p-3 bg-[#F3F1EC] rounded-sm">
              <p className="font-mono font-medium text-[#141312]">50mm (~46.8° diag)</p>
              <p className="mt-1 text-[#57534E]">Natural human perspective at conversational distance.</p>
            </div>
            <div className="p-3 bg-[#F3F1EC] rounded-sm">
              <p className="font-mono font-medium text-[#141312]">85mm (~28.6° diag)</p>
              <p className="mt-1 text-[#57534E]">Flattering portrait plane compression &amp; isolation.</p>
            </div>
          </div>
        </div>
      )}

      {figure.id === 'timing-strip' && (
        <div className="bg-[#FAF9F7] p-5 border border-stone-200 rounded-sm space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#141312]">On Ones (24 unique drawings / sec)</span>
              <span className="font-mono text-[#78736A]">1 frame each</span>
            </div>
            <div className="grid grid-cols-12 gap-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="h-7 bg-[#1C2A44] text-white font-mono text-[10px] flex items-center justify-center rounded-xs"
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#141312]">On Twos (12 unique drawings / sec)</span>
              <span className="font-mono text-[#78736A]">2 frames each</span>
            </div>
            <div className="grid grid-cols-6 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-7 bg-[#F3F1EC] border border-stone-300 text-[#141312] font-mono text-[10px] flex items-center justify-center rounded-xs"
                >
                  Drawing {i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {figure.id === 'murch-lufs' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-[#FAF9F7] p-5 border border-stone-200 rounded-sm">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#78736A]">
              Murch’s Rule of Six
            </p>
            {[
              ['1. Emotion', '51%'],
              ['2. Story', '23%'],
              ['3. Rhythm', '10%'],
              ['4. Eye-Trace', '7%'],
              ['5. 2D Planarity', '5%'],
              ['6. 3D Space', '4%'],
            ].map(([name, pct]) => (
              <div key={name} className="flex items-center justify-between text-xs border-b border-stone-100 pb-1">
                <span className="text-[#141312]">{name}</span>
                <span className="font-mono text-[#1C2A44] tabular-nums">{pct}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#78736A]">
              ITU-R BS.1770 Targets
            </p>
            {[
              ['EBU R128 (Europe)', '-23.0 LUFS · -1.0 dBTP'],
              ['ATSC A/85 (N. America)', '-24.0 LKFS · -2.0 dBTP'],
              ['Web Streaming', '-14.0 LUFS · -1.0 dBTP'],
            ].map(([std, val]) => (
              <div key={std} className="p-2.5 bg-[#F3F1EC] rounded-sm text-xs">
                <p className="font-medium text-[#141312]">{std}</p>
                <p className="font-mono text-[#57534E] tabular-nums mt-0.5">{val}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {figure.id === 'cycle-roadmap' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FAF9F7] p-5 border border-stone-200 rounded-sm text-xs">
          <div className="p-3.5 bg-[#F3F1EC] rounded-sm">
            <p className="font-mono text-[#1C2A44]">Days 1–30</p>
            <p className="mt-1 font-medium text-[#141312]">Drawing &amp; Light</p>
            <p className="mt-1 text-[#57534E]">Comparative studies, two-value thumbnails &amp; storyboards.</p>
          </div>
          <div className="p-3.5 bg-[#F3F1EC] rounded-sm">
            <p className="font-mono text-[#1C2A44]">Days 31–60</p>
            <p className="mt-1 font-medium text-[#141312]">Shoot &amp; Keyframes</p>
            <p className="mt-1 text-[#57534E]">Prime-lens portraits, 24p capture &amp; rough animation on twos.</p>
          </div>
          <div className="p-3.5 bg-[#F3F1EC] rounded-sm">
            <p className="font-mono text-[#1C2A44]">Days 61–90</p>
            <p className="mt-1 font-medium text-[#141312]">Finish &amp; Archive</p>
            <p className="mt-1 text-[#57534E]">Color grade, -14/-23 LUFS mix &amp; separated WAV stems.</p>
          </div>
        </div>
      )}

      <figcaption className="mt-3 font-serif italic text-xs text-[#57534E]">
        {figure.caption}
      </figcaption>
    </figure>
  );
}

export default function EbookReader({
  progress,
  initialIndex = 0,
  onToggleComplete,
  onToggleBookmark,
  onExportMarkdown,
  onNavigateToSection,
  onBackToCatalog,
}: EbookReaderProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [textSize, setTextSize] = useState<'standard' | 'large'>('standard');
  const [showRecallAnswer, setShowRecallAnswer] = useState(false);

  useEffect(() => {
    setActiveIndex(initialIndex);
    setShowRecallAnswer(false);
  }, [initialIndex]);

  useEffect(() => {
    setShowRecallAnswer(false);
  }, [activeIndex]);

  const chapter = EBOOK_CHAPTERS[activeIndex] ?? EBOOK_CHAPTERS[0];
  const isCompleted = progress.ebookCompletedChapters.includes(chapter.id);
  const isBookmarked = progress.ebookBookmarks.includes(chapter.id);
  const completedCount = progress.ebookCompletedChapters.length;
  const pct = Math.round((completedCount / EBOOK_CHAPTERS.length) * 100);

  const proseSizeClass =
    textSize === 'large' ? 'text-[1.125rem] leading-[1.82]' : 'text-[1rem] leading-[1.78]';

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 lg:py-14">
      {/* Top Edition Bar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#78736A] hover:text-[#141312] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Catalog</span>
          </button>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#78736A]">
            <span className="font-mono tabular-nums">{EBOOK_SUMMARY.editionNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{EBOOK_SUMMARY.formatLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {completedCount} of {EBOOK_CHAPTERS.length} chapters read ({pct}%)
            </span>
          </div>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-normal text-[#141312]">
            {EBOOK_SUMMARY.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center p-1 bg-[#F3F1EC] rounded-sm border border-stone-200">
            <button
              type="button"
              onClick={() => setTextSize('standard')}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                textSize === 'standard'
                  ? 'bg-white text-[#141312] shadow-xs'
                  : 'text-[#57534E] hover:text-[#141312]'
              }`}
            >
              Standard Type
            </button>
            <button
              type="button"
              onClick={() => setTextSize('large')}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                textSize === 'large'
                  ? 'bg-white text-[#141312] shadow-xs'
                  : 'text-[#57534E] hover:text-[#141312]'
              }`}
            >
              Large Type
            </button>
          </div>

          <button
            type="button"
            onClick={onExportMarkdown}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141312] bg-[#F3F1EC] hover:bg-[#E8E4DC] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export .md</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141312] bg-[#F3F1EC] hover:bg-[#E8E4DC] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Reading Progress Track */}
      <div className="no-print w-full h-0.5 bg-[#E8E4DC] overflow-hidden">
        <div
          className="h-full bg-[#1C2A44] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Main Split Layout: Chapter Index + Editorial Column */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Rail: Chapter Index */}
        <aside className="no-print lg:col-span-3">
          <div className="lg:sticky lg:top-8 space-y-1">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A] mb-3 px-3">
              Table of Contents
            </p>
            {EBOOK_CHAPTERS.map((ch, idx) => {
              const active = idx === activeIndex;
              const read = progress.ebookCompletedChapters.includes(ch.id);
              const saved = progress.ebookBookmarks.includes(ch.id);

              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-3.5 py-3 rounded-sm transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                    active
                      ? 'bg-[#F3F1EC] text-[#141312]'
                      : 'text-[#57534E] hover:bg-[#F3F1EC]/60 hover:text-[#141312]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#78736A]">
                      <span className="font-mono tabular-nums">{ch.index}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{ch.readTimeMinutes}m</span>
                    </div>
                    <p
                      className={`mt-0.5 text-sm leading-snug ${
                        active ? 'font-semibold text-[#141312]' : 'font-medium'
                      }`}
                    >
                      {ch.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 mt-0.5">
                    {saved && (
                      <Bookmark
                        className="w-3.5 h-3.5 text-[#1C2A44] fill-[#1C2A44]"
                        aria-label="Bookmarked"
                      />
                    )}
                    {read && (
                      <Check className="w-3.5 h-3.5 text-[#1C2A44]" aria-label="Chapter read" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center + Right Margin Notes */}
        <article className="lg:col-span-9 grid grid-cols-1 xl:grid-cols-[minmax(0,68ch)_230px] gap-12 items-start">
          <div>
            {/* Chapter Header */}
            <header className="pb-6 border-b border-stone-200">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#78736A]">
                  <span className="font-mono tabular-nums">{chapter.index}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{chapter.readTimeMinutes} min read</span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(chapter.id)}
                  className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-[#1C2A44]/10 text-[#1C2A44]'
                      : 'text-[#57534E] hover:bg-[#F3F1EC]'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#1C2A44]' : ''}`} />
                  <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
              </div>

              <h2
                className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#141312] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {chapter.title}
              </h2>
              <p className="mt-2 text-base text-[#57534E]">{chapter.subtitle}</p>

              {/* In This Chapter Primer */}
              <div className="mt-5 p-4 bg-[#F3F1EC] rounded-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#78736A]">
                  What You Will Learn
                </p>
                <p className="mt-1 text-sm text-[#44403C] leading-relaxed">
                  {chapter.learningObjective}
                </p>
              </div>
            </header>

            {/* Body Prose */}
            <div className={`mt-8 space-y-6 text-[#292524] ${proseSizeClass}`}>
              <p className="editorial-dropcap">{chapter.leadParagraph}</p>

              <p>{chapter.paragraphs[0]}</p>

              {/* Embedded Visual Reference Figure */}
              <ChapterVisualFigure figure={chapter.visualFigure} />

              {chapter.paragraphs.slice(1).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}

              <blockquote className="my-10 py-6 border-y border-stone-200">
                <p className="font-serif italic text-2xl sm:text-[1.75rem] text-[#141312] leading-snug">
                  “{chapter.pullQuote}”
                </p>
              </blockquote>

              {chapter.closingParagraphs.map((paragraph, i) => (
                <p key={`close-${i}`}>{paragraph}</p>
              ))}
            </div>

            {/* Key Takeaways */}
            <section className="mt-10 p-6 bg-[#F3F1EC] rounded-sm">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
                Chapter Takeaways
              </p>
              <ul className="mt-4 space-y-2.5">
                {chapter.keyTakeaways.map((takeaway) => (
                  <li key={takeaway} className="flex items-start gap-2.5 text-sm text-[#44403C]">
                    <Check className="w-4 h-4 text-[#1C2A44] shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Quick Recall Check */}
            <section className="no-print mt-6 p-5 border border-stone-200 bg-white rounded-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#78736A]">
                Quick Concept Check
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#141312]">
                {chapter.recallPrompt.question}
              </p>
              {!showRecallAnswer ? (
                <button
                  type="button"
                  onClick={() => setShowRecallAnswer(true)}
                  className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C2A44] bg-[#F3F1EC] hover:bg-[#E8E4DC] rounded-sm transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Reveal Answer</span>
                </button>
              ) : (
                <p className="mt-3 pt-3 border-t border-stone-200 text-sm text-[#44403C] leading-relaxed">
                  {chapter.recallPrompt.answer}
                </p>
              )}
            </section>

            {/* Connected Practice Cross-Links */}
            {chapter.connectedLinks.length > 0 && (
              <section className="no-print mt-8 pt-6 border-t border-stone-200">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A] mb-3">
                  Practice What You Read
                </p>
                <div className="flex flex-wrap gap-3">
                  {chapter.connectedLinks.map((link) => (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => onNavigateToSection(link.product, link.targetIndex)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#1C2A44] bg-[#FAF9F7] border border-stone-300 hover:border-[#1C2A44] rounded-sm transition-colors cursor-pointer"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Chapter Completion & Navigation Footer */}
            <div className="no-print mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onToggleComplete(chapter.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-sm transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-[#1C2A44] text-white'
                    : 'bg-[#F3F1EC] text-[#141312] hover:bg-[#E8E4DC]'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>{isCompleted ? 'Chapter Completed' : 'Mark Chapter as Read'}</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#141312] bg-[#F3F1EC] hover:bg-[#E8E4DC] disabled:opacity-40 disabled:pointer-events-none rounded-sm transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  disabled={activeIndex === EBOOK_CHAPTERS.length - 1}
                  onClick={() =>
                    setActiveIndex((prev) => Math.min(EBOOK_CHAPTERS.length - 1, prev + 1))
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-[#141312] hover:bg-[#1C2A44] disabled:opacity-40 disabled:pointer-events-none rounded-sm transition-colors cursor-pointer"
                >
                  <span>Next Chapter</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Margin Notes Rail */}
          <aside className="xl:sticky xl:top-8 pt-2 xl:pt-16 border-t xl:border-t-0 border-stone-200">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A] mb-4">
              Archival Notes
            </p>
            <div className="space-y-5">
              {chapter.marginNotes.map((note) => (
                <div key={note.id} className="pb-4 border-b border-stone-200 last:border-b-0">
                  <p className="font-mono text-xs text-[#1C2A44] tabular-nums">
                    [{note.number}] {note.label}
                  </p>
                  <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">{note.text}</p>
                </div>
              ))}
            </div>
          </aside>
        </article>
      </div>
    </div>
  );
}
