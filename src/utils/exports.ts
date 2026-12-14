import { COURSE_LESSONS, COURSE_SUMMARY } from '../data/courseData';
import { EBOOK_CHAPTERS, EBOOK_SUMMARY } from '../data/ebookData';
import {
  PRODUCTION_MILESTONES,
  TECHNICAL_QA_CHECKLIST,
  WORKBOOK_MODULES,
  WORKBOOK_SUMMARY,
} from '../data/workbookData';
import type { UserProgress, WorkbookState } from '../types/products';

export function downloadMarkdownFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function generateEbookMarkdown(): string {
  const lines: string[] = [
    `# ${EBOOK_SUMMARY.title}`,
    `### ${EBOOK_SUMMARY.subtitle}`,
    ``,
    `${EBOOK_SUMMARY.description}`,
    ``,
    `---`,
    ``,
  ];

  for (const ch of EBOOK_CHAPTERS) {
    lines.push(`## ${ch.index}: ${ch.title}`);
    lines.push(`*${ch.subtitle}* (${ch.readTimeMinutes} min read)`);
    lines.push(``);
    lines.push(ch.leadParagraph);
    lines.push(``);
    for (const p of ch.paragraphs) {
      lines.push(p);
      lines.push(``);
    }
    lines.push(`> "${ch.pullQuote}"`);
    lines.push(``);
    for (const cp of ch.closingParagraphs) {
      lines.push(cp);
      lines.push(``);
    }
    if (ch.marginNotes.length > 0) {
      lines.push(`**Archival Notes**`);
      for (const note of ch.marginNotes) {
        lines.push(`- [${note.number}] **${note.label}**: ${note.text}`);
      }
      lines.push(``);
    }
    lines.push(`**Key Takeaways**`);
    for (const tk of ch.keyTakeaways) {
      lines.push(`- ${tk}`);
    }
    lines.push(``);
    lines.push(`---`);
    lines.push(``);
  }

  return lines.join('\n');
}

export function generateWorkbookMarkdown(workbook: WorkbookState): string {
  const totalFee = workbook.deliverables.reduce((sum, item) => sum + item.unitFee * item.quantity, 0);
  const totalHours = workbook.deliverables.reduce(
    (sum, item) => sum + item.studioHoursPerUnit * item.quantity,
    0,
  );
  const effectiveRate = totalHours > 0 ? Math.round(totalFee / totalHours) : 0;

  const lines: string[] = [
    `# ${WORKBOOK_SUMMARY.title}`,
    `### ${WORKBOOK_SUMMARY.subtitle}`,
    ``,
    `---`,
    ``,
  ];

  for (const mod of WORKBOOK_MODULES) {
    lines.push(`## ${mod.index}: ${mod.title}`);
    lines.push(`*Objective: ${mod.objective}*`);
    lines.push(``);

    for (const prompt of mod.prompts) {
      const answer = workbook.responses[prompt.id]?.trim();
      lines.push(`### ${prompt.label}`);
      lines.push(answer ? answer : `_(Not yet completed)_`);
      lines.push(``);
    }

    if (mod.id === 'wb-02') {
      lines.push(`### Multimedia Production Budget`);
      lines.push(`| Deliverable | Unit Fee | Qty | Studio Hours | Line Total |`);
      lines.push(`| --- | ---: | ---: | ---: | ---: |`);
      for (const item of workbook.deliverables) {
        const sub = item.unitFee * item.quantity;
        lines.push(
          `| ${item.name} | $${item.unitFee.toLocaleString()} | ${item.quantity} | ${item.studioHoursPerUnit}h | $${sub.toLocaleString()} |`,
        );
      }
      lines.push(``);
      lines.push(`- **Total Commission Fee**: $${totalFee.toLocaleString()}`);
      lines.push(`- **Total Estimated Studio Hours**: ${totalHours.toFixed(1)} hrs`);
      lines.push(`- **Effective Studio Rate**: $${effectiveRate.toLocaleString()}/hr`);
      lines.push(``);
    }

    if (mod.id === 'wb-03') {
      lines.push(`### Camera, Animation, Color & Sound Spec Sheet`);
      lines.push(`- **Primary Lens / Focal Profile**: ${workbook.techSpecs.focalLengthProfile}`);
      lines.push(`- **Motion & Animation Cadence**: ${workbook.techSpecs.frameRateCadence}`);
      lines.push(`- **Color Pipeline**: ${workbook.techSpecs.colorPipeline}`);
      lines.push(`- **Audio Loudness Target**: ${workbook.techSpecs.audioStandard}`);
      lines.push(``);
      lines.push(`**Pre-Delivery Technical QA Checklist**`);
      for (const item of TECHNICAL_QA_CHECKLIST) {
        const checked = workbook.qaChecked.includes(item.id);
        lines.push(`- [${checked ? 'x' : ' '}] ${item.label}`);
      }
      lines.push(``);
    }

    if (mod.id === 'wb-04') {
      lines.push(`### 90-Day Practice & Delivery Milestones`);
      for (const ms of PRODUCTION_MILESTONES) {
        const done = workbook.milestonesCompleted.includes(ms.id);
        lines.push(`- [${done ? 'x' : ' '}] **${ms.phase}**: ${ms.text}`);
      }
      lines.push(``);
    }

    lines.push(`---`);
    lines.push(``);
  }

  return lines.join('\n');
}

export function generateCourseMarkdown(progress: UserProgress): string {
  const lines: string[] = [
    `# ${COURSE_SUMMARY.title}`,
    `### ${COURSE_SUMMARY.subtitle}`,
    ``,
    `${COURSE_SUMMARY.description}`,
    ``,
    `---`,
    ``,
  ];

  for (const lesson of COURSE_LESSONS) {
    const completed = progress.courseCompletedLessons.includes(lesson.id);
    const notes = progress.courseAssignmentNotes[lesson.id]?.trim();
    lines.push(
      `## ${lesson.moduleIndex} · Lesson ${lesson.lessonNumber}: ${lesson.title} ${completed ? '(Completed)' : ''}`,
    );
    lines.push(`*${lesson.moduleTitle} · ${lesson.durationMinutes} min*`);
    lines.push(``);
    lines.push(lesson.summary);
    lines.push(``);

    for (const sec of lesson.sections) {
      lines.push(`### ${sec.heading}`);
      for (const p of sec.body) {
        lines.push(p);
        lines.push(``);
      }
    }

    lines.push(`**Studio Assignment**: ${lesson.assignmentPrompt}`);
    lines.push(`**Your Notes**: ${notes ? notes : '_(No notes recorded yet)_'}`);
    lines.push(``);
    lines.push(`**Knowledge Check**: ${lesson.quiz.question}`);
    lines.push(`Answer: ${lesson.quiz.options[lesson.quiz.correctIndex]}`);
    lines.push(`Explanation: ${lesson.quiz.explanation}`);
    lines.push(``);
    lines.push(`---`);
    lines.push(``);
  }

  return lines.join('\n');
}
