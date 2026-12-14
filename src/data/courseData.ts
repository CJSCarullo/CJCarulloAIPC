import coverCourse from '../assets/images/cover_multimedia_course_1797238371196.jpg';
import type { CourseLesson, ProductSummary } from '../types/products';

export const COURSE_SUMMARY: ProductSummary = {
  id: 'course',
  editionNumber: 'Edition 03',
  formatLabel: 'Self-Paced Course',
  title: 'Visual Systems & Editorial Craft',
  subtitle: 'Drawing, Photography, Camera Optics, Animation & Sound',
  description:
    'An eight-lesson studio curriculum putting Edition 01 and Edition 02 into practice with interactive exposure, value, animation timing, safe-zone, and loudness labs.',
  coverImage: coverCourse,
  coverAlt:
    'Matte charcoal archival slipcase box set beside 35mm film contact sheets, animation frame exposure charts, and grayscale value strips on stone',
  metaLine: 'Self-Paced Course · 4 Modules · 8 Lessons',
  unitCountLabel: '8 Lessons',
  estimatedTime: '2.5 hrs curriculum',
  highlights: [
    'Interactive two-value shadow & lighting contrast lab for drawing and set lighting',
    'Live full-stop aperture & depth-of-field exposure calculator (f/1.4 to f/16)',
    '24 fps animation timing lab comparing movement on ones, twos, and threes',
    'SMPTE 16:9 safe-zone framing & ITU-R BS.1770 LUFS audio target comparators',
  ],
};

export const COURSE_LESSONS: CourseLesson[] = [
  {
    id: 'lesson-01',
    moduleIndex: 'Module 01',
    moduleTitle: 'Observational Drawing & Light Massing',
    lessonNumber: '01',
    title: 'Loomis Proportions & Comparative Sight-Size',
    durationMinutes: 18,
    summary:
      'Construct grounded human figures and spatial compositions using Andrew Loomis’s eight-head landmarks and pencil comparative measurement.',
    sections: [
      {
        heading: 'The 8-Head Baseline & Real Variation',
        body: [
          'Andrew Loomis organized the standing adult figure into eight vertical head units: 1 head to the chin, 2 to the chest line, 3 to the waist/navel, 4 to the pelvic midpoint, 6 just below the kneecap, and 8 at the soles of the feet. Real adults commonly measure closer to 7.5 heads, so treat 8 heads as an orientation map rather than a rigid mold.',
        ],
      },
      {
        heading: 'Checking Angles & Plumb Lines at Arm’s Length',
        body: [
          'Before shading anything, lock your arm straight out with a pencil, close one eye, and measure how many head units wide the shoulders span (typically 2 to 2⅓ heads for broad shoulders). Drop imaginary vertical plumb lines from the pit of the neck to see where weight rests over the supporting foot.',
        ],
      },
    ],
    visualLab: 'loomis-proportions',
    assignmentPrompt:
      'Click each landmark in the Loomis Proportion Explorer below, then draw three 5-minute standing gesture studies using head-unit ticks and vertical plumb lines.',
    quiz: {
      question:
        'In Andrew Loomis’s eight-head standing figure canon, which landmark sits at the exact vertical halfway point (4 heads down)?',
      options: [
        'The navel / waist line',
        'The pelvic / hip region',
        'The mid-thigh',
      ],
      correctIndex: 1,
      explanation:
        'At 4 heads down, the pelvic region marks the vertical midpoint of an 8-head standing figure.',
    },
    connectedLinks: [
      { product: 'ebook', targetIndex: 0, label: 'eBook Ch. 01: Seeing in Values' },
      { product: 'workbook', targetIndex: 3, label: 'Blueprint Module 04: Days 1–30 Drawing Plan' },
    ],
  },
  {
    id: 'lesson-02',
    moduleIndex: 'Module 01',
    moduleTitle: 'Observational Drawing & Light Massing',
    lessonNumber: '02',
    title: 'Two-Value Shadow Mapping for Drawing & Lighting',
    durationMinutes: 19,
    summary:
      'Group every tone into Light or Shadow families at the terminator so drawings, portrait lighting setups, and animated keyframes read clearly.',
    sections: [
      {
        heading: 'The Rule of Two-Value Separation',
        body: [
          'A two-value study strips away surface texture and midtones, leaving only two flat buckets: Value 1 (everything hit directly by the light source) and Value 2 (the entire shadow family—core shadow, reflected bounce, and cast shadow).',
          'Whether shading charcoal on cotton paper or positioning a single softbox beside a portrait subject, keeping the brightest reflected light inside the shadow darker than the softest halftone on the lit side creates immediate three-dimensional volume.',
        ],
      },
    ],
    visualLab: 'value-study',
    assignmentPrompt:
      'Use the Two-Value & Lighting Ratio Lab below to test how shadow density and key separation transform form legibility.',
    quiz: {
      question:
        'In a strict two-value shadow study, where does reflected bounce light on the dark side of a form belong?',
      options: [
        'Inside the Light value family, brighter than the lit halftones',
        'Grouped cleanly inside the Shadow value family',
        'Erased completely to pure white paper',
      ],
      correctIndex: 1,
      explanation:
        'Grouping reflected light inside the Shadow family preserves the clear boundary (terminator) that explains 3D form.',
    },
    connectedLinks: [
      { product: 'ebook', targetIndex: 0, label: 'eBook Ch. 01: Value Before Color' },
      { product: 'workbook', targetIndex: 0, label: 'Blueprint Module 01: Lighting Signature' },
    ],
  },
  {
    id: 'lesson-03',
    moduleIndex: 'Module 02',
    moduleTitle: 'Camera Optics, Exposure & Portraiture',
    lessonNumber: '03',
    title: 'The Exposure Triangle & Full-Stop Aperture Math',
    durationMinutes: 20,
    summary:
      'Control light doubling, shutter motion, and depth of field across the standard full-stop aperture scale without guesswork.',
    sections: [
      {
        heading: 'Doubling & Halving Across Full Stops',
        body: [
          'Aperture, Shutter Speed, and ISO trade light in uniform "stops"—each full stop doubles or halves exposure. Along the standard full-stop aperture scale (f/1.4, f/2, f/2.8, f/4, f/5.6, f/8, f/11, f/16), smaller f-numbers mean wider physical lens openings letting in more light with shallower background blur.',
          'Stepping from f/2.8 to f/4 cuts incoming light in half, so keeping identical exposure requires doubling shutter duration (e.g., 1/200s to 1/100s) or doubling ISO (e.g., ISO 200 to ISO 400).',
        ],
      },
    ],
    visualLab: 'exposure-stops',
    assignmentPrompt:
      'Step through the Exposure Triangle Lab below across f/1.4–f/16 and ISO 100–800 to observe how shutter speed compensates automatically.',
    quiz: {
      question:
        'If you close your lens aperture down by one full stop from f/2.8 to f/4, how much light reaches the sensor?',
      options: [
        'Twice as much light (double)',
        'Half as much light (1 stop darker)',
        'One-quarter as much light (2 stops darker)',
      ],
      correctIndex: 1,
      explanation:
        'Each full stop up the f-number scale (f/2.8 → f/4) halves the light hitting the sensor.',
    },
    connectedLinks: [
      { product: 'ebook', targetIndex: 1, label: 'eBook Ch. 02: Glass & Stops of Light' },
      { product: 'workbook', targetIndex: 2, label: 'Blueprint Module 03: Camera Specs' },
    ],
  },
  {
    id: 'lesson-04',
    moduleIndex: 'Module 02',
    moduleTitle: 'Camera Optics, Exposure & Portraiture',
    lessonNumber: '04',
    title: 'Focal Length & Portrait Perspective (35mm, 50mm, 85mm)',
    durationMinutes: 17,
    summary:
      'Choose 35mm, 50mm, or 85mm optics intentionally based on working distance, environmental context, and facial plane compression.',
    sections: [
      {
        heading: 'Perspective Comes from Distance',
        body: [
          'Stepping close to a subject’s face with a 35mm lens (~63.4° diagonal view on full frame) causes the nose and forehead to loom disproportionately large relative to the ears—not because the glass is defective, but because the camera sits too close. Use 35mm for environmental half-body and full-body portraits that weave studio surroundings into the frame.',
          'A 50mm prime (~46.8° diagonal view) renders roughly natural human perspective at comfortable conversation distance, while stepping back with an 85mm telephoto (~28.6° diagonal view) compresses facial proportions gently and isolates the subject.',
        ],
      },
    ],
    visualLab: 'focal-perspective',
    assignmentPrompt:
      'Switch between 35mm, 50mm, and 85mm in the Focal Perspective Lab below, then photograph one subject at identical head-and-shoulders framing across two lenses to compare.',
    quiz: {
      question:
        'What primarily causes facial "wide-angle distortion" when taking a tight headshot with a 35mm lens?',
      options: [
        'The glass bends light toward the sensor edges only on portraits',
        'Standing physically too close to the subject to fill the frame',
        'Shooting at ISO 400 instead of ISO 100',
      ],
      correctIndex: 1,
      explanation:
        'Perspective distortion is governed by camera-to-subject working distance; stepping back with a longer focal length like 85mm compresses planes naturally.',
    },
    connectedLinks: [
      { product: 'ebook', targetIndex: 1, label: 'eBook Ch. 02: 35mm vs 50mm vs 85mm' },
      { product: 'workbook', targetIndex: 2, label: 'Blueprint Module 03: Focal Length Profile' },
    ],
  },
  {
    id: 'lesson-05',
    moduleIndex: 'Module 03',
    moduleTitle: 'Frame-by-Frame Animation & Motion Physics',
    lessonNumber: '05',
    title: 'The 12 Principles & Timing on Ones vs. Twos at 24 fps',
    durationMinutes: 20,
    summary:
      'Apply Frank Thomas and Ollie Johnston’s timing discipline—choosing 24 drawings/sec ("ones") or 12 drawings/sec ("twos") inside a 24 fps timeline.',
    sections: [
      {
        heading: 'Codified in The Illusion of Life (1981)',
        body: [
          'Frank Thomas and Ollie Johnston’s 1981 classic The Illusion of Life formalized Disney’s 12 Principles—among them Squash and Stretch, Anticipation, Slow In and Slow Out, Arcs, Follow-Through, and Timing. Timing governs weight: a bowling ball snaps down cleanly with tight spacing at the apex and wide spacing near impact, while a balloon floats on even spacing.',
        ],
      },
      {
        heading: 'Animating on Twos at 24 fps',
        body: [
          'Standard cinema projects at 24 frames per second. Drawing 24 unique images per second ("on ones") is reserved for swift action, camera pans, or smears. Most character acting and hand-drawn title animation runs "on twos"—holding each drawing for 2 frames (12 unique drawings/sec)—delivering fluid motion with half the ink workload and unmistakable hand-drawn warmth.',
        ],
      },
    ],
    visualLab: 'animation-timing',
    assignmentPrompt:
      'Test the 24 fps Animation Timing Lab below comparing Ones (24 drawings/s), Twos (12 drawings/s), and Threes (8 drawings/s) on a bouncing arc.',
    quiz: {
      question:
        'When animating "on twos" at a standard 24 fps cinema frame rate, how many unique drawings do you produce for one second of animation?',
      options: ['48 drawings', '24 drawings', '12 drawings'],
      correctIndex: 2,
      explanation:
        'On twos means each unique drawing is held for 2 frames—yielding 12 unique drawings per second at 24 fps.',
    },
    connectedLinks: [
      { product: 'ebook', targetIndex: 2, label: 'eBook Ch. 03: Timing on Twos' },
      { product: 'workbook', targetIndex: 2, label: 'Blueprint Module 03: Frame Cadence' },
    ],
  },
  {
    id: 'lesson-06',
    moduleIndex: 'Module 03',
    moduleTitle: 'Frame-by-Frame Animation & Motion Physics',
    lessonNumber: '06',
    title: '180-Degree Shutter & Walter Murch’s Rule of Six',
    durationMinutes: 18,
    summary:
      'Pair 23.976 fps natural motion blur (1/48s–1/50s shutter) with Walter Murch’s weighted hierarchy for deciding every cut.',
    sections: [
      {
        heading: 'Natural Motion Blur on Camera',
        body: [
          'At 23.976 fps cinema cadence, the 180-degree shutter rule sets exposure to 1/48 sec (or 1/50 sec on mirrorless bodies). That half-frame exposure blurs fast fingertips and turning wheels just enough to bridge adjacent frames naturally.',
        ],
      },
      {
        heading: 'Murch’s Rule of Six in the Edit Suite',
        body: [
          'In In the Blink of an Eye, Walter Murch prioritizes six cut criteria: Emotion (51%), Story (23%), Rhythm (10%), Eye-Trace (7%), 2D Planarity (5%), and 3D Spatial Continuity (4%). Whenever two priorities clash, sacrifice from the bottom up.',
        ],
      },
    ],
    visualLab: 'rule-of-six',
    assignmentPrompt:
      'Click through all six Rule of Six weights below and examine a recent cut where breaking 3D continuity would improve emotion or eye-trace.',
    quiz: {
      question:
        'Following the 180-degree shutter rule at 23.976 fps, which shutter speed gives organic cinematic motion blur?',
      options: ['1/48 sec (or 1/50 sec)', '1/24 sec', '1/400 sec'],
      correctIndex: 0,
      explanation:
        'Doubling 23.976 fps gives ~48—making 1/48s (rounded to 1/50s) the standard 180-degree shutter setting.',
    },
    connectedLinks: [
      { product: 'ebook', targetIndex: 3, label: 'eBook Ch. 04: The Cut & Safe Framing' },
      { product: 'workbook', targetIndex: 3, label: 'Blueprint Module 04: Picture Lock Gate' },
    ],
  },
  {
    id: 'lesson-07',
    moduleIndex: 'Module 04',
    moduleTitle: 'Framing, Color Pipelines & Sound Finishing',
    lessonNumber: '07',
    title: 'SMPTE ST 2046-1 Safe Zones & Color Gamut Continuity',
    durationMinutes: 18,
    summary:
      'Protect motion graphics and hand-lettered titles inside 16:9 safe margins while mapping between sRGB, Rec. 709, and Display P3.',
    sections: [
      {
        heading: 'Modern 16:9 Title & Action Safe Bounds',
        body: [
          'Under SMPTE ST 2046-1 and EBU R 95 for HD (1920x1080) and UHD (3840x2160), Action Safe covers the central 93% (leaving a 3.5% margin) and Title Safe covers the central 90% (leaving a 5% margin—96px left/right and 54px top/bottom in 1080p).',
        ],
      },
      {
        heading: 'sRGB / Rec. 709 vs. Display P3',
        body: [
          'On the CIE 1931 diagram, sRGB and Rec. 709 share the same primaries (~35–36% of visible color) with slightly different transfer curves, whereas Display P3 covers ~53% using DCI-P3 primaries and a D65 white point. Tag color profiles consistently across stills, animation plates, and graded video.',
        ],
      },
    ],
    visualLab: 'safe-zones',
    assignmentPrompt:
      'Toggle the 93% Action Safe, 90% Title Safe, and 12-column editorial grid overlays in the 16:9 Frame Lab below.',
    quiz: {
      question:
        'On a 1920x1080 HD frame, what pixel dimensions correspond to the 90% SMPTE ST 2046-1 Title Safe boundary?',
      options: ['1728 x 972 pixels (5% margin on all sides)', '1920 x 1080 pixels', '1280 x 720 pixels'],
      correctIndex: 0,
      explanation:
        '90% of 1920x1080 equals 1728x972 pixels, leaving 96px horizontal and 54px vertical borders.',
    },
    connectedLinks: [
      { product: 'ebook', targetIndex: 1, label: 'eBook Ch. 02: Color & Light' },
      { product: 'workbook', targetIndex: 2, label: 'Blueprint Module 03: Color Pipeline' },
    ],
  },
  {
    id: 'lesson-08',
    moduleIndex: 'Module 04',
    moduleTitle: 'Framing, Color Pipelines & Sound Finishing',
    lessonNumber: '08',
    title: 'Audio Loudness Standards (LUFS) & Archival Delivery',
    durationMinutes: 18,
    summary:
      'Finish multimedia reels cleanly to ITU-R BS.1770 loudness standards (EBU R128, ATSC A/85, Streaming) and package separated WAV stems.',
    sections: [
      {
        heading: 'Integrated Loudness & True Peak Headroom',
        body: [
          'Always meter final dialogue, foley, and score with ITU-R BS.1770 integrated LUFS alongside True Peak (dBTP) to catch hidden inter-sample peaks before lossy streaming encoders create distortion.',
          'Deliver -23.0 LUFS (-1.0 dBTP max) for EBU R128 European broadcast, -24.0 LKFS (-2.0 dBTP max) for US ATSC A/85 broadcast, or ~-14.0 LUFS (-1.0 to -2.0 dBTP) for web streaming alongside separated 48kHz/24-bit WAV stems.',
        ],
      },
    ],
    visualLab: 'lufs-meter',
    assignmentPrompt:
      'Compare the three loudness standards below, then export your completed 90-Day Solo Studio Blueprint and Course Notes as your project archive.',
    quiz: {
      question:
        'Why do streaming services recommend capping True Peak at -1.0 to -2.0 dBTP even when normalizing around -14 LUFS?',
      options: [
        'To prevent inter-sample peak clipping when lossy codecs like AAC or Opus transcode the audio',
        'To reduce the video frame rate from 24 fps to 12 fps',
        'Because WAV files cannot exceed -2.0 dBFS',
      ],
      correctIndex: 0,
      explanation:
        'True-peak headroom absorbs inter-sample overshoots generated during lossy AAC/Opus/Vorbis encoding.',
    },
    connectedLinks: [
      { product: 'ebook', targetIndex: 3, label: 'eBook Ch. 04: Acoustic Headroom' },
      { product: 'workbook', targetIndex: 3, label: 'Blueprint Module 04: Final QA Checklist' },
    ],
  },
];
