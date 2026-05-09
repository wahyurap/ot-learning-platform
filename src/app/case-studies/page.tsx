import { AppShell } from "@/components/layout/AppShell";
import { caseStudies } from "@/data/case-studies";
import Link from "next/link";
import { FileText, ArrowRight, Calendar, Building2 } from "lucide-react";

const severityMap = {
  critical: "bg-red-500/20 text-red-300 border-red-500/30",
  high: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  medium: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
};

const severityDot = {
  critical: "bg-red-400",
  high: "bg-orange-400",
  medium: "bg-yellow-400",
};

export default function CaseStudiesPage() {
  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Case Studies</h1>
        <p className="text-slate-400">Analisis mendalam insiden OT paling berpengaruh dalam sejarah.</p>
      </div>

      {/* Timeline layout */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[140px] top-0 bottom-0 w-px bg-slate-800 hidden lg:block" />

        <div className="space-y-6">
          {caseStudies.sort((a, b) => b.year - a.year).map((cs) => (
            <div key={cs.id} className="relative lg:flex gap-6 items-start">
              {/* Year label */}
              <div className="hidden lg:flex items-center justify-end w-[120px] flex-shrink-0 pt-5">
                <span className="text-sm font-bold text-slate-400">{cs.year}</span>
              </div>

              {/* Timeline dot */}
              <div className={`hidden lg:flex items-center justify-center w-5 h-5 rounded-full border-2 border-slate-950 flex-shrink-0 mt-[18px] z-10 ${severityDot[cs.severity]}`} />

              {/* Card */}
              <Link
                href={`/case-studies/${cs.slug}`}
                className="flex-1 block bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-5 transition-all group"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${severityMap[cs.severity]}`}>
                        {cs.severity.toUpperCase()}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <Calendar className="w-3 h-3" />{cs.year}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <Building2 className="w-3 h-3" />{cs.sector}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">{cs.title}</h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-slate-400 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                </div>

                <p className="text-sm text-slate-400 leading-relaxed mb-4">{cs.summary}</p>

                <div className="flex flex-wrap gap-1.5">
                  {cs.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-slate-800 text-slate-500 border border-slate-700 px-1.5 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
