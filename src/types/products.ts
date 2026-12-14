export type ProductFormat = 'ebook' | 'workbook' | 'course';

export interface CrossLinkRef {
  product: ProductFormat;
  targetIndex: number;
  label: string;
}

export interface ProductSummary {
  id: ProductFormat;
  editionNumber: string;
  formatLabel: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  metaLine: string;
  unitCountLabel: string;
  estimatedTime: string;
  highlights: string[];
}

export interface EbookMarginNote {
  id: string;
  number: number;
  label: string;
  text: string;
}

export interface EbookChapter {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
  learningObjective: string;
  visualFigure: {
    id: 'loomis-diagram' | 'aperture-stops' | 'timing-strip' | 'murch-lufs' | 'cycle-roadmap';
    caption: string;
  };
  leadParagraph: string;
  paragraphs: string[];
  pullQuote: string;
  closingParagraphs: string[];
  marginNotes: EbookMarginNote[];
  keyTakeaways: string[];
  recallPrompt: {
    question: string;
    answer: string;
  };
  connectedLinks: CrossLinkRef[];
}

export interface WorkbookPrompt {
  id: string;
  label: string;
  guidance: string;
  placeholder: string;
  exampleAnswer: string;
  multiline?: boolean;
}

export interface WorkbookModule {
  id: string;
  index: string;
  title: string;
  objective: string;
  prompts: WorkbookPrompt[];
  connectedLinks: CrossLinkRef[];
}

export interface DeliverableLineItem {
  id: string;
  name: string;
  unitFee: number;
  quantity: number;
  studioHoursPerUnit: number;
}

export interface TechnicalSpecSheet {
  focalLengthProfile:
    | '35mm (Environmental & Documentary)'
    | '50mm (Natural Eye Perspective)'
    | '85mm (Portrait Compression)';
  frameRateCadence:
    | '23.976 fps Cinema (1/48s–1/50s Shutter)'
    | '24 fps Animation on Twos (12 Drawings/sec)'
    | '24 fps Animation on Ones (24 Drawings/sec)';
  colorPipeline:
    | 'sRGB (Web / IEC 61966-2-1)'
    | 'Display P3 (Wide Gamut D65)'
    | 'Rec. 709 (HD Cinema / Broadcast)';
  audioStandard:
    | 'Streaming (-14.0 LUFS / -1.0 dBTP)'
    | 'EBU R128 (-23.0 LUFS / -1.0 dBTP)'
    | 'ATSC A/85 (-24.0 LKFS / -2.0 dBTP)';
}

export interface WorkbookState {
  responses: Record<string, string>;
  deliverables: DeliverableLineItem[];
  techSpecs: TechnicalSpecSheet;
  qaChecked: string[];
  milestonesCompleted: string[];
}

export interface CourseQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseLesson {
  id: string;
  moduleIndex: string;
  moduleTitle: string;
  lessonNumber: string;
  title: string;
  durationMinutes: number;
  summary: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  visualLab?:
    | 'loomis-proportions'
    | 'value-study'
    | 'exposure-stops'
    | 'focal-perspective'
    | 'animation-timing'
    | 'rule-of-six'
    | 'safe-zones'
    | 'lufs-meter';
  assignmentPrompt: string;
  quiz: CourseQuiz;
  connectedLinks: CrossLinkRef[];
}

export interface UserProgress {
  ebookCompletedChapters: string[];
  ebookBookmarks: string[];
  workbook: WorkbookState;
  courseCompletedLessons: string[];
  courseQuizAnswers: Record<string, number>;
  courseAssignmentNotes: Record<string, string>;
}
