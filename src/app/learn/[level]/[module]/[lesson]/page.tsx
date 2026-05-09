import { AppShell } from "@/components/layout/AppShell";
import { levels } from "@/data/levels";
import { modules } from "@/data/modules";
import { lessonContent } from "@/data/lesson-content";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ChevronLeft, Clock, CheckCircle2, BookOpen, AlertCircle, Info, Lightbulb } from "lucide-react";

function renderLine(line: string, key: number) {
  const html = line
    .replace(/\*\*(.*?)\*\*/g, "<strong class='text-white font-semibold'>$1</strong>")
    .replace(/`(.*?)`/g, "<code class='bg-slate-800 text-cyan-300 px-1.5 py-0.5 rounded text-xs font-mono'>$1</code>")
    .replace(/\*(.*?)\*/g, "<em class='text-slate-300 italic'>$1</em>");
  return <p key={key} className="text-sm text-slate-300 leading-relaxed my-1.5" dangerouslySetInnerHTML={{ __html: html }} />;
}

function renderContent(md: string) {
  const lines = md.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("#### ")) {
      elements.push(<h4 key={i} className="text-base font-semibold text-cyan-300 mt-5 mb-2">{line.slice(5)}</h4>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={i} className="text-lg font-bold text-white mt-6 mb-3 flex items-center gap-2"><span className="w-1 h-5 bg-cyan-500 rounded-full inline-block"/>{line.slice(4)}</h3>);
    } else if (line.startsWith("## ")) {
      elements.push(<h2 key={i} className="text-xl font-bold text-white mt-8 mb-3 pb-2 border-b border-slate-800">{line.slice(3)}</h2>);
    } else if (line.startsWith(":::info")) {
      const content: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith(":::")) { content.push(lines[i]); i++; }
      elements.push(
        <div key={i} className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 my-4 flex gap-3">
          <Info className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-200 leading-relaxed">{content.join(" ")}</div>
        </div>
      );
    } else if (line.startsWith(":::warning")) {
      const content: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith(":::")) { content.push(lines[i]); i++; }
      elements.push(
        <div key={i} className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4 my-4 flex gap-3">
          <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-yellow-200 leading-relaxed">{content.join(" ")}</div>
        </div>
      );
    } else if (line.startsWith(":::tip")) {
      const content: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith(":::")) { content.push(lines[i]); i++; }
      elements.push(
        <div key={i} className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 my-4 flex gap-3">
          <Lightbulb className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-green-200 leading-relaxed">{content.join(" ")}</div>
        </div>
      );
    } else if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) { codeLines.push(lines[i]); i++; }
      elements.push(
        <div key={i} className="my-4">
          {lang && <div className="text-xs text-slate-500 font-mono bg-slate-900 border border-slate-700 border-b-0 rounded-t-lg px-3 py-1.5">{lang}</div>}
          <pre className={`bg-slate-950 border border-slate-700 ${lang ? "rounded-b-lg rounded-tr-lg" : "rounded-lg"} p-4 overflow-x-auto text-xs font-mono text-cyan-300 leading-relaxed`}>
            {codeLines.join("\n")}
          </pre>
        </div>
      );
    } else if (line.startsWith("| ")) {
      const tableLines: string[] = [line];
      while (i + 1 < lines.length && lines[i + 1].startsWith("|")) { i++; tableLines.push(lines[i]); }
      const rows = tableLines.filter(l => !l.match(/^\|[-\s|]+\|$/));
      elements.push(
        <div key={i} className="overflow-x-auto my-4 rounded-xl border border-slate-700">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {rows.map((row, ri) => {
                const cells = row.split("|").filter(c => c.trim());
                return (
                  <tr key={ri} className={`border-b border-slate-800 last:border-0 ${ri === 0 ? "bg-slate-800" : "hover:bg-slate-800/30"}`}>
                    {cells.map((cell, ci) => ri === 0
                      ? <th key={ci} className="px-4 py-2.5 text-left text-slate-200 font-semibold text-xs">{cell.trim()}</th>
                      : <td key={ci} className="px-4 py-2.5 text-slate-400 text-xs" dangerouslySetInnerHTML={{ __html: cell.trim().replace(/\*\*(.*?)\*\*/g, "<strong class='text-white'>$1</strong>") }} />
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    } else if (line.match(/^\d+\. /)) {
      const items: string[] = [line];
      while (i + 1 < lines.length && lines[i + 1].match(/^\d+\. /)) { i++; items.push(lines[i]); }
      elements.push(
        <ol key={i} className="space-y-2 my-3 ml-1">
          {items.map((item, j) => {
            const text = item.replace(/^\d+\. /, "");
            const html = text.replace(/\*\*(.*?)\*\*/g, "<strong class='text-white font-semibold'>$1</strong>").replace(/`(.*?)`/g, "<code class='bg-slate-800 text-cyan-300 px-1 py-0.5 rounded text-xs font-mono'>$1</code>");
            return (
              <li key={j} className="flex gap-3 text-sm text-slate-300">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs flex items-center justify-center font-bold mt-0.5">{j + 1}</span>
                <span dangerouslySetInnerHTML={{ __html: html }} />
              </li>
            );
          })}
        </ol>
      );
    } else if (line.startsWith("- ")) {
      const items: string[] = [line];
      while (i + 1 < lines.length && lines[i + 1].startsWith("- ")) { i++; items.push(lines[i]); }
      elements.push(
        <ul key={i} className="space-y-1.5 my-3 ml-1">
          {items.map((item, j) => {
            const html = item.slice(2).replace(/\*\*(.*?)\*\*/g, "<strong class='text-white font-semibold'>$1</strong>").replace(/`(.*?)`/g, "<code class='bg-slate-800 text-cyan-300 px-1 py-0.5 rounded text-xs font-mono'>$1</code>");
            return (
              <li key={j} className="flex gap-2.5 text-sm text-slate-300">
                <span className="text-cyan-500 mt-1.5 flex-shrink-0 text-xs">▸</span>
                <span dangerouslySetInnerHTML={{ __html: html }} />
              </li>
            );
          })}
        </ul>
      );
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={i} className="border-l-4 border-cyan-500/50 pl-4 py-1 my-3 bg-cyan-500/5 rounded-r-xl">
          <p className="text-sm text-cyan-200 italic leading-relaxed">{line.slice(2)}</p>
        </blockquote>
      );
    } else if (line.trim()) {
      elements.push(renderLine(line, i));
    } else {
      elements.push(<div key={i} className="h-2" />);
    }
    i++;
  }
  return elements;
}

export default async function LessonPage({ params }: { params: Promise<{ level: string; module: string; lesson: string }> }) {
  const { level: levelSlug, module: moduleSlug, lesson: lessonSlug } = await params;

  const level = levels.find(l => l.slug === levelSlug);
  if (!level) notFound();

  const mod = modules.find(m => m.slug === moduleSlug && m.levelId === level.id);
  if (!mod) notFound();

  const lessonIndex = mod.lessons.findIndex(l => l.slug === lessonSlug);
  if (lessonIndex === -1) notFound();

  const lesson = mod.lessons[lessonIndex];
  const prevLesson = mod.lessons[lessonIndex - 1] ?? null;
  const nextLesson = mod.lessons[lessonIndex + 1] ?? null;

  const content = lessonContent[lessonSlug] ?? `## ${lesson.title}\n\nKonten untuk pelajaran ini sedang dalam pengembangan.\n\n:::info\nMateri akan segera tersedia. Silakan lanjutkan ke pelajaran berikutnya.\n:::`;

  return (
    <AppShell>
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-6 flex-wrap">
        <Link href="/learn" className="hover:text-slate-300">Learn</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href={`/learn/${levelSlug}`} className="hover:text-slate-300">{level.title}</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href={`/learn/${levelSlug}/${moduleSlug}`} className="hover:text-slate-300">{mod.title}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-300 truncate max-w-xs">{lesson.title}</span>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* TOC Sidebar */}
        <div className="lg:col-span-1 order-2 lg:order-1">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sticky top-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Modul ini</p>
            <div className="space-y-0.5">
              {mod.lessons.map((l, li) => (
                <Link
                  key={l.id}
                  href={`/learn/${levelSlug}/${moduleSlug}/${l.slug}`}
                  className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors ${l.slug === lessonSlug ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 font-medium ${l.slug === lessonSlug ? "bg-cyan-500 text-slate-950" : "border border-slate-700 text-slate-600"}`}>{li + 1}</span>
                  <span className="leading-snug">{l.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Main lesson content */}
        <div className="lg:col-span-3 order-1 lg:order-2">
          {/* Lesson header */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-5">
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Pelajaran {lessonIndex + 1} dari {mod.lessons.length}</span>
              <span>·</span>
              <Clock className="w-3.5 h-3.5" />
              <span>{lesson.durationMinutes} menit</span>
              {lesson.hasInlineQuiz && (
                <><span>·</span><span className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-1.5 py-0.5 rounded text-xs">Termasuk Quiz</span></>
              )}
            </div>
            <h1 className="text-2xl font-bold text-white">{lesson.title}</h1>
          </div>

          {/* Content */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-5">
            {renderContent(content)}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-4">
            {prevLesson ? (
              <Link href={`/learn/${levelSlug}/${moduleSlug}/${prevLesson.slug}`}
                className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl px-4 py-3 transition-all group flex-1 max-w-xs">
                <ChevronLeft className="w-4 h-4 text-slate-500 group-hover:text-white" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Sebelumnya</p>
                  <p className="text-sm font-medium text-slate-300 group-hover:text-white truncate">{prevLesson.title}</p>
                </div>
              </Link>
            ) : <div />}

            <Link href={`/learn/${levelSlug}/${moduleSlug}`}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-400 hover:text-white text-xs px-3 py-2 rounded-lg transition-colors">
              <CheckCircle2 className="w-3.5 h-3.5" /> Selesai
            </Link>

            {nextLesson ? (
              <Link href={`/learn/${levelSlug}/${moduleSlug}/${nextLesson.slug}`}
                className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-xl px-4 py-3 transition-all group flex-1 max-w-xs justify-end text-right">
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Selanjutnya</p>
                  <p className="text-sm font-medium text-slate-300 group-hover:text-cyan-300 truncate">{nextLesson.title}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 flex-shrink-0" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
