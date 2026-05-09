import { AppShell } from "@/components/layout/AppShell";
import { caseStudies } from "@/data/case-studies";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Calendar, Building2, AlertTriangle, BookOpen } from "lucide-react";

const severityMap = {
  critical: "bg-red-500/20 text-red-300 border-red-500/30",
  high: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  medium: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
};

function renderMarkdown(text: string) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("## ")) {
      elements.push(<h2 key={i} className="text-xl font-bold text-white mt-6 mb-3">{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={i} className="text-lg font-semibold text-white mt-4 mb-2">{line.slice(4)}</h3>);
    } else if (line.startsWith("- ")) {
      const items = [line];
      while (i + 1 < lines.length && lines[i + 1].startsWith("- ")) {
        i++;
        items.push(lines[i]);
      }
      elements.push(
        <ul key={i} className="space-y-1 my-2">
          {items.map((item, j) => <li key={j} className="flex items-start gap-2 text-sm text-slate-300"><span className="text-cyan-400 mt-1 flex-shrink-0">•</span>{item.slice(2)}</li>)}
        </ul>
      );
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={i} className="border-l-4 border-cyan-500/50 pl-4 py-1 my-3 bg-cyan-500/5 rounded-r-lg">
          <p className="text-sm text-cyan-200 italic">{line.slice(2)}</p>
        </blockquote>
      );
    } else if (line.startsWith("```")) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre key={i} className="bg-slate-950 border border-slate-800 rounded-lg p-4 my-3 overflow-x-auto text-xs font-mono text-cyan-300">
          {codeLines.join("\n")}
        </pre>
      );
    } else if (line.startsWith("| ")) {
      const tableLines = [line];
      while (i + 1 < lines.length && lines[i + 1].startsWith("| ")) {
        i++;
        tableLines.push(lines[i]);
      }
      const rows = tableLines.filter((l) => !l.match(/^\|[-| ]+\|$/));
      elements.push(
        <div key={i} className="overflow-x-auto my-3">
          <table className="w-full text-sm border-collapse">
            {rows.map((row, ri) => {
              const cells = row.split("|").filter((c) => c.trim());
              return (
                <tr key={ri} className={`border-b border-slate-800 ${ri === 0 ? "bg-slate-800/50" : "hover:bg-slate-800/20"}`}>
                  {cells.map((cell, ci) => ri === 0
                    ? <th key={ci} className="px-3 py-2 text-left text-slate-300 font-semibold">{cell.trim()}</th>
                    : <td key={ci} className="px-3 py-2 text-slate-400">{cell.trim()}</td>
                  )}
                </tr>
              );
            })}
          </table>
        </div>
      );
    } else if (line.startsWith("**") && line.endsWith("**")) {
      elements.push(<p key={i} className="font-bold text-white my-1">{line.slice(2, -2)}</p>);
    } else if (line.trim()) {
      const formatted = line
        .replace(/\*\*(.*?)\*\*/g, "<strong class='text-white font-semibold'>$1</strong>")
        .replace(/`(.*?)`/g, "<code class='bg-slate-800 text-cyan-300 px-1 py-0.5 rounded text-xs'>$1</code>");
      elements.push(
        <p key={i} className="text-sm text-slate-300 leading-relaxed my-1" dangerouslySetInnerHTML={{ __html: formatted }} />
      );
    }
    i++;
  }
  return elements;
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  const related = caseStudies.filter((c) => c.id !== cs.id).slice(0, 3);

  return (
    <AppShell>
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/case-studies" className="hover:text-slate-300">Case Studies</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-300">{cs.title}</span>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Main content */}
        <div className="lg:col-span-3">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-7">
            {/* Header */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${severityMap[cs.severity]}`}>
                {cs.severity.toUpperCase()}
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-500 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-full">
                <Calendar className="w-3 h-3" />{cs.year}
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-500 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-full">
                <Building2 className="w-3 h-3" />{cs.sector}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-white mb-3">{cs.title}</h1>
            <p className="text-slate-400 mb-6 leading-relaxed">{cs.summary}</p>

            <div className="flex flex-wrap gap-1.5 mb-6 pb-6 border-b border-slate-800">
              {cs.tags.map((tag) => (
                <span key={tag} className="text-xs bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            {/* Body */}
            <div className="space-y-1">
              {renderMarkdown(cs.body)}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Alert */}
          <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 flex gap-3">
            <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-red-300 leading-relaxed">
              Case study ini berisi detail teknis insiden nyata untuk tujuan pembelajaran defensif.
            </p>
          </div>

          {/* Related */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              Case Studies Lainnya
            </h3>
            <div className="space-y-2">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/case-studies/${r.slug}`}
                  className="flex items-start gap-2 p-2 rounded-lg hover:bg-slate-800 transition-colors group"
                >
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${r.severity === "critical" ? "bg-red-400" : r.severity === "high" ? "bg-orange-400" : "bg-yellow-400"}`} />
                  <div>
                    <p className="text-xs font-medium text-slate-300 group-hover:text-white leading-snug">{r.title}</p>
                    <p className="text-xs text-slate-600">{r.year} · {r.sector}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
