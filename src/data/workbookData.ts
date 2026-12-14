import coverWorkbook from '../assets/images/cover_multimedia_workbook_1797238368446.jpg';
import type { ProductSummary, WorkbookModule, WorkbookState } from '../types/products';

export const WORKBOOK_SUMMARY: ProductSummary = {
  id: 'workbook',
  editionNumber: 'Edition 02',
  formatLabel: 'Interactive Workbook',
  title: '90-Day Solo Studio Blueprint',
  subtitle: 'Planning Camera, Photography, Drawing & Animation Commissions',
  description:
    'An interactive four-module workbook turning Edition 01 into real creative briefs, shoot & animation budgets, optical/LUFS spec sheets, and 90-day milestones.',
  coverImage: coverWorkbook,
  coverAlt:
    'Open lay-flat cotton-paper storyboard workbook with hand-drawn frames, charcoal pencils, and kneaded eraser on pale limestone',
  metaLine: 'Interactive Workbook · 4 Modules · Auto-Saved',
  unitCountLabel: '4 Modules',
  estimatedTime: '60 min workshop',
  highlights: [
    'Creative direction brief uniting observational drawing, photography, camera, and animation',
    'Interactive fee & studio-hour calculator for shoots, keyframe illustration, and editing',
    'Camera lens, 24p/twos cadence, Display P3/Rec. 709, and LUFS technical spec sheet',
    '30 / 60 / 90-day production checklist with instant Markdown & PDF export',
  ],
};

export const WORKBOOK_MODULES: WorkbookModule[] = [
  {
    id: 'wb-01',
    index: 'Module 01',
    title: 'Multimedia Concept & Light Architecture',
    objective:
      'Align your drawing studies, photography lighting, camera movement, and animation style under one clear visual thesis.',
    prompts: [
      {
        id: 'project_title_client',
        label: '1. Project / Commission & Primary Audience',
        guidance:
          'Name the portrait series, short documentary, illustrated campaign, or animated title project you are planning over the next 90 days.',
        placeholder:
          'e.g., Lukas Lindholm Studio — Ceramicist Portrait Series, 24p Workshop Film & Hand-Drawn Titles',
        exampleAnswer:
          'Lukas Lindholm — Stoneware & Ash Glaze Portrait Essay, 24p Film & Hand-Drawn Title Sequence',
      },
      {
        id: 'light_and_value_plan',
        label: '2. Two-Value & Lighting Plan',
        guidance:
          'Describe the key light direction, shadow mood, and contrast ratio before touching a camera or drawing board.',
        placeholder:
          'e.g., Single north-facing window key at 45°, keeping shadow side deep (4:1 ratio) with zero artificial fill.',
        exampleAnswer:
          'Single north-facing studio skylight at 45° camera-left; zero artificial strobes. Maintain a clean 4:1 key-to-shadow ratio so clay texture separates cleanly from dark kiln walls.',
        multiline: true,
      },
      {
        id: 'medium_responsibilities',
        label: '3. Role of Each Medium (Drawing / Photography / Camera / Animation)',
        guidance:
          'Assign each medium a specific creative job so illustrations, stills, and moving footage complement rather than duplicate each other.',
        placeholder:
          'e.g., Charcoal thumbnails plan framing; 85mm stills capture quiet portraits; 24p camera records wheel motion; 12fps drawn titles open each chapter.',
        exampleAnswer:
          'Drawing: 18 charcoal value studies & title lettering. Photography: 85mm f/2 portraits. Camera: 23.976 fps locked-off tripod plates. Animation: 12fps graphite boil transitions on twos.',
        multiline: true,
      },
      {
        id: 'formal_restraints',
        label: '4. Intentional Formal Restraints',
        guidance:
          'List lenses, color effects, camera moves, or audio habits you will deliberately exclude.',
        placeholder:
          'e.g., Prime lenses only (35mm & 85mm), locked tripod or handheld shoulder only—no gimbal sweeps, no synthetic risers.',
        exampleAnswer:
          'No wide-angle close-ups below 50mm on faces, no motorized slider moves, no electronic synth music—only wheel hum and natural room tone.',
        multiline: true,
      },
    ],
    connectedLinks: [
      { product: 'ebook', targetIndex: 0, label: 'Read eBook Ch. 01 (Two-Value Shadow Mapping)' },
      { product: 'course', targetIndex: 1, label: 'Practice Value Massing in Course Lesson 02' },
    ],
  },
  {
    id: 'wb-02',
    index: 'Module 02',
    title: 'Shoot, Illustration & Animation Budget Modeler',
    objective:
      'Price solo multimedia commissions sustainably by accounting for prep sketches, shoot days, animation drawing hours, and post-production finishing.',
    prompts: [
      {
        id: 'licensing_and_revisions',
        label: 'Usage Licensing, Print Rights & Cut Revision Boundaries',
        guidance:
          'Define usage duration, print/web rights, and revision gates (e.g., pencil storyboard sign-off before ink/animation, picture lock before color/mix).',
        placeholder:
          'e.g., Includes 2 storyboard rounds before animation cleanup, 2 cut reviews prior to color grade, and worldwide editorial/web licensing.',
        exampleAnswer:
          'Includes rough pencil animatic sign-off prior to ink clean-up, two fine-cut reviews prior to color grade, and worldwide editorial + exhibition usage.',
        multiline: true,
      },
    ],
    connectedLinks: [
      { product: 'ebook', targetIndex: 4, label: 'Read eBook Ch. 05 (90-Day Cadence & Finishing)' },
      { product: 'course', targetIndex: 4, label: 'Check Animation Labor Math in Lesson 05' },
    ],
  },
  {
    id: 'wb-03',
    index: 'Module 03',
    title: 'Camera, Frame Rate, Color & Sound Spec Sheet',
    objective:
      'Lock focal length, shutter/animation cadence, color gamut, and ITU-R BS.1770 audio targets before capture or keyframing begins.',
    prompts: [
      {
        id: 'technical_notes',
        label: 'Camera Body, Paper/Brush, Color Grade & Stem Notes',
        guidance:
          'Record exact glass, drawing stock or brush setup, LUT/color space conversions, and WAV stem delivery conventions.',
        placeholder:
          'e.g., 50mm f/1.4 & 85mm f/1.8 primes, 300gsm cold-press cotton for title art scanned at 600 DPI, Rec. 709 grade + 48kHz/24-bit audio stems.',
        exampleAnswer:
          '35mm f/1.4 & 85mm f/1.8 primes; 300gsm cotton rag drawings scanned at 600 DPI; graded in Rec. 709 Gamma 2.4 for gallery monitor + sRGB web stills; 48kHz/24-bit WAV stems.',
        multiline: true,
      },
    ],
    connectedLinks: [
      { product: 'ebook', targetIndex: 1, label: 'Read eBook Ch. 02 (Stops & Focal Perspective)' },
      { product: 'course', targetIndex: 2, label: 'Review Stops & Lenses in Course Lesson 03' },
      { product: 'course', targetIndex: 7, label: 'Verify LUFS Audio Targets in Course Lesson 08' },
    ],
  },
  {
    id: 'wb-04',
    index: 'Module 04',
    title: '90-Day Practice & Delivery Commitments',
    objective:
      'Break your commission or personal multimedia project into three concrete 30-day shipping stages.',
    prompts: [
      {
        id: 'days_1_30',
        label: 'Days 1–30: Observational Drawing, Lighting Tests & Storyboards',
        guidance: 'What sketches, value thumbnails, and lens/light tests will be finished by Day 30?',
        placeholder:
          'e.g., Complete 12 comparative figure/hand studies, two-value lighting tests, and full 24-panel storyboard.',
        exampleAnswer:
          'Complete 12 hand-and-wheel comparative drawings, north-light exposure tests at f/2.8, and a 24-panel storyboard.',
      },
      {
        id: 'days_31_60',
        label: 'Days 31–60: Photography Shoots, 24p Capture & Keyframe Animation',
        guidance: 'What photography selects, assembly edit, and rough animated sequences finish by Day 60?',
        placeholder:
          'e.g., Shoot 2-day studio photography + 24p footage, lock assembly cut, and animate rough titles on twos.',
        exampleAnswer:
          'Shoot 2-day pottery workshop session, select 30 portrait plates, lock 90s assembly cut, and rough animated titles on twos.',
      },
      {
        id: 'days_61_90',
        label: 'Days 61–90: Clean-Up, Color Grade, Sound Mix & Final Release',
        guidance: 'What graded stills, mastered film, and archival files ship by Day 90?',
        placeholder:
          'e.g., Complete clean-up animation, grade Rec. 709 & sRGB stills, master -14 LUFS audio, and publish monograph page.',
        exampleAnswer:
          'Ink animated overlays, finish Rec. 709 grade, master streaming mix to -14.0 LUFS (-1.2 dBTP), and archive ProRes + RAW plates.',
      },
    ],
    connectedLinks: [
      { product: 'ebook', targetIndex: 3, label: 'Read eBook Ch. 04 (Rule of Six & Safe Framing)' },
      { product: 'course', targetIndex: 6, label: 'Check 90% Title Safe in Course Lesson 07' },
    ],
  },
];

export const TECHNICAL_QA_CHECKLIST = [
  {
    id: 'qa-value',
    label: 'Key portrait & film frames pass a two-value silhouette check with clean light/shadow separation',
  },
  {
    id: 'qa-optics',
    label: 'Tight portrait frames shot at 50mm–85mm working distance without wide-angle perspective distortion',
  },
  {
    id: 'qa-timing',
    label: '24p live footage adheres to 180° shutter (1/48s–1/50s); drawn animation timed cleanly on twos/ones',
  },
  {
    id: 'qa-safe',
    label: 'Motion titles and drawn credits sit inside SMPTE 90% Title Safe bounds (1728x972 at 1080p)',
  },
  {
    id: 'qa-audio',
    label: 'Audio mastered to target (-14 LUFS streaming or -23 LUFS EBU R128) with max True Peak <= -1.0 dBTP',
  },
];

export const PRODUCTION_MILESTONES = [
  { id: 'ms-1', phase: 'Days 1–30', text: 'Two-value shadow thumbnails & comparative proportion studies completed' },
  { id: 'ms-2', phase: 'Days 1–30', text: '24-panel storyboard, lens plan, and natural/key light test signed off' },
  { id: 'ms-3', phase: 'Days 31–60', text: 'Portrait photography selects & 24p principle footage captured cleanly' },
  { id: 'ms-4', phase: 'Days 31–60', text: 'Picture lock edit (Rule of Six) & rough keyframe animation on twos approved' },
  { id: 'ms-5', phase: 'Days 61–90', text: 'Clean-up ink/color, Display P3 / Rec. 709 color grade, and LUFS audio pass verified' },
  { id: 'ms-6', phase: 'Days 61–90', text: 'Final stills, mastered film, and separated 48kHz/24-bit WAV stems archived' },
];

export const DEFAULT_WORKBOOK_STATE: WorkbookState = {
  responses: {},
  deliverables: [
    {
      id: 'del-1',
      name: 'Observational Storyboard & Illustrated Keyframes',
      unitFee: 2400,
      quantity: 1,
      studioHoursPerUnit: 20,
    },
    {
      id: 'del-2',
      name: 'Editorial Portrait & Studio Photography (25 Graded Plates)',
      unitFee: 3600,
      quantity: 1,
      studioHoursPerUnit: 22,
    },
    {
      id: 'del-3',
      name: '90s Short Film (24p Camera + 12fps Animated Titles)',
      unitFee: 6400,
      quantity: 1,
      studioHoursPerUnit: 46,
    },
    {
      id: 'del-4',
      name: 'Color Grade, Sound Mix (-14 LUFS) & Master Archive',
      unitFee: 2200,
      quantity: 1,
      studioHoursPerUnit: 16,
    },
  ],
  techSpecs: {
    focalLengthProfile: '85mm (Portrait Compression)',
    frameRateCadence: '23.976 fps Cinema (1/48s–1/50s Shutter)',
    colorPipeline: 'Display P3 (Wide Gamut D65)',
    audioStandard: 'Streaming (-14.0 LUFS / -1.0 dBTP)',
  },
  qaChecked: [],
  milestonesCompleted: [],
};

export const SAMPLE_WORKBOOK_STATE: WorkbookState = {
  responses: {
    project_title_client:
      'Lukas Lindholm — Stoneware & Ash Glaze Portrait Essay, 24p Film & Hand-Drawn Title Sequence',
    light_and_value_plan:
      'Single north-facing studio skylight at 45° camera-left; zero artificial strobes. Maintain a clean 4:1 key-to-shadow ratio so clay texture and hand gestures separate starkly from charcoal kiln walls.',
    medium_responsibilities:
      'Drawing: 18 charcoal value studies & hand-lettered chapter cards. Photography: 85mm f/2 portraits & 50mm table stills. Camera: 23.976 fps locked-off tripod plates of wheel throwing. Animation: 12fps graphite boil transitions on twos.',
    formal_restraints:
      'No wide-angle close-ups below 50mm on faces, no motorized slider moves, no electronic synth music—only wheel hum, stoneware scrape, and acoustic room tone.',
    licensing_and_revisions:
      'Includes rough pencil animatic sign-off prior to ink clean-up, two fine-cut reviews prior to color grade, and full exhibition + online editorial usage.',
    technical_notes:
      '35mm f/1.4 & 85mm f/1.8 primes on full-frame sensor; 300gsm cotton rag drawings scanned at 600 DPI; graded in Rec. 709 Gamma 2.4 for gallery monitor + sRGB web stills; 48kHz/24-bit WAV stems.',
    days_1_30:
      'Completed 12 hand-and-wheel comparative drawings, north-light exposure tests at f/2.8, and 24-panel storyboard.',
    days_31_60:
      'Two-day pottery workshop shoot wrapped; 30 portrait plates selected; 90s assembly cut locked and animated title frames roughed on twos.',
    days_61_90:
      'Inked animated overlays, finished Rec. 709 grade, mastered streaming mix to -14.0 LUFS (-1.2 dBTP), and archived ProRes + RAW plates.',
  },
  deliverables: [
    {
      id: 'del-1',
      name: 'Charcoal Storyboard & 12fps Hand-Drawn Title Art',
      unitFee: 2800,
      quantity: 1,
      studioHoursPerUnit: 24,
    },
    {
      id: 'del-2',
      name: '85mm Portrait & Still-Life Photography (30 Plates)',
      unitFee: 4000,
      quantity: 1,
      studioHoursPerUnit: 24,
    },
    {
      id: 'del-3',
      name: '90s Workshop Film (23.976 fps · 1/50s Shutter)',
      unitFee: 6800,
      quantity: 1,
      studioHoursPerUnit: 45,
    },
    {
      id: 'del-4',
      name: 'Rec. 709 Grade, Foley Mix (-14 LUFS) & Stems',
      unitFee: 2400,
      quantity: 1,
      studioHoursPerUnit: 17,
    },
  ],
  techSpecs: {
    focalLengthProfile: '85mm (Portrait Compression)',
    frameRateCadence: '23.976 fps Cinema (1/48s–1/50s Shutter)',
    colorPipeline: 'Rec. 709 (HD Cinema / Broadcast)',
    audioStandard: 'Streaming (-14.0 LUFS / -1.0 dBTP)',
  },
  qaChecked: ['qa-value', 'qa-optics', 'qa-timing', 'qa-safe'],
  milestonesCompleted: ['ms-1', 'ms-2', 'ms-3', 'ms-4'],
};
