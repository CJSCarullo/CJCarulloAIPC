import coverEbook from '../assets/images/cover_ebook_quiet_os_1797233781789.jpg';
import type { EbookChapter, ProductSummary } from '../types/products';

export const EBOOK_SUMMARY: ProductSummary = {
  id: 'ebook',
  editionNumber: 'Edition 01',
  formatLabel: 'Digital eBook',
  title: 'The Quiet Operating System',
  subtitle: 'Calm Craft Across Camera, Photography, Drawing & Animation',
  description:
    'A five-chapter practitioner’s guide to building steady visual discipline across observational drawing, lens optics, frame-by-frame animation, and sound.',
  coverImage: coverEbook,
  coverAlt:
    'Deep lapis linen-bound hardcover edition of The Quiet Operating System on a pale limestone pedestal',
  metaLine: 'Digital eBook · 5 Chapters · 40 min read',
  unitCountLabel: '5 Chapters',
  estimatedTime: '40 min read',
  highlights: [
    'Loomis 8-head proportions, comparative measurement, and two-value shadow studies',
    'Exposure triangle stops (f/1.4–f/16) and 35mm / 50mm / 85mm portrait perspective',
    '24 fps cinema shutter cadence and traditional animation timing on ones vs. twos',
    'SMPTE ST 2046-1 safe zones, Murch’s Rule of Six, and LUFS audio headroom',
  ],
};

export const EBOOK_CHAPTERS: EbookChapter[] = [
  {
    id: 'ch-01',
    index: 'Chapter 01',
    title: 'Seeing in Values Before Color',
    subtitle: 'Why observational drawing and two-value shadow mapping anchor every visual medium',
    readTimeMinutes: 8,
    learningObjective:
      'Learn how Andrew Loomis’s 8-head proportional baseline, comparative sight-size checks, and two-value shadow grouping solve composition before you pick up a camera or animate a frame.',
    visualFigure: {
      id: 'loomis-diagram',
      caption:
        'Fig. 1 — Loomis 8-head vertical landmarks paired with binary two-value shadow separation at the terminator.',
    },
    leadParagraph:
      'Whether you are setting up a key light for a portrait shoot, sketching an architectural study in graphite, or blocking out keyframes for a short animation, beginners make the same mistake: they chase surface details and color before solving structure and light massing.',
    paragraphs: [
      'In classical figure drawing, Andrew Loomis established an eight-head proportional baseline where landmarks anchor predictably—the chin at one head, chest at two, navel at three, pelvis at four (marking the vertical midpoint), knees just above six, and soles at eight. Yet ideal rules only get you started; comparative measurement at arm’s length—measuring shoulder width in head units (roughly 2 to 2⅓ heads for broad shoulders) and dropping vertical plumb lines from the pit of the neck—captures the real subject in front of you.',
      'Once proportion holds, strip the scene down with a two-value shadow study. Squint until subtle halftones disappear and every surface falls cleanly into one of two families: Light (surfaces struck directly by the key source) or Shadow (core shadow, cast shadow, and reflected bounce inside the dark side). Never let a dark bounce inside the shadow become brighter than the dimmest tone on the light side.',
      'That exact discipline governs photography lighting and animation layout alike. If your scene reads clearly in two flat tones at thumbnail size, it will hold together on a full-frame sensor, on cotton paper, or at 24 frames per second.',
    ],
    pullQuote:
      'If a composition cannot explain its volume in two flat values—light and shadow—no lens filter or color grade will rescue it.',
    closingParagraphs: [
      'Before opening your camera bag or animation timeline, spend ten minutes blocking your scene in pencil or charcoal as a two-value thumbnail. You will immediately spot weak silhouettes and cluttered backgrounds before spending studio hours.',
    ],
    marginNotes: [
      {
        id: 'mn-1-1',
        number: 1,
        label: 'Loomis Landmarks',
        text: '1 Head = chin, 2 = chest, 3 = waist, 4 = pelvis midpoint, 6 = below kneecap, 8 = feet (real adults often measure ~7.5 heads).',
      },
      {
        id: 'mn-1-2',
        number: 2,
        label: 'Value Separation',
        text: 'Keep all reflected light inside the shadow family darker than the halftone turning toward the terminator.',
      },
    ],
    keyTakeaways: [
      'Use comparative measurement and plumb lines to verify real proportions before rendering details.',
      'Separate Light and Shadow families strictly at the terminator in both drawing and set lighting.',
      'Test key visual compositions as small two-value studies before committing to production.',
    ],
    recallPrompt: {
      question: 'Where does reflected bounce light on the shadow side of a face or sphere belong in a two-value study?',
      answer:
        'Inside the Shadow family—kept noticeably darker than any tone on the directly lit side so the light/shadow boundary stays unmistakable.',
    },
    connectedLinks: [
      { product: 'course', targetIndex: 0, label: 'Practice Loomis Proportions in Lesson 01' },
      { product: 'course', targetIndex: 1, label: 'Open Two-Value Lighting Lab in Lesson 02' },
      { product: 'workbook', targetIndex: 0, label: 'Define Light Plan in Blueprint Module 01' },
    ],
  },
  {
    id: 'ch-02',
    index: 'Chapter 02',
    title: 'Glass, Distance, and Stops of Light',
    subtitle: 'Understanding the exposure triangle and why focal length shapes portrait character',
    readTimeMinutes: 8,
    learningObjective:
      'Master full-stop aperture math (f/1.4 to f/16), see why working distance—not lens defects—causes portrait distortion, and match sRGB, Rec. 709, and Display P3 pipelines.',
    visualFigure: {
      id: 'aperture-stops',
      caption:
        'Fig. 2 — Full-stop aperture progression (each step halves light) alongside full-frame 36×24mm angles of view.',
    },
    leadParagraph:
      'A camera lens does more than record sharp pixels; it governs spatial intimacy and light economy. Knowing your stops intuitively frees you from staring at exposure meters during fleeting natural light.',
    paragraphs: [
      'Across the exposure triangle—Aperture, Shutter Speed, and ISO—every full "stop" represents an exact doubling or halving of light reaching the sensor. Along the standard full-stop aperture scale (f/1.4, f/2, f/2.8, f/4, f/5.6, f/8, f/11, f/16), closing down from f/2.8 to f/4 cuts light in half while deepening focus; opening from f/4 to f/2.8 doubles your light while narrowing depth of field.',
      'Just as vital is choosing focal length for human subjects. What photographers call "lens distortion" in tight portraits is mostly perspective distortion caused by camera-to-subject distance. Stepping inches away with a 35mm wide lens (~63.4° diagonal view on full frame) exaggerates the nose and chin relative to the ears; saving 35mm for environmental half-body or full-body frames preserves room context naturally.',
      'A 50mm lens (~46.8° diagonal view) approximates natural human perspective at comfortable conversation distance, while stepping back with an 85mm short telephoto (~28.6° diagonal view) flattens facial planes gracefully and isolates your subject from distracting backgrounds.',
    ],
    pullQuote:
      'Perspective lives in where you place your tripod, not merely in the focal length stamped on the barrel.',
    closingParagraphs: [
      'Pair your focal choice with a calibrated color pipeline—knowing whether your master delivers in sRGB (~35–36% of CIE 1931 visible color), Rec. 709 for cinema/HD video, or wide-gamut Display P3 (~53% of CIE 1931).',
    ],
    marginNotes: [
      {
        id: 'mn-2-1',
        number: 1,
        label: 'Full-Stop Scale',
        text: 'f/1.4 → f/2 → f/2.8 → f/4 → f/5.6 → f/8 → f/11 → f/16. Smaller f-number = wider iris = shallower focus.',
      },
      {
        id: 'mn-2-2',
        number: 2,
        label: 'Full-Frame Angles',
        text: '35mm (~63.4° diag) for context; 50mm (~46.8° diag) for natural eye; 85mm (~28.6° diag) for portraits.',
      },
    ],
    keyTakeaways: [
      'Think in full stops of light doubling or halving across aperture, shutter, and ISO.',
      'Match lens focal length to working distance—avoid tight headshots with a 35mm wide lens.',
      'Select sRGB, Rec. 709, or Display P3 intentionally before shooting or grading.',
    ],
    recallPrompt: {
      question:
        'If you stop down from f/2 to f/2.8 and want identical exposure brightness, what must happen to your shutter speed or ISO?',
      answer:
        'Since closing one full stop halves incoming light, either double shutter duration (e.g., 1/400s to 1/200s) or double ISO (e.g., ISO 100 to ISO 200).',
    },
    connectedLinks: [
      { product: 'course', targetIndex: 2, label: 'Test Exposure Triangle in Lesson 03' },
      { product: 'course', targetIndex: 3, label: 'Compare 35/50/85mm Lenses in Lesson 04' },
      { product: 'workbook', targetIndex: 2, label: 'Lock Lens & Color Specs in Blueprint' },
    ],
  },
  {
    id: 'ch-03',
    index: 'Chapter 03',
    title: 'Timing on Twos and the 180-Degree Shutter',
    subtitle: 'Bridging live-action camera motion with frame-by-frame drawn animation',
    readTimeMinutes: 8,
    learningObjective:
      'Connect live cinema shutter speed (1/48s–1/50s at 23.976 fps) with traditional 24 fps drawn animation timing on ones (24 drawings/sec) and twos (12 drawings/sec).',
    visualFigure: {
      id: 'timing-strip',
      caption:
        'Fig. 3 — 24 fps cinema strip comparing unique drawings per frame ("on ones") vs. two-frame holds ("on twos").',
    },
    leadParagraph:
      'Whether movement is captured by a cinema sensor or drawn frame by frame on paper or tablet, weight and believability come down to timing and spacing—not frame count alone.',
    paragraphs: [
      'In live-action cinematography, the 180-degree shutter rule links shutter duration to frame rate so motion blur feels organic to the human eye. Shooting at 23.976 fps (standard 24p cinema) calls for a 1/48 sec shutter speed—rounded to 1/50 sec on most mirrorless cameras. Shorter shutters like 1/250 sec strip away motion blur and turn gentle hand gestures nervous and staccato.',
      'In traditional animation, Frank Thomas and Ollie Johnston—two of Disney’s Nine Old Men—codified the 12 Principles of Animation in The Illusion of Life (1981), uniting squash and stretch, anticipation, follow-through, slow in/slow out, and timing. At 24 frames per second, animators rarely draw 24 unique frames ("on ones") for calm dialogue or character acting.',
      'Instead, animating "on twos"—holding each drawing for two film frames so the sequence uses 12 unique drawings per second—cuts drawing labor in half while giving lines a warm, tactile vitality, reserving "ones" strictly for whip-fast accents or camera pans.',
    ],
    pullQuote:
      'Animation is not the art of drawings that move, but the discipline of spacing stillness so weight appears between the frames.',
    closingParagraphs: [
      'Notice how live-action camera work and drawn animation reinforce each other: studying live video at 24 fps teaches an animator real anticipation and gravity, while animating on twos trains a filmmaker to respect every single frame of a cut.',
    ],
    marginNotes: [
      {
        id: 'mn-3-1',
        number: 1,
        label: '180° Shutter Rule',
        text: 'Shutter denominator ≈ 2 × frame rate. At 23.976 fps, target 1/48s (or 1/50s on digital cameras).',
      },
      {
        id: 'mn-3-2',
        number: 2,
        label: 'Ones vs. Twos',
        text: '24 fps on Ones = 24 drawings/sec. On Twos = 12 drawings/sec (each held 2 frames). On Threes = 8 drawings/sec.',
      },
    ],
    keyTakeaways: [
      'Maintain a 180-degree shutter (1/48s–1/50s at 24p) for natural live-action motion blur.',
      'Animate dialogue and nuanced acting on twos (12 drawings/sec at 24 fps) for organic poise.',
      'Reserve animating on ones for fast smears, snappy turns, and brisk camera pans.',
    ],
    recallPrompt: {
      question:
        'Why would a traditional animator switch briefly from animating "on twos" to "on ones" during a scene?',
      answer:
        'For very rapid motion (such as a fast turn, whip action, or camera pan) where holding a single drawing for two frames would visibly stutter.',
    },
    connectedLinks: [
      { product: 'course', targetIndex: 4, label: 'Play 24 fps Ones/Twos Lab in Lesson 05' },
      { product: 'workbook', targetIndex: 2, label: 'Set Frame Cadence in Blueprint Module 03' },
    ],
  },
  {
    id: 'ch-04',
    index: 'Chapter 04',
    title: 'The Cut, Safe Margins, and Acoustic Space',
    subtitle: 'Editing with Walter Murch’s Rule of Six and mastering sound for real screens',
    readTimeMinutes: 8,
    learningObjective:
      'Apply Walter Murch’s 6 weighted editing rules, protect motion titles inside SMPTE 90% Title Safe margins, and master audio cleanly to ITU-R BS.1770 LUFS ceilings.',
    visualFigure: {
      id: 'murch-lufs',
      caption:
        'Fig. 4 — Walter Murch’s Rule of Six weighting (sacrifice bottom-up) & ITU-R BS.1770 loudness standards.',
    },
    leadParagraph:
      'Once your drawings, photographs, and motion plates enter the timeline, technical discipline shifts to editing rhythm, typographic framing, and sound headroom.',
    paragraphs: [
      'When deciding where to place a cut, film editor Walter Murch outlined his Rule of Six in In the Blink of an Eye: Emotion (51%), Story (23%), Rhythm (10%), Eye-Trace (7%), Two-Dimensional Screen Planarity (5%), and Three-Dimensional Spatial Continuity (4%). Whenever you must compromise, sacrifice from the bottom up—never break emotional truth just to preserve mechanical room geography.',
      'If your film or animated sequence carries titles or credits, respect SMPTE ST 2046-1 safety boundaries for 16:9 HD/UHD frames: keep primary movement within 93% Action Safe and anchor all titles inside 90% Title Safe (1728x972 pixels inside a 1920x1080 frame).',
      'Finally, meter your finished audio with ITU-R BS.1770 integrated loudness rather than chasing 0 dBFS peaks: deliver -23.0 LUFS (-1.0 dBTP max) for EBU R128 European broadcast, -24.0 LKFS (-2.0 dBTP) for North American ATSC A/85, or around -14.0 LUFS (-1.0 to -2.0 dBTP) for web streaming so lossy codecs never clip.',
    ],
    pullQuote:
      'A quiet studio mix with generous true-peak headroom commands more authority than a loud timeline pushed into digital distortion.',
    closingParagraphs: [
      'Clean sound stems (Dialogue, Score, Ambience) alongside disciplined safe-area title framing turn student-grade reels into gallery-ready multimedia works.',
    ],
    marginNotes: [
      {
        id: 'mn-4-1',
        number: 1,
        label: 'Murch’s Rule of Six',
        text: 'Emotion (51%), Story (23%), Rhythm (10%), Eye-Trace (7%), 2D Planarity (5%), 3D Space (4%).',
      },
      {
        id: 'mn-4-2',
        number: 2,
        label: 'LUFS & True Peak',
        text: 'EBU R128: -23 LUFS / -1 dBTP. ATSC A/85: -24 LKFS / -2 dBTP. Streaming: ~-14 LUFS / -1 to -2 dBTP.',
      },
    ],
    keyTakeaways: [
      'Cut for Emotion and Story (74% combined) before worrying about minor 3D continuity shifts.',
      'Keep motion typography inside SMPTE 90% Title Safe boundaries on 16:9 timelines.',
      'Leave -1.0 to -2.0 dBTP true-peak headroom so AAC/Opus streaming compression stays clean.',
    ],
    recallPrompt: {
      question:
        'If a cut gives stronger emotion and cleaner rhythm, but slightly violates 3D spatial continuity across the room, what does Murch advise?',
      answer:
        'Make the cut—Emotion (51%) and Rhythm (10%) outrank 3D Spatial Continuity (4%), so you always sacrifice from the bottom of the list upward.',
    },
    connectedLinks: [
      { product: 'course', targetIndex: 5, label: 'Explore Rule of Six in Lesson 06' },
      { product: 'course', targetIndex: 6, label: 'Test Safe Zones in Lesson 07' },
      { product: 'course', targetIndex: 7, label: 'Compare LUFS Targets in Lesson 08' },
    ],
  },
  {
    id: 'ch-05',
    index: 'Chapter 05',
    title: 'A 90-Day Rhythm for the Solo Multimedia Artist',
    subtitle: 'Connecting sketching, photography, camera shoots, and animation without burnout',
    readTimeMinutes: 8,
    learningObjective:
      'Organize drawing studies, photography shoots, 24p motion capture, and final grading into a repeatable 3 × 30-day cycle you can run inside the Workbook.',
    visualFigure: {
      id: 'cycle-roadmap',
      caption:
        'Fig. 5 — 90-day multimedia production rhythm separating observation, capture/animation, and finishing.',
    },
    leadParagraph:
      'Working across drawing, photography, cinematography, and animation can easily scatter a solo creator across four unfinished folders. The antidote is sequencing your craft across deliberate ninety-day blocks.',
    paragraphs: [
      'Dedicate the first thirty days of a cycle to foundational observation: figure drawing studies, two-value shadow thumbnails, storyboards, and location light scouting. During this month, your camera and sketchbook solve composition before expensive shoot days or hours of animation cleanup begin.',
      'Use days thirty-one through sixty for primary capture and animation assembly—shooting controlled portrait and motion sequences with locked focal lengths and shutter angles, then blocking key poses and timing on twos.',
      'Reserve the final thirty days strictly for finishing: color matching across sRGB and Rec. 709, sound design and LUFS mastering, clean archival exports, and packaging your work for clients or exhibitions. Open Edition 02 (90-Day Solo Studio Blueprint) next to map your own project onto this exact cadence.',
    ],
    pullQuote:
      'Mastery across mediums does not come from doing four disciplines every afternoon; it comes from giving each stage its proper season.',
    closingParagraphs: [
      'Use this trilogy as one complete bench tool: keep these five principles beside your desk, execute your active commission inside the 90-Day Solo Studio Blueprint, and sharpen each technical skill inside Visual Systems & Editorial Craft.',
    ],
    marginNotes: [
      {
        id: 'mn-5-1',
        number: 1,
        label: '3 × 30-Day Cadence',
        text: 'Days 1–30: Drawing & Light Study. Days 31–60: Camera Shoot & Keyframes. Days 61–90: Grade, Sound Mix & Release.',
      },
    ],
    keyTakeaways: [
      'Separate observation/drawing, capture/animation, and color/sound finishing into distinct phases.',
      'Protect at least 20–25% of project time for grading, LUFS audio checks, and archival exports.',
      'Carry your next commission straight into Edition 02 (90-Day Solo Studio Blueprint).',
    ],
    recallPrompt: {
      question:
        'Why should Days 1–30 focus on sketches, storyboards, and lighting tests before shooting or animating final frames?',
      answer:
        'Fixing proportion, silhouette, and light issues on paper takes minutes instead of costing expensive re-shoots or wasted hours of animation ink clean-up.',
    },
    connectedLinks: [
      { product: 'workbook', targetIndex: 0, label: 'Open Edition 02: 90-Day Solo Studio Blueprint' },
      { product: 'course', targetIndex: 0, label: 'Start Edition 03: Visual Systems & Editorial Craft' },
    ],
  },
];
