import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Pause,
  Play,
  Printer,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { COURSE_LESSONS, COURSE_SUMMARY } from '../data/courseData';
import type { ProductFormat, UserProgress } from '../types/products';

interface CoursePlayerProps {
  progress: UserProgress;
  initialIndex?: number;
  onToggleLessonComplete: (lessonId: string) => void;
  onSelectQuizAnswer: (lessonId: string, optionIndex: number) => void;
  onUpdateAssignmentNote: (lessonId: string, note: string) => void;
  onExportMarkdown: () => void;
  onNavigateToSection: (product: ProductFormat, targetIndex: number) => void;
  onBackToCatalog: () => void;
}

const F_STOPS = [
  { f: 'f/1.4', relativeLight: '1× (Baseline)', radiusPct: 44, blurPx: 8 },
  { f: 'f/2', relativeLight: '1/2 light', radiusPct: 37, blurPx: 6 },
  { f: 'f/2.8', relativeLight: '1/4 light', radiusPct: 30, blurPx: 4 },
  { f: 'f/4', relativeLight: '1/8 light', radiusPct: 24, blurPx: 2.5 },
  { f: 'f/5.6', relativeLight: '1/16 light', radiusPct: 19, blurPx: 1.5 },
  { f: 'f/8', relativeLight: '1/32 light', radiusPct: 14, blurPx: 0.7 },
  { f: 'f/11', relativeLight: '1/64 light', radiusPct: 10, blurPx: 0.2 },
  { f: 'f/16', relativeLight: '1/128 light', radiusPct: 7, blurPx: 0 },
];

const ISO_VALUES = [100, 200, 400, 800] as const;

const LOOMIS_LANDMARKS = [
  {
    unit: '1H',
    y: 36,
    label: 'Chin & Jaw Base',
    note: 'Defines 1 head unit. Use this single measurement repeatedly down the vertical plumb line.',
  },
  {
    unit: '2H',
    y: 62,
    label: 'Chest / Nipple Line',
    note: 'Sits roughly one head below the chin; broad shoulders span ~2 to 2⅓ heads wide across.',
  },
  {
    unit: '3H',
    y: 88,
    label: 'Navel & Ribcage Base',
    note: 'Elbows align near the 3H waist level when arms hang relaxed beside the torso.',
  },
  {
    unit: '4H',
    y: 114,
    label: 'Pelvis / Vertical Midpoint',
    note: 'Exact vertical halfway mark of an 8-head standing figure; wrists also fall close to 4H.',
  },
  {
    unit: '5H',
    y: 140,
    label: 'Mid-Thigh',
    note: 'Fingertips of a relaxed arm typically reach down into the upper-to-mid thigh zone (~4.5–5H).',
  },
  {
    unit: '6H',
    y: 166,
    label: 'Just Below Kneecap',
    note: 'Marks the bottom edge of the patella (kneecap), dividing upper and lower leg balance.',
  },
  {
    unit: '7H',
    y: 192,
    label: 'Mid-Calf / Shin',
    note: 'Lower leg calf muscle tapers cleanly below 7H toward the ankle bones.',
  },
  {
    unit: '8H',
    y: 218,
    label: 'Soles of Feet',
    note: 'Ground contact plane. Drop a vertical plumb line from the pit of the neck to verify balance.',
  },
];

const FOCAL_LENSES = {
  '35mm': {
    label: '35mm Wide',
    diagonal: '63.4°',
    horizontal: '54.4°',
    vertical: '37.8°',
    distanceMeters: '1.0 m',
    camX: 118,
    coneHalfAngleRad: (54.4 / 2) * (Math.PI / 180),
    useCase: 'Environmental studio portraits & full-body storytelling with surrounding craft context.',
    perspectiveNote:
      'Filling the frame tightly with a face requires stepping very close (~0.6–1.0 m), exaggerating the nose relative to the ears.',
  },
  '50mm': {
    label: '50mm Standard',
    diagonal: '46.8°',
    horizontal: '39.6°',
    vertical: '27.0°',
    distanceMeters: '1.4 m',
    camX: 166,
    coneHalfAngleRad: (39.6 / 2) * (Math.PI / 180),
    useCase: 'Natural observational perspective for half-body editorial frames and documentary work.',
    perspectiveNote:
      'Matches conversational distance comfortably with minimal depth exaggeration and balanced background presence.',
  },
  '85mm': {
    label: '85mm Portrait',
    diagonal: '28.6°',
    horizontal: '24.0°',
    vertical: '16.1°',
    distanceMeters: '2.4 m',
    camX: 254,
    coneHalfAngleRad: (24.0 / 2) * (Math.PI / 180),
    useCase: 'Clean head-and-shoulders portraits and calm facial plane compression.',
    perspectiveNote:
      'Stepping back 2.4× keeps the ear-to-nose proportion understated while narrowing background clutter.',
  },
} as const;

const SHUTTER_FRAME_RATES = [
  { fps: '23.976 fps', exact180: '1/48s', digitalSetting: '1/50s', character: 'Cinema cadence' },
  { fps: '24 fps', exact180: '1/48s', digitalSetting: '1/48s or 1/50s', character: 'Theatrical film / animation' },
  { fps: '29.97 fps', exact180: '1/60s', digitalSetting: '1/60s', character: 'Broadcast video' },
  { fps: '60 fps', exact180: '1/120s', digitalSetting: '1/125s', character: '2.5× slow-motion plate' },
] as const;

export default function CoursePlayer({
  progress,
  initialIndex = 0,
  onToggleLessonComplete,
  onSelectQuizAnswer,
  onUpdateAssignmentNote,
  onExportMarkdown,
  onNavigateToSection,
  onBackToCatalog,
}: CoursePlayerProps) {
  const [activeLessonIndex, setActiveLessonIndex] = useState(initialIndex);

  // Lab 0: Loomis 8-Head Proportions
  const [activeLandmarkIdx, setActiveLandmarkIdx] = useState(3); // 4H Pelvis Midpoint
  const [figureCanon, setFigureCanon] = useState<'ideal-8' | 'real-75'>('ideal-8');
  const [showPlumbLine, setShowPlumbLine] = useState(true);

  // Lab 1: Value & Lighting Study
  const [valueMode, setValueMode] = useState<'two-value' | 'full-tone'>('two-value');
  const [lightAngle, setLightAngle] = useState<'left' | 'top' | 'right'>('left');

  // Lab 2: Full-Stop Aperture, Shutter & ISO
  const [stopIndex, setStopIndex] = useState(2); // f/2.8 default
  const [isoValue, setIsoValue] = useState<(typeof ISO_VALUES)[number]>(100);

  // Lab 2B: Focal Length & Perspective
  const [focalLength, setFocalLength] = useState<'35mm' | '50mm' | '85mm'>('50mm');

  // Lab 3: Animation Timing on Ones vs Twos vs Threes
  const [animStep, setAnimStep] = useState<1 | 2 | 3>(2);
  const [animPlaying, setAnimPlaying] = useState(true);
  const [animFrame, setAnimFrame] = useState(0); // 0..23

  // Lab 4: Rule of Six & 180-Degree Shutter
  const [selectedRuleIdx, setSelectedRuleIdx] = useState(0);
  const [shutterRateIdx, setShutterRateIdx] = useState(0);

  // Lab 5: Safe Zones & Grid
  const [showActionSafe, setShowActionSafe] = useState(true);
  const [showTitleSafe, setShowTitleSafe] = useState(true);
  const [showSwissGrid, setShowSwissGrid] = useState(true);

  // Lab 6: LUFS Target
  const [selectedAudioStd, setSelectedAudioStd] = useState<'ebu' | 'atsc' | 'streaming'>('ebu');

  useEffect(() => {
    setActiveLessonIndex(initialIndex);
  }, [initialIndex]);

  const lesson = COURSE_LESSONS[activeLessonIndex] ?? COURSE_LESSONS[0];
  const isCompleted = progress.courseCompletedLessons.includes(lesson.id);
  const selectedQuizAnswer = progress.courseQuizAnswers[lesson.id];
  const quizAnswered = selectedQuizAnswer !== undefined;
  const quizCorrect = selectedQuizAnswer === lesson.quiz.correctIndex;
  const completedCount = progress.courseCompletedLessons.length;
  const pct = Math.round((completedCount / COURSE_LESSONS.length) * 100);

  useEffect(() => {
    if (lesson.visualLab !== 'animation-timing' || !animPlaying) return;
    const interval = window.setInterval(() => {
      setAnimFrame((prev) => (prev + 1) % 24);
    }, 1000 / 24);
    return () => window.clearInterval(interval);
  }, [lesson.visualLab, animPlaying]);

  // Stepped animation frame quantized to Ones (1), Twos (2), or Threes (3)
  const quantizedFrame = Math.floor(animFrame / animStep) * animStep;
  const cycleT = quantizedFrame / 23; // 0..1 across 1 second
  const bounceNormalized = Math.abs(Math.sin(cycleT * Math.PI)); // 0 at impact, 1 at apex
  const ballY = 124 - bounceNormalized * 96; // 28..124
  const isSquash = bounceNormalized < 0.14;
  const ballScaleX = isSquash ? 1.24 : 0.92;
  const ballScaleY = isSquash ? 0.78 : 1.08;

  const activeStop = F_STOPS[stopIndex];
  const shutterDenominator = Math.round((1600 * (isoValue / 100)) / Math.pow(2, stopIndex));
  const compensatingShutter = `1/${shutterDenominator}s`;
  const activeLens = FOCAL_LENSES[focalLength];
  const activeLandmark = LOOMIS_LANDMARKS[activeLandmarkIdx];
  const activeShutterRate = SHUTTER_FRAME_RATES[shutterRateIdx];

  const ruleOfSix = [
    {
      rank: '01',
      name: 'Emotion',
      weight: '51%',
      detail:
        'Does the cut reflect what the audience should feel right now? Murch ranks emotion higher than all other criteria combined.',
    },
    {
      rank: '02',
      name: 'Story',
      weight: '23%',
      detail:
        'Does the cut advance the narrative or reveal necessary tension without stalling momentum?',
    },
    {
      rank: '03',
      name: 'Rhythm',
      weight: '10%',
      detail:
        'Does the edit occur at a musically and temporally natural interval—allowing breath between visual phrases?',
    },
    {
      rank: '04',
      name: 'Eye-Trace',
      weight: '7%',
      detail:
        'Does the outgoing point of focus sit near the incoming focal anchor so the viewer’s eye lands calmly?',
    },
    {
      rank: '05',
      name: '2D Planarity',
      weight: '5%',
      detail:
        'Does the cut respect screen direction and graphic balance across the two-dimensional picture plane?',
    },
    {
      rank: '06',
      name: '3D Continuity',
      weight: '4%',
      detail:
        'Physical geography across the room. Sacrifice this first whenever preserving emotion, story, or rhythm requires it.',
    },
  ];

  const audioTargets = {
    ebu: {
      title: 'EBU R128 (Europe & International Broadcast)',
      lufs: '-23.0 LUFS (±0.5 LU)',
      truePeak: '-1.0 dBTP max',
      notes:
        'Standardized under ITU-R BS.1770 for European television, radio, and museum broadcast playback requiring wide dynamic range.',
    },
    atsc: {
      title: 'ATSC A/85 (North America / CALM Act)',
      lufs: '-24.0 LKFS',
      truePeak: '-2.0 dBTP max',
      notes:
        'US broadcast television compliance target preventing commercial spots from jumping louder than surrounding programming.',
    },
    streaming: {
      title: 'Digital Streaming (YouTube, Vimeo, Spotify, Apple)',
      lufs: '-14.0 LUFS (approx.)',
      truePeak: '-1.0 to -2.0 dBTP max',
      notes:
        'Most web and music platforms normalize near -14 LUFS. Retaining at least 1 to 2 dB of true-peak headroom avoids clipping under AAC or Opus encoding.',
    },
  };

  const moduleGroups = Array.from(
    COURSE_LESSONS.reduce((map, item, idx) => {
      const key = `${item.moduleIndex}: ${item.moduleTitle}`;
      const existing = map.get(key) ?? [];
      existing.push({ lesson: item, index: idx });
      map.set(key, existing);
      return map;
    }, new Map<string, { lesson: (typeof COURSE_LESSONS)[number]; index: number }[]>()),
  );

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 lg:py-14">
      {/* Top Course Bar */}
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
            <span className="font-mono tabular-nums">{COURSE_SUMMARY.editionNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{COURSE_SUMMARY.formatLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {completedCount} of {COURSE_LESSONS.length} lessons completed ({pct}%)
            </span>
          </div>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-normal text-[#141312]">
            {COURSE_SUMMARY.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onExportMarkdown}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141312] bg-[#F3F1EC] hover:bg-[#E8E4DC] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Syllabus &amp; Notes (.md)</span>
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

      {/* Progress Track */}
      <div className="no-print w-full h-0.5 bg-[#E8E4DC] overflow-hidden">
        <div
          className="h-full bg-[#1C2A44] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Course Split */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Syllabus Rail */}
        <aside className="no-print lg:col-span-4 xl:col-span-3">
          <div className="lg:sticky lg:top-8 space-y-6">
            {moduleGroups.map(([moduleHeading, entries]) => (
              <div key={moduleHeading}>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#78736A] px-3 mb-2">
                  {moduleHeading}
                </p>
                <div className="space-y-1">
                  {entries.map(({ lesson: item, index }) => {
                    const active = index === activeLessonIndex;
                    const done = progress.courseCompletedLessons.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveLessonIndex(index)}
                        className={`w-full text-left px-3 py-2.5 rounded-sm transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                          active
                            ? 'bg-[#F3F1EC] text-[#141312]'
                            : 'text-[#57534E] hover:bg-[#F3F1EC]/60 hover:text-[#141312]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] text-[#78736A] tabular-nums">
                            Lesson {item.lessonNumber} · {item.durationMinutes}m
                          </p>
                          <p
                            className={`mt-0.5 text-sm leading-snug ${
                              active ? 'font-semibold text-[#141312]' : 'font-medium'
                            }`}
                          >
                            {item.title}
                          </p>
                        </div>
                        {done && (
                          <Check
                            className="w-4 h-4 text-[#1C2A44] shrink-0 mt-1"
                            aria-label="Lesson completed"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Lesson Content Canvas */}
        <article className="lg:col-span-8 xl:col-span-9 max-w-3xl">
          <header className="pb-6 border-b border-stone-200">
            <div className="flex items-center gap-2 text-xs text-[#78736A]">
              <span className="font-mono tabular-nums">{lesson.moduleIndex}</span>
              <span aria-hidden="true">·</span>
              <span>Lesson {lesson.lessonNumber}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{lesson.durationMinutes} min study</span>
            </div>
            <h2
              className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#141312] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {lesson.title}
            </h2>
            <p className="mt-3 text-base text-[#57534E] leading-relaxed">{lesson.summary}</p>
          </header>

          {/* Lesson Sections */}
          <div className="mt-8 space-y-8">
            {lesson.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h3 className="font-serif text-2xl font-normal text-[#141312]">
                  {section.heading}
                </h3>
                {section.body.map((p, idx) => (
                  <p key={idx} className="text-base text-[#292524] leading-[1.78]">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Interactive Lab 0: Loomis 8-Head Proportions */}
          {lesson.visualLab === 'loomis-proportions' && (
            <section className="no-print mt-10 p-6 bg-[#F3F1EC] rounded-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
                    Figure Drawing Lab
                  </p>
                  <h3 className="font-serif text-xl font-normal text-[#141312]">
                    Loomis 8-Head Proportion Explorer
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex p-1 bg-white rounded-sm border border-stone-200">
                    <button
                      type="button"
                      onClick={() => setFigureCanon('ideal-8')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer ${
                        figureCanon === 'ideal-8' ? 'bg-[#1C2A44] text-white' : 'text-[#57534E]'
                      }`}
                    >
                      8-Head Canon
                    </button>
                    <button
                      type="button"
                      onClick={() => setFigureCanon('real-75')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer ${
                        figureCanon === 'real-75' ? 'bg-[#1C2A44] text-white' : 'text-[#57534E]'
                      }`}
                    >
                      7.5-Head Real Adult
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPlumbLine((v) => !v)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-sm border cursor-pointer ${
                      showPlumbLine
                        ? 'bg-[#141312] text-white border-[#141312]'
                        : 'bg-white text-[#57534E] border-stone-300'
                    }`}
                  >
                    Plumb Line
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-[#FAF9F7] border border-stone-200 rounded-sm p-5 items-center">
                <div className="md:col-span-5 flex justify-center">
                  <svg
                    viewBox="0 0 210 232"
                    className="w-52 h-60"
                    aria-label="Interactive Andrew Loomis 8-head standing figure ruler"
                  >
                    {/* Vertical scale ruler */}
                    <line x1="22" y1="10" x2="22" y2={figureCanon === 'ideal-8' ? 218 : 205} stroke="#A8A29E" strokeWidth="1" />
                    {LOOMIS_LANDMARKS.map((lm, idx) => {
                      const scaledY = figureCanon === 'ideal-8' ? lm.y : 10 + (lm.y - 10) * (7.5 / 8);
                      const isSel = idx === activeLandmarkIdx;
                      return (
                        <g key={lm.unit} className="cursor-pointer" onClick={() => setActiveLandmarkIdx(idx)}>
                          <line
                            x1="18"
                            y1={scaledY}
                            x2="178"
                            y2={scaledY}
                            stroke={isSel ? '#1C2A44' : '#E7E5E4'}
                            strokeWidth={isSel ? 1.5 : 1}
                            strokeDasharray={isSel ? undefined : '2 2'}
                          />
                          <text
                            x="6"
                            y={scaledY + 3}
                            fontSize="8.5"
                            fontFamily="JetBrains Mono, monospace"
                            fill={isSel ? '#1C2A44' : '#78736A'}
                            fontWeight={isSel ? '600' : '400'}
                          >
                            {lm.unit}
                          </text>
                        </g>
                      );
                    })}

                    {/* Simplified academic standing figure silhouette */}
                    <g
                      transform={`translate(0, 10) scale(1, ${figureCanon === 'ideal-8' ? 1 : 7.5 / 8}) translate(0, -10)`}
                      stroke="#141312"
                      strokeWidth="1.2"
                      fill="none"
                    >
                      {/* Head oval */}
                      <ellipse cx="105" cy="23" rx="9" ry="13" fill="#F3F1EC" />
                      {/* Shoulder bar (~2.2 heads) */}
                      <line x1="78" y1="44" x2="132" y2="44" stroke="#1C2A44" strokeWidth="1.4" />
                      {/* Ribcage & Waist */}
                      <path d="M 80 44 L 87 88 L 123 88 L 130 44" fill="#F3F1EC" />
                      {/* Pelvis */}
                      <path d="M 87 88 L 83 114 L 127 114 L 123 88" fill="#EBE7DF" />
                      {/* Arms */}
                      <path d="M 78 44 L 72 88 L 70 116" />
                      <path d="M 132 44 L 138 88 L 140 116" />
                      {/* Legs */}
                      <path d="M 92 114 L 94 166 L 91 218 L 83 218" />
                      <path d="M 118 114 L 116 166 L 119 218 L 127 218" />
                    </g>

                    {/* Plumb line */}
                    {showPlumbLine && (
                      <line
                        x1="105"
                        y1="8"
                        x2="105"
                        y2="226"
                        stroke="#1C2A44"
                        strokeOpacity="0.45"
                        strokeDasharray="3 3"
                        strokeWidth="1"
                      />
                    )}
                  </svg>
                </div>

                <div className="md:col-span-7 space-y-4">
                  <div className="grid grid-cols-4 gap-1.5">
                    {LOOMIS_LANDMARKS.map((lm, idx) => (
                      <button
                        key={lm.unit}
                        type="button"
                        onClick={() => setActiveLandmarkIdx(idx)}
                        className={`px-2 py-1.5 text-xs font-mono rounded-sm border transition-colors cursor-pointer ${
                          activeLandmarkIdx === idx
                            ? 'bg-[#1C2A44] text-white border-[#1C2A44]'
                            : 'bg-white text-[#44403C] border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        {lm.unit}
                      </button>
                    ))}
                  </div>

                  <div className="p-4 bg-white border border-stone-200 rounded-sm space-y-1.5">
                    <p className="font-mono text-xs text-[#78736A] tabular-nums">
                      Landmark {activeLandmark.unit} ·{' '}
                      {figureCanon === 'ideal-8' ? '8-Head Canon' : '7.5-Head Natural Proportion'}
                    </p>
                    <p className="font-serif text-lg text-[#141312]">{activeLandmark.label}</p>
                    <p className="text-sm text-[#57534E] leading-relaxed">{activeLandmark.note}</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Interactive Lab A: Two-Value Shadow & Lighting Ratio Study */}
          {lesson.visualLab === 'value-study' && (
            <section className="no-print mt-10 p-6 bg-[#F3F1EC] rounded-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
                    Drawing &amp; Lighting Lab
                  </p>
                  <h3 className="font-serif text-xl font-normal text-[#141312]">
                    Two-Value Shadow Mapping vs. Full Tone
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex p-1 bg-white rounded-sm border border-stone-200">
                    <button
                      type="button"
                      onClick={() => setValueMode('two-value')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer ${
                        valueMode === 'two-value'
                          ? 'bg-[#1C2A44] text-white'
                          : 'text-[#57534E]'
                      }`}
                    >
                      Two-Value Map
                    </button>
                    <button
                      type="button"
                      onClick={() => setValueMode('full-tone')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer ${
                        valueMode === 'full-tone'
                          ? 'bg-[#1C2A44] text-white'
                          : 'text-[#57534E]'
                      }`}
                    >
                      Full Shading
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs text-[#57534E]">Key Light Direction:</span>
                {(['left', 'top', 'right'] as const).map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => setLightAngle(dir)}
                    className={`px-2.5 py-1 text-xs capitalize rounded-sm border cursor-pointer ${
                      lightAngle === dir
                        ? 'bg-[#141312] text-white border-[#141312]'
                        : 'bg-white text-[#57534E] border-stone-300'
                    }`}
                  >
                    {dir}
                  </button>
                ))}
              </div>

              <div className="bg-[#FAF9F7] border border-stone-200 rounded-sm p-6 flex flex-col sm:flex-row items-center gap-6">
                <svg
                  viewBox="0 0 260 170"
                  className="w-64 h-44 shrink-0"
                  aria-label="Form lighting terminator demonstration"
                >
                  <defs>
                    <radialGradient
                      id="fullToneGrad"
                      cx={lightAngle === 'left' ? '32%' : lightAngle === 'right' ? '68%' : '50%'}
                      cy={lightAngle === 'top' ? '26%' : '35%'}
                      r="65%"
                    >
                      <stop offset="0%" stopColor="#FAF9F7" />
                      <stop offset="48%" stopColor="#D6D3CD" />
                      <stop offset="78%" stopColor="#44403C" />
                      <stop offset="100%" stopColor="#292524" />
                    </radialGradient>
                    <clipPath id="sphereClip">
                      <circle cx="130" cy="78" r="54" />
                    </clipPath>
                  </defs>

                  {/* Cast shadow on ground plane */}
                  <ellipse
                    cx={lightAngle === 'left' ? 156 : lightAngle === 'right' ? 104 : 130}
                    cy="138"
                    rx="62"
                    ry="12"
                    fill={valueMode === 'two-value' ? '#1C1917' : '#292524'}
                    opacity={valueMode === 'two-value' ? 1 : 0.72}
                  />

                  {valueMode === 'full-tone' ? (
                    <circle
                      cx="130"
                      cy="78"
                      r="54"
                      fill="url(#fullToneGrad)"
                      stroke="#78716C"
                      strokeWidth="0.75"
                    />
                  ) : (
                    <g clipPath="url(#sphereClip)">
                      <rect x="70" y="18" width="120" height="120" fill="#FAF9F7" />
                      <path
                        d={
                          lightAngle === 'left'
                            ? 'M 132 20 C 110 55, 110 105, 134 136 L 195 136 L 195 20 Z'
                            : lightAngle === 'right'
                              ? 'M 128 20 C 150 55, 150 105, 126 136 L 65 136 L 65 20 Z'
                              : 'M 70 84 C 102 98, 158 98, 190 84 L 190 136 L 70 136 Z'
                        }
                        fill="#1C1917"
                      />
                      <circle
                        cx="130"
                        cy="78"
                        r="54"
                        fill="none"
                        stroke="#1C1917"
                        strokeWidth="1"
                      />
                    </g>
                  )}
                </svg>

                <div className="text-sm text-[#44403C] space-y-2">
                  <p className="font-medium text-[#141312]">
                    {valueMode === 'two-value'
                      ? 'Binary Light & Shadow Separation'
                      : 'Continuous Full-Tone Shading'}
                  </p>
                  <p className="leading-relaxed">
                    {valueMode === 'two-value'
                      ? 'Notice how grouping the core shadow, reflected bounce, and cast shadow into one dark mass instantly reveals the curved terminator and 3D volume.'
                      : 'Midtones and reflected bounce add surface polish only after the binary terminator boundary is already believable.'}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Interactive Lab B: Full-Stop Aperture, Shutter & ISO */}
          {lesson.visualLab === 'exposure-stops' && (
            <section className="no-print mt-10 p-6 bg-[#F3F1EC] rounded-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
                    Camera Optics Lab
                  </p>
                  <h3 className="font-serif text-xl font-normal text-[#141312]">
                    Exposure Triangle: Aperture, Shutter &amp; ISO Equivalence
                  </h3>
                </div>
                <span className="font-mono text-base font-medium text-[#1C2A44] tabular-nums">
                  {activeStop.f} · {compensatingShutter} · ISO {isoValue}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap gap-1.5">
                  {F_STOPS.map((stop, idx) => (
                    <button
                      key={stop.f}
                      type="button"
                      onClick={() => setStopIndex(idx)}
                      className={`px-3 py-1.5 text-xs font-mono tabular-nums rounded-sm border transition-colors cursor-pointer ${
                        idx === stopIndex
                          ? 'bg-[#1C2A44] text-white border-[#1C2A44]'
                          : 'bg-white text-[#44403C] border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {stop.f}
                    </button>
                  ))}
                </div>

                <div className="inline-flex items-center gap-1 p-1 bg-white rounded-sm border border-stone-200">
                  {ISO_VALUES.map((iso) => (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => setIsoValue(iso)}
                      className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-sm cursor-pointer ${
                        isoValue === iso ? 'bg-[#141312] text-white' : 'text-[#57534E]'
                      }`}
                    >
                      ISO {iso}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-[#FAF9F7] border border-stone-200 rounded-sm p-5 items-center">
                <div className="flex items-center gap-5">
                  <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0">
                    <circle cx="60" cy="60" r="54" fill="#1C1917" />
                    <circle cx="60" cy="60" r="48" fill="#292524" stroke="#57534E" strokeWidth="1" />
                    <circle
                      cx="60"
                      cy="60"
                      r={activeStop.radiusPct}
                      fill="#FAF9F7"
                    />
                  </svg>
                  <div className="space-y-1 text-xs text-[#57534E]">
                    <p className="font-mono text-sm font-medium text-[#141312] tabular-nums">
                      Aperture: {activeStop.f}
                    </p>
                    <p className="tabular-nums">Light volume: {activeStop.relativeLight}</p>
                    <p className="font-mono tabular-nums">
                      Compensating shutter: {compensatingShutter}
                    </p>
                    <p className="font-mono tabular-nums text-[#78736A]">
                      Sensor sensitivity: ISO {isoValue}
                    </p>
                  </div>
                </div>

                <div className="relative h-28 rounded-sm overflow-hidden border border-stone-200 bg-[#E8E4DC] flex items-center justify-between px-5">
                  <div
                    className="w-12 h-16 bg-[#78736A]/70 rounded-sm"
                    style={{ filter: `blur(${activeStop.blurPx}px)` }}
                  />
                  <div className="text-center z-10 bg-white/90 px-3 py-2 rounded-sm border border-stone-200">
                    <p className="text-[11px] font-medium text-[#141312]">Focus Plane</p>
                    <p className="font-mono text-[10px] text-[#78736A]">
                      {activeStop.blurPx > 3
                        ? 'Shallow DOF'
                        : activeStop.blurPx > 1
                          ? 'Balanced DOF'
                          : 'Deep Focus'}
                    </p>
                  </div>
                  <div
                    className="w-10 h-12 bg-[#57534E]/60 rounded-sm"
                    style={{ filter: `blur(${activeStop.blurPx}px)` }}
                  />
                </div>
              </div>
            </section>
          )}

          {/* Interactive Lab B2: Focal Length & Portrait Perspective */}
          {lesson.visualLab === 'focal-perspective' && (
            <section className="no-print mt-10 p-6 bg-[#F3F1EC] rounded-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
                    Full-Frame Perspective Lab
                  </p>
                  <h3 className="font-serif text-xl font-normal text-[#141312]">
                    35mm vs. 50mm vs. 85mm Field of View &amp; Working Distance
                  </h3>
                </div>
                <div className="inline-flex p-1 bg-white rounded-sm border border-stone-200">
                  {(['35mm', '50mm', '85mm'] as const).map((mm) => (
                    <button
                      key={mm}
                      type="button"
                      onClick={() => setFocalLength(mm)}
                      className={`px-3 py-1 text-xs font-mono font-medium rounded-sm cursor-pointer ${
                        focalLength === mm ? 'bg-[#1C2A44] text-white' : 'text-[#57534E]'
                      }`}
                    >
                      {mm}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#FAF9F7] border border-stone-200 rounded-sm p-5 space-y-4">
                <svg
                  viewBox="0 0 360 132"
                  className="w-full h-36"
                  aria-label="Top-down working distance and angle of view comparison"
                >
                  {/* Subject plane at left */}
                  <line x1="48" y1="16" x2="48" y2="116" stroke="#D6D3CD" strokeDasharray="3 3" />
                  <circle cx="48" cy="66" r="12" fill="#141312" />
                  <text x="20" y="124" fontSize="9" fill="#78736A" fontFamily="JetBrains Mono, monospace">
                    Subject
                  </text>

                  {/* Angle of view cone from active camera X back toward subject plane */}
                  <polygon
                    points={`${activeLens.camX},66 48,${66 - Math.tan(activeLens.coneHalfAngleRad) * (activeLens.camX - 48)} 48,${66 + Math.tan(activeLens.coneHalfAngleRad) * (activeLens.camX - 48)}`}
                    fill="#1C2A44"
                    fillOpacity="0.1"
                    stroke="#1C2A44"
                    strokeWidth="1.2"
                  />

                  {/* Camera position block */}
                  <rect
                    x={activeLens.camX}
                    y="57"
                    width="18"
                    height="18"
                    rx="2"
                    fill="#1C2A44"
                  />
                  <text
                    x={activeLens.camX - 4}
                    y="92"
                    fontSize="9"
                    fill="#1C2A44"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {focalLength} ({activeLens.distanceMeters})
                  </text>
                </svg>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-stone-200">
                  <div className="p-2.5 bg-white border border-stone-200 rounded-sm">
                    <p className="text-[11px] text-[#78736A]">Diagonal FOV</p>
                    <p className="font-mono text-sm font-medium text-[#141312] tabular-nums">
                      {activeLens.diagonal}
                    </p>
                  </div>
                  <div className="p-2.5 bg-white border border-stone-200 rounded-sm">
                    <p className="text-[11px] text-[#78736A]">Horizontal FOV</p>
                    <p className="font-mono text-sm font-medium text-[#141312] tabular-nums">
                      {activeLens.horizontal}
                    </p>
                  </div>
                  <div className="p-2.5 bg-white border border-stone-200 rounded-sm">
                    <p className="text-[11px] text-[#78736A]">Vertical FOV</p>
                    <p className="font-mono text-sm font-medium text-[#141312] tabular-nums">
                      {activeLens.vertical}
                    </p>
                  </div>
                  <div className="p-2.5 bg-white border border-stone-200 rounded-sm">
                    <p className="text-[11px] text-[#78736A]">Equal Framing Dist.</p>
                    <p className="font-mono text-sm font-medium text-[#1C2A44] tabular-nums">
                      {activeLens.distanceMeters}
                    </p>
                  </div>
                </div>

                <div className="text-sm text-[#44403C] space-y-1">
                  <p className="font-medium text-[#141312]">{activeLens.useCase}</p>
                  <p className="text-[#57534E] leading-relaxed">{activeLens.perspectiveNote}</p>
                </div>
              </div>
            </section>
          )}

          {/* Interactive Lab C: 24 fps Animation Timing (Ones vs Twos vs Threes) */}
          {lesson.visualLab === 'animation-timing' && (
            <section className="no-print mt-10 p-6 bg-[#F3F1EC] rounded-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
                    24 fps Animation Lab
                  </p>
                  <h3 className="font-serif text-xl font-normal text-[#141312]">
                    Timing on Ones, Twos &amp; Threes + Spacing Chart
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex p-1 bg-white rounded-sm border border-stone-200">
                    {(
                      [
                        [1, 'On Ones (24/s)'],
                        [2, 'On Twos (12/s)'],
                        [3, 'On Threes (8/s)'],
                      ] as const
                    ).map(([step, label]) => (
                      <button
                        key={step}
                        type="button"
                        onClick={() => setAnimStep(step)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer ${
                          animStep === step ? 'bg-[#1C2A44] text-white' : 'text-[#57534E]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setAnimPlaying((p) => !p)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-[#141312] text-white rounded-sm cursor-pointer"
                  >
                    {animPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{animPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                </div>
              </div>

              <div className="bg-[#FAF9F7] border border-stone-200 rounded-sm p-5 space-y-4">
                <svg viewBox="0 0 360 155" className="w-full h-40">
                  <line x1="20" y1="138" x2="340" y2="138" stroke="#D6D3CD" strokeWidth="1" />
                  <g
                    transform={`translate(180, ${ballY}) scale(${ballScaleX}, ${ballScaleY})`}
                  >
                    <circle cx="0" cy="0" r="14" fill="#1C2A44" />
                  </g>
                </svg>

                {/* Animator's Timing Chart: 24-frame spacing arc */}
                <div className="pt-3 border-t border-stone-200">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#78736A] mb-2">
                    Animator’s Timing Chart (Slow-In / Slow-Out Arc across 24 Frames)
                  </p>
                  <svg viewBox="0 0 360 46" className="w-full h-12">
                    <line x1="16" y1="22" x2="344" y2="22" stroke="#D6D3CD" strokeWidth="1" />
                    {Array.from({ length: 24 }).map((_, f) => {
                      const isDrawn = f % animStep === 0;
                      const isCurrent = f === quantizedFrame;
                      // Sine ease curve for horizontal spacing visualization
                      const arcX = 20 + (f / 23) * 320;
                      const arcHeight = Math.sin((f / 23) * Math.PI);
                      const tickY = 30 - arcHeight * 18;
                      return (
                        <g key={f}>
                          {isDrawn && (
                            <circle
                              cx={arcX}
                              cy={tickY}
                              r={isCurrent ? 4.2 : 2.5}
                              fill={isCurrent ? '#1C2A44' : '#78736A'}
                            />
                          )}
                          <line
                            x1={arcX}
                            y1="34"
                            x2={arcX}
                            y2={isDrawn ? '41' : '37'}
                            stroke={isCurrent ? '#1C2A44' : isDrawn ? '#44403C' : '#D6D3CD'}
                            strokeWidth={isCurrent ? 2 : 1}
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="pt-3 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs text-[#57534E]">
                  <span className="font-mono tabular-nums">
                    Playback: 24 fps · Drawing #{Math.floor(quantizedFrame / animStep) + 1} (Frame{' '}
                    {animFrame + 1}/24)
                  </span>
                  <span className="font-mono tabular-nums">
                    Unique drawings/sec: {24 / animStep}
                  </span>
                </div>
              </div>
            </section>
          )}

          {/* Interactive Lab D: Walter Murch Rule of Six & 180-Degree Shutter */}
          {lesson.visualLab === 'rule-of-six' && (
            <section className="no-print mt-10 p-6 bg-[#F3F1EC] rounded-sm space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
                  Editing Lab
                </p>
                <h3 className="font-serif text-xl font-normal text-[#141312] mb-4">
                  Walter Murch’s Rule of Six Hierarchy
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                  {ruleOfSix.map((item, idx) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSelectedRuleIdx(idx)}
                      className={`p-3 text-left rounded-sm border transition-colors cursor-pointer ${
                        selectedRuleIdx === idx
                          ? 'bg-[#1C2A44] text-white border-[#1C2A44]'
                          : 'bg-white text-[#141312] border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <p
                        className={`font-mono text-xs tabular-nums ${
                          selectedRuleIdx === idx ? 'text-stone-300' : 'text-[#78736A]'
                        }`}
                      >
                        {item.rank} · {item.weight}
                      </p>
                      <p className="mt-0.5 text-sm font-medium">{item.name}</p>
                    </button>
                  ))}
                </div>
                <div className="p-4 bg-white border border-stone-200 rounded-sm text-sm text-[#44403C]">
                  <strong className="text-[#141312]">
                    {ruleOfSix[selectedRuleIdx].name} ({ruleOfSix[selectedRuleIdx].weight}):{' '}
                  </strong>
                  {ruleOfSix[selectedRuleIdx].detail}
                </div>
              </div>

              {/* 180-Degree Shutter Speed Calculator */}
              <div className="pt-5 border-t border-stone-300/70">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#78736A]">
                      180-Degree Shutter Calculator (1 / 2 × fps)
                    </p>
                  </div>
                  <div className="inline-flex flex-wrap gap-1 p-1 bg-white rounded-sm border border-stone-200">
                    {SHUTTER_FRAME_RATES.map((rate, idx) => (
                      <button
                        key={rate.fps}
                        type="button"
                        onClick={() => setShutterRateIdx(idx)}
                        className={`px-2.5 py-1 text-xs font-mono rounded-sm cursor-pointer ${
                          shutterRateIdx === idx ? 'bg-[#141312] text-white' : 'text-[#57534E]'
                        }`}
                      >
                        {rate.fps}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 bg-white border border-stone-200 rounded-sm">
                    <p className="text-[11px] text-[#78736A]">180° Target</p>
                    <p className="font-mono text-sm font-medium text-[#1C2A44]">
                      {activeShutterRate.exact180}
                    </p>
                  </div>
                  <div className="p-3 bg-white border border-stone-200 rounded-sm">
                    <p className="text-[11px] text-[#78736A]">Mirrorless Camera Dial</p>
                    <p className="font-mono text-sm font-medium text-[#141312]">
                      {activeShutterRate.digitalSetting}
                    </p>
                  </div>
                  <div className="p-3 bg-white border border-stone-200 rounded-sm">
                    <p className="text-[11px] text-[#78736A]">Production Context</p>
                    <p className="text-sm font-medium text-[#141312]">{activeShutterRate.character}</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Interactive Lab E: 16:9 SMPTE Safe Zones & Grid */}
          {lesson.visualLab === 'safe-zones' && (
            <section className="no-print mt-10 p-6 bg-[#F3F1EC] rounded-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
                    Framing Lab
                  </p>
                  <h3 className="font-serif text-xl font-normal text-[#141312]">
                    SMPTE ST 2046-1 Safe Zones &amp; 12-Column Grid (1920x1080)
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowActionSafe((v) => !v)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                      showActionSafe
                        ? 'bg-[#1C2A44] text-white border-[#1C2A44]'
                        : 'bg-white text-[#57534E] border-stone-300'
                    }`}
                  >
                    93% Action Safe
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTitleSafe((v) => !v)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                      showTitleSafe
                        ? 'bg-[#1C2A44] text-white border-[#1C2A44]'
                        : 'bg-white text-[#57534E] border-stone-300'
                    }`}
                  >
                    90% Title Safe
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSwissGrid((v) => !v)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                      showSwissGrid
                        ? 'bg-[#1C2A44] text-white border-[#1C2A44]'
                        : 'bg-white text-[#57534E] border-stone-300'
                    }`}
                  >
                    12-Col Grid
                  </button>
                </div>
              </div>

              <div className="relative aspect-video w-full bg-[#141312] rounded-sm overflow-hidden border border-stone-300">
                {showSwissGrid && (
                  <div className="absolute inset-0 px-[5%] grid grid-cols-12 gap-2 pointer-events-none">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i} className="h-full bg-white/5 border-x border-white/10" />
                    ))}
                  </div>
                )}

                {showActionSafe && (
                  <div
                    className="absolute border border-dashed border-amber-300/70 pointer-events-none"
                    style={{ inset: '3.5%' }}
                  >
                    <span className="absolute top-1 left-2 font-mono text-[10px] text-amber-300/90">
                      93% Action Safe
                    </span>
                  </div>
                )}

                {showTitleSafe && (
                  <div
                    className="absolute border border-sky-300/80 pointer-events-none"
                    style={{ inset: '5%' }}
                  >
                    <span className="absolute bottom-1 right-2 font-mono text-[10px] text-sky-300/95">
                      90% Title Safe (1728x972)
                    </span>
                  </div>
                )}

                <div className="absolute inset-[5%] flex flex-col justify-end p-4 sm:p-6">
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-stone-300">
                    85mm f/2 · 23.976 fps
                  </p>
                  <p className="mt-1 font-serif text-xl sm:text-2xl text-[#FAF9F7]">
                    Lukas Lindholm — Stoneware &amp; Ash Glaze
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Interactive Lab F: LUFS Loudness Comparator */}
          {lesson.visualLab === 'lufs-meter' && (
            <section className="no-print mt-10 p-6 bg-[#F3F1EC] rounded-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
                    Audio Mastering Reference
                  </p>
                  <h3 className="font-serif text-xl font-normal text-[#141312]">
                    ITU-R BS.1770 Loudness &amp; True Peak Targets
                  </h3>
                </div>
                <div className="inline-flex items-center p-1 bg-white rounded-sm border border-stone-200">
                  {(
                    [
                      ['ebu', 'EBU R128'],
                      ['atsc', 'ATSC A/85'],
                      ['streaming', 'Streaming'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedAudioStd(key)}
                      className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                        selectedAudioStd === key
                          ? 'bg-[#1C2A44] text-white'
                          : 'text-[#57534E] hover:text-[#141312]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-white border border-stone-200 rounded-sm space-y-3">
                <p className="font-serif text-xl text-[#141312]">
                  {audioTargets[selectedAudioStd].title}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-[#FAF9F7] border border-stone-200 rounded-sm">
                    <p className="text-xs text-[#78736A]">Target Integrated Loudness</p>
                    <p className="font-mono text-base font-medium text-[#141312] tabular-nums">
                      {audioTargets[selectedAudioStd].lufs}
                    </p>
                  </div>
                  <div className="p-3 bg-[#FAF9F7] border border-stone-200 rounded-sm">
                    <p className="text-xs text-[#78736A]">Maximum True Peak Ceiling</p>
                    <p className="font-mono text-base font-medium text-[#1C2A44] tabular-nums">
                      {audioTargets[selectedAudioStd].truePeak}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {audioTargets[selectedAudioStd].notes}
                </p>
              </div>
            </section>
          )}

          {/* Studio Assignment Notepad */}
          <section className="mt-10 pt-8 border-t border-stone-200">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
              Studio Assignment
            </p>
            <p className="mt-2 text-sm font-medium text-[#141312]">{lesson.assignmentPrompt}</p>
            <textarea
              rows={3}
              value={progress.courseAssignmentNotes[lesson.id] ?? ''}
              onChange={(e) => onUpdateAssignmentNote(lesson.id, e.target.value)}
              placeholder="Write your studio notes here (auto-saved)..."
              className="mt-3 w-full px-4 py-3 text-sm text-[#141312] bg-white border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44]"
            />
          </section>

          {/* Interactive Knowledge Check */}
          <section className="no-print mt-8 p-6 bg-[#F3F1EC] rounded-sm">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A]">
              Knowledge Check
            </p>
            <h3 className="mt-1 font-serif text-xl font-normal text-[#141312]">
              {lesson.quiz.question}
            </h3>

            <div className="mt-4 space-y-2.5">
              {lesson.quiz.options.map((opt, idx) => {
                const selected = selectedQuizAnswer === idx;
                const isRightOption = idx === lesson.quiz.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onSelectQuizAnswer(lesson.id, idx)}
                    className={`w-full text-left px-4 py-3 text-sm rounded-sm border transition-colors cursor-pointer ${
                      selected
                        ? isRightOption
                          ? 'bg-white border-[#1C2A44] text-[#141312] font-medium'
                          : 'bg-white border-amber-700 text-[#141312]'
                        : 'bg-white/80 border-stone-200 text-[#44403C] hover:bg-white'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {quizAnswered && (
              <div className="mt-4 pt-4 border-t border-stone-300/60 text-sm space-y-2">
                <p className="font-medium text-[#141312]">
                  {quizCorrect ? 'Correct — ' : 'Not quite — try adjusting your choice. '}
                  <span className="font-normal text-[#44403C]">
                    {quizCorrect ? lesson.quiz.explanation : 'Hint: ' + lesson.quiz.explanation}
                  </span>
                </p>
              </div>
            )}
          </section>

          {/* Cross-Edition Links */}
          {lesson.connectedLinks.length > 0 && (
            <section className="no-print mt-8 pt-6 border-t border-stone-200">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A] mb-3">
                Connected eBook &amp; Workbook Sections
              </p>
              <div className="flex flex-wrap gap-3">
                {lesson.connectedLinks.map((link) => (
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

          {/* Lesson Complete & Next/Prev */}
          <div className="no-print mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onToggleLessonComplete(lesson.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-sm transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-[#1C2A44] text-white'
                  : 'bg-[#F3F1EC] text-[#141312] hover:bg-[#E8E4DC]'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>{isCompleted ? 'Lesson Completed' : 'Mark Lesson Complete'}</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={activeLessonIndex === 0}
                onClick={() => setActiveLessonIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#141312] bg-[#F3F1EC] hover:bg-[#E8E4DC] disabled:opacity-40 disabled:pointer-events-none rounded-sm transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                disabled={activeLessonIndex === COURSE_LESSONS.length - 1}
                onClick={() =>
                  setActiveLessonIndex((prev) => Math.min(COURSE_LESSONS.length - 1, prev + 1))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-[#141312] hover:bg-[#1C2A44] disabled:opacity-40 disabled:pointer-events-none rounded-sm transition-colors cursor-pointer"
              >
                <span>Next Lesson</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
