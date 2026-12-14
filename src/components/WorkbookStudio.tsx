import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Download,
  Eye,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DEFAULT_WORKBOOK_STATE,
  PRODUCTION_MILESTONES,
  SAMPLE_WORKBOOK_STATE,
  TECHNICAL_QA_CHECKLIST,
  WORKBOOK_MODULES,
  WORKBOOK_SUMMARY,
} from '../data/workbookData';
import type {
  DeliverableLineItem,
  ProductFormat,
  TechnicalSpecSheet,
  WorkbookState,
} from '../types/products';

interface WorkbookStudioProps {
  workbook: WorkbookState;
  initialIndex?: number;
  onChangeWorkbook: (next: WorkbookState) => void;
  onExportMarkdown: () => void;
  onNavigateToSection: (product: ProductFormat, targetIndex: number) => void;
  onBackToCatalog: () => void;
}

export default function WorkbookStudio({
  workbook,
  initialIndex = 0,
  onChangeWorkbook,
  onExportMarkdown,
  onNavigateToSection,
  onBackToCatalog,
}: WorkbookStudioProps) {
  const [activeModuleIndex, setActiveModuleIndex] = useState(initialIndex);
  const [confirmClear, setConfirmClear] = useState(false);
  const [openExamples, setOpenExamples] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveModuleIndex(initialIndex);
  }, [initialIndex]);

  const activeModule = WORKBOOK_MODULES[activeModuleIndex] ?? WORKBOOK_MODULES[0];

  const totalPrompts = WORKBOOK_MODULES.reduce((acc, mod) => acc + mod.prompts.length, 0);
  const answeredPrompts = Object.values(workbook.responses).filter(
    (v) => v.trim().length > 0,
  ).length;
  const pct = Math.round((answeredPrompts / totalPrompts) * 100);

  const toggleExample = (promptId: string) => {
    setOpenExamples((prev) => ({
      ...prev,
      [promptId]: !prev[promptId],
    }));
  };

  const updateResponse = (promptId: string, value: string) => {
    onChangeWorkbook({
      ...workbook,
      responses: {
        ...workbook.responses,
        [promptId]: value,
      },
    });
  };

  const updateDeliverable = (
    id: string,
    field: keyof DeliverableLineItem,
    rawValue: string,
  ) => {
    const nextDeliverables = workbook.deliverables.map((item) => {
      if (item.id !== id) return item;
      if (field === 'name') {
        return { ...item, name: rawValue };
      }
      const num = Math.max(0, Number(rawValue) || 0);
      return { ...item, [field]: num };
    });
    onChangeWorkbook({ ...workbook, deliverables: nextDeliverables });
  };

  const updateTechSpec = <K extends keyof TechnicalSpecSheet>(
    field: K,
    value: TechnicalSpecSheet[K],
  ) => {
    onChangeWorkbook({
      ...workbook,
      techSpecs: {
        ...workbook.techSpecs,
        [field]: value,
      },
    });
  };

  const toggleQaCheck = (id: string) => {
    const exists = workbook.qaChecked.includes(id);
    const next = exists
      ? workbook.qaChecked.filter((item) => item !== id)
      : [...workbook.qaChecked, id];
    onChangeWorkbook({ ...workbook, qaChecked: next });
  };

  const toggleMilestone = (id: string) => {
    const exists = workbook.milestonesCompleted.includes(id);
    const next = exists
      ? workbook.milestonesCompleted.filter((item) => item !== id)
      : [...workbook.milestonesCompleted, id];
    onChangeWorkbook({ ...workbook, milestonesCompleted: next });
  };

  const totalCommissionFee = workbook.deliverables.reduce(
    (sum, item) => sum + item.unitFee * item.quantity,
    0,
  );
  const totalStudioHours = workbook.deliverables.reduce(
    (sum, item) => sum + item.studioHoursPerUnit * item.quantity,
    0,
  );
  const effectiveStudioRate =
    totalStudioHours > 0 ? Math.round(totalCommissionFee / totalStudioHours) : 0;

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 lg:py-14">
      {/* Top Workbook Bar */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-stone-200">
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
            <span className="font-mono tabular-nums">{WORKBOOK_SUMMARY.editionNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{WORKBOOK_SUMMARY.formatLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {answeredPrompts} of {totalPrompts} prompts completed · Saved locally
            </span>
          </div>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-normal text-[#141312]">
            {WORKBOOK_SUMMARY.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              onChangeWorkbook(SAMPLE_WORKBOOK_STATE);
              setConfirmClear(false);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141312] bg-[#F3F1EC] hover:bg-[#E8E4DC] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Load Sample Studio</span>
          </button>

          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#57534E] hover:text-[#141312] bg-[#FAF9F7] border border-stone-200 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Entries</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5 bg-[#F3F1EC] px-2.5 py-1 rounded-sm border border-stone-300">
              <span className="text-xs text-[#44403C]">Reset all?</span>
              <button
                type="button"
                onClick={() => {
                  onChangeWorkbook(DEFAULT_WORKBOOK_STATE);
                  setConfirmClear(false);
                }}
                className="px-2 py-1 text-xs font-medium text-white bg-[#141312] rounded-sm cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-2 py-1 text-xs font-medium text-[#57534E] hover:text-[#141312] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onExportMarkdown}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1C2A44] hover:bg-[#141E33] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Plan (.md)</span>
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

      {/* Main Split Layout */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Module Rail */}
        <aside className="no-print lg:col-span-3">
          <div className="lg:sticky lg:top-8 space-y-1">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A] mb-3 px-3">
              Workbook Modules
            </p>
            {WORKBOOK_MODULES.map((mod, idx) => {
              const active = idx === activeModuleIndex;
              const modFilled = mod.prompts.filter(
                (p) => (workbook.responses[p.id] ?? '').trim().length > 0,
              ).length;

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModuleIndex(idx)}
                  className={`w-full text-left px-3.5 py-3 rounded-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F3F1EC] text-[#141312]'
                      : 'text-[#57534E] hover:bg-[#F3F1EC]/60 hover:text-[#141312]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-[#78736A]">
                    <span className="font-mono tabular-nums">{mod.index}</span>
                    <span className="font-mono tabular-nums">
                      {modFilled}/{mod.prompts.length}
                    </span>
                  </div>
                  <p
                    className={`mt-0.5 text-sm leading-snug ${
                      active ? 'font-semibold text-[#141312]' : 'font-medium'
                    }`}
                  >
                    {mod.title}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Module Workspace */}
        <div className="lg:col-span-9 max-w-4xl">
          <header className="pb-6 border-b border-stone-200">
            <p className="font-mono text-xs text-[#78736A] tabular-nums">{activeModule.index}</p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-normal text-[#141312]">
              {activeModule.title}
            </h2>
            <p className="mt-2 text-sm text-[#57534E] leading-relaxed">{activeModule.objective}</p>
          </header>

          {/* Module 02 Interactive Budget Modeler */}
          {activeModule.id === 'wb-02' && (
            <section className="mt-8 pb-8 border-b border-stone-200">
              <div className="mb-5">
                <h3 className="font-serif text-2xl font-normal text-[#141312]">
                  Shoot, Illustration &amp; Animation Fee Calculator
                </h3>
                <p className="mt-1 text-sm text-[#57534E]">
                  Estimate storyboards, photography shoots, camera packages, drawn animation, and
                  finishing hours together.
                </p>
              </div>

              <div className="overflow-x-auto border border-stone-200 rounded-sm bg-white">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#F3F1EC]/70 text-xs font-medium text-[#57534E]">
                      <th className="py-3 px-4">Multimedia Deliverable</th>
                      <th className="py-3 px-4">Fee ($)</th>
                      <th className="py-3 px-4">Qty</th>
                      <th className="py-3 px-4">Hours / Unit</th>
                      <th className="py-3 px-4 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 text-sm">
                    {workbook.deliverables.map((item) => {
                      const subtotal = item.unitFee * item.quantity;
                      return (
                        <tr key={item.id}>
                          <td className="py-3 px-4">
                            <input
                              type="text"
                              value={item.name}
                              onChange={(e) => updateDeliverable(item.id, 'name', e.target.value)}
                              className="w-full min-w-[200px] px-2.5 py-1.5 text-sm bg-[#FAF9F7] border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44]"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              min={0}
                              value={item.unitFee}
                              onChange={(e) =>
                                updateDeliverable(item.id, 'unitFee', e.target.value)
                              }
                              className="w-24 px-2.5 py-1.5 text-sm font-mono tabular-nums bg-[#FAF9F7] border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44]"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              min={0}
                              value={item.quantity}
                              onChange={(e) =>
                                updateDeliverable(item.id, 'quantity', e.target.value)
                              }
                              className="w-16 px-2.5 py-1.5 text-sm font-mono tabular-nums bg-[#FAF9F7] border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44]"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              min={0}
                              step="0.5"
                              value={item.studioHoursPerUnit}
                              onChange={(e) =>
                                updateDeliverable(
                                  item.id,
                                  'studioHoursPerUnit',
                                  e.target.value,
                                )
                              }
                              className="w-20 px-2.5 py-1.5 text-sm font-mono tabular-nums bg-[#FAF9F7] border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44]"
                            />
                          </td>
                          <td className="py-3 px-4 text-right font-mono font-medium text-[#141312] tabular-nums">
                            ${subtotal.toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-[#F3F1EC] rounded-sm">
                  <p className="text-xs text-[#78736A]">Total Commission Fee</p>
                  <p className="mt-1 font-mono text-2xl font-medium text-[#141312] tabular-nums">
                    ${totalCommissionFee.toLocaleString()}
                  </p>
                </div>
                <div className="p-4 bg-[#F3F1EC] rounded-sm">
                  <p className="text-xs text-[#78736A]">Estimated Studio Hours</p>
                  <p className="mt-1 font-mono text-2xl font-medium text-[#141312] tabular-nums">
                    {totalStudioHours.toFixed(1)} hrs
                  </p>
                </div>
                <div className="p-4 bg-[#F3F1EC] rounded-sm">
                  <p className="text-xs text-[#78736A]">Blended Studio Rate</p>
                  <p className="mt-1 font-mono text-2xl font-medium text-[#1C2A44] tabular-nums">
                    ${effectiveStudioRate.toLocaleString()}/hr
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Module 03 Interactive Camera, Animation, Color & Sound Spec Sheet */}
          {activeModule.id === 'wb-03' && (
            <section className="mt-8 pb-8 border-b border-stone-200 space-y-8">
              <div>
                <h3 className="font-serif text-2xl font-normal text-[#141312] mb-4">
                  Camera, Animation, Color &amp; Sound Spec Sheet
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-4 bg-[#F3F1EC] rounded-sm space-y-2">
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#78736A]">
                      Primary Lens / Portrait Perspective
                    </label>
                    <select
                      value={workbook.techSpecs.focalLengthProfile}
                      onChange={(e) =>
                        updateTechSpec(
                          'focalLengthProfile',
                          e.target.value as TechnicalSpecSheet['focalLengthProfile'],
                        )
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44]"
                    >
                      <option value="35mm (Environmental & Documentary)">
                        35mm (Environmental &amp; Documentary)
                      </option>
                      <option value="50mm (Natural Eye Perspective)">
                        50mm (Natural Eye Perspective)
                      </option>
                      <option value="85mm (Portrait Compression)">
                        85mm (Portrait Compression)
                      </option>
                    </select>
                  </div>

                  <div className="p-4 bg-[#F3F1EC] rounded-sm space-y-2">
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#78736A]">
                      Motion &amp; Animation Timing Cadence
                    </label>
                    <select
                      value={workbook.techSpecs.frameRateCadence}
                      onChange={(e) =>
                        updateTechSpec(
                          'frameRateCadence',
                          e.target.value as TechnicalSpecSheet['frameRateCadence'],
                        )
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44]"
                    >
                      <option value="23.976 fps Cinema (1/48s–1/50s Shutter)">
                        23.976 fps Cinema (1/48s–1/50s Shutter)
                      </option>
                      <option value="24 fps Animation on Twos (12 Drawings/sec)">
                        24 fps Animation on Twos (12 Drawings/sec)
                      </option>
                      <option value="24 fps Animation on Ones (24 Drawings/sec)">
                        24 fps Animation on Ones (24 Drawings/sec)
                      </option>
                    </select>
                  </div>

                  <div className="p-4 bg-[#F3F1EC] rounded-sm space-y-2">
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#78736A]">
                      Color Space Pipeline
                    </label>
                    <select
                      value={workbook.techSpecs.colorPipeline}
                      onChange={(e) =>
                        updateTechSpec(
                          'colorPipeline',
                          e.target.value as TechnicalSpecSheet['colorPipeline'],
                        )
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44]"
                    >
                      <option value="sRGB (Web / IEC 61966-2-1)">
                        sRGB (Web / IEC 61966-2-1 · ~35% CIE 1931)
                      </option>
                      <option value="Display P3 (Wide Gamut D65)">
                        Display P3 (Wide Gamut D65 · ~53% CIE 1931)
                      </option>
                      <option value="Rec. 709 (HD Cinema / Broadcast)">
                        Rec. 709 (HD Cinema / Broadcast · Gamma 2.4)
                      </option>
                    </select>
                  </div>

                  <div className="p-4 bg-[#F3F1EC] rounded-sm space-y-2">
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#78736A]">
                      Audio Loudness Standard (ITU-R BS.1770)
                    </label>
                    <select
                      value={workbook.techSpecs.audioStandard}
                      onChange={(e) =>
                        updateTechSpec(
                          'audioStandard',
                          e.target.value as TechnicalSpecSheet['audioStandard'],
                        )
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44]"
                    >
                      <option value="Streaming (-14.0 LUFS / -1.0 dBTP)">
                        Streaming (-14.0 LUFS / -1.0 dBTP)
                      </option>
                      <option value="EBU R128 (-23.0 LUFS / -1.0 dBTP)">
                        EBU R128 (-23.0 LUFS / -1.0 dBTP)
                      </option>
                      <option value="ATSC A/85 (-24.0 LKFS / -2.0 dBTP)">
                        ATSC A/85 (-24.0 LKFS / -2.0 dBTP)
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-normal text-[#141312] mb-3">
                  Technical Pre-Flight Checklist
                </h3>
                <div className="space-y-2.5">
                  {TECHNICAL_QA_CHECKLIST.map((item) => {
                    const checked = workbook.qaChecked.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleQaCheck(item.id)}
                        className="w-full text-left flex items-start gap-3 p-3.5 rounded-sm border border-stone-200 bg-white hover:bg-[#F3F1EC]/50 transition-colors cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-xs flex items-center justify-center border shrink-0 ${
                            checked
                              ? 'bg-[#1C2A44] border-[#1C2A44] text-white'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span
                          className={`text-sm ${
                            checked ? 'text-[#78736A] line-through' : 'text-[#141312]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Guided Prompts with Optional Example Peek */}
          <section className="mt-8 space-y-6">
            {activeModule.prompts.map((prompt) => {
              const showExample = Boolean(openExamples[prompt.id]);
              return (
                <div key={prompt.id} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor={`prompt-${prompt.id}`}
                      className="block text-sm font-semibold text-[#141312]"
                    >
                      {prompt.label}
                    </label>
                    <button
                      type="button"
                      onClick={() => toggleExample(prompt.id)}
                      className="no-print inline-flex items-center gap-1 text-xs font-medium text-[#1C2A44] hover:underline cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{showExample ? 'Hide Example' : 'See Studio Example'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-[#57534E]">{prompt.guidance}</p>

                  {showExample && (
                    <div className="no-print p-3 bg-[#F3F1EC] border border-stone-200 rounded-sm text-xs text-[#44403C] leading-relaxed">
                      <span className="font-mono uppercase tracking-wider text-[10px] text-[#78736A] block mb-1">
                        Example Entry
                      </span>
                      {prompt.exampleAnswer}
                    </div>
                  )}

                  {prompt.multiline ? (
                    <textarea
                      id={`prompt-${prompt.id}`}
                      rows={3}
                      value={workbook.responses[prompt.id] ?? ''}
                      onChange={(e) => updateResponse(prompt.id, e.target.value)}
                      placeholder={prompt.placeholder}
                      className="w-full px-4 py-3 text-sm text-[#141312] bg-white border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44] leading-relaxed"
                    />
                  ) : (
                    <input
                      id={`prompt-${prompt.id}`}
                      type="text"
                      value={workbook.responses[prompt.id] ?? ''}
                      onChange={(e) => updateResponse(prompt.id, e.target.value)}
                      placeholder={prompt.placeholder}
                      className="w-full px-4 py-3 text-sm text-[#141312] bg-white border border-stone-200 rounded-sm focus:outline-none focus:border-[#1C2A44]"
                    />
                  )}
                </div>
              );
            })}
          </section>

          {/* Module 04 Milestones */}
          {activeModule.id === 'wb-04' && (
            <section className="mt-10 pt-8 border-t border-stone-200">
              <h3 className="font-serif text-2xl font-normal text-[#141312]">
                90-Day Shipping Milestones
              </h3>
              <p className="mt-1 text-sm text-[#57534E] mb-4">
                Check off each milestone as sketches, shoots, animated frames, and masters finish.
              </p>
              <div className="space-y-2.5">
                {PRODUCTION_MILESTONES.map((ms) => {
                  const done = workbook.milestonesCompleted.includes(ms.id);
                  return (
                    <button
                      key={ms.id}
                      type="button"
                      onClick={() => toggleMilestone(ms.id)}
                      className="w-full text-left flex items-start gap-3 p-3.5 rounded-sm border border-stone-200 bg-white hover:bg-[#F3F1EC]/50 transition-colors cursor-pointer"
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded-xs flex items-center justify-center border shrink-0 ${
                          done
                            ? 'bg-[#1C2A44] border-[#1C2A44] text-white'
                            : 'border-stone-300 bg-white'
                        }`}
                      >
                        {done && <Check className="w-3 h-3" />}
                      </span>
                      <div className="text-sm">
                        <span className="font-mono text-xs text-[#78736A] mr-2">{ms.phase}</span>
                        <span className={done ? 'text-[#78736A] line-through' : 'text-[#141312]'}>
                          {ms.text}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Cross-Edition Links */}
          {activeModule.connectedLinks.length > 0 && (
            <section className="no-print mt-10 pt-6 border-t border-stone-200">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#78736A] mb-3">
                Related eBook &amp; Course Sections
              </p>
              <div className="flex flex-wrap gap-3">
                {activeModule.connectedLinks.map((link) => (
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

          {/* Module Next/Prev Navigation */}
          <div className="no-print mt-8 pt-6 border-t border-stone-200 flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={activeModuleIndex === 0}
              onClick={() => setActiveModuleIndex((prev) => Math.max(0, prev - 1))}
              className="px-4 py-2.5 text-sm font-medium text-[#141312] bg-[#F3F1EC] hover:bg-[#E8E4DC] disabled:opacity-40 disabled:pointer-events-none rounded-sm transition-colors cursor-pointer"
            >
              Previous Module
            </button>
            <button
              type="button"
              disabled={activeModuleIndex === WORKBOOK_MODULES.length - 1}
              onClick={() =>
                setActiveModuleIndex((prev) => Math.min(WORKBOOK_MODULES.length - 1, prev + 1))
              }
              className="px-4 py-2.5 text-sm font-medium text-white bg-[#141312] hover:bg-[#1C2A44] disabled:opacity-40 disabled:pointer-events-none rounded-sm transition-colors cursor-pointer"
            >
              Next Module
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
