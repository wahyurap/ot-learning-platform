import { AppShell } from "@/components/layout/AppShell";
import { levels } from "@/data/levels";
import { modules } from "@/data/modules";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight, Award, Lock } from "lucide-react";

const levelColorMap: Record<string, { bg: string; border: string; badge: string; text: string; prog: string }> = {
  green: { bg: "from-green-500/10 to-transparent", border: "border-green-700/50 hover:border-green-500/60", badge: "bg-green-500/20 text-green-300 border-green-600/40", text: "text-green-400", prog: "bg-green-500" },
  blue:  { bg: "from-blue-500/10 to-transparent",  border: "border-blue-700/50 hover:border-blue-500/60",  badge: "bg-blue-500/20 text-blue-300 border-blue-600/40",   text: "text-blue-400",  prog: "bg-blue-500" },
  purple:{ bg: "from-purple-500/10 to-transparent",border: "border-purple-700/50 hover:border-purple-500/60",badge: "bg-purple-500/20 text-purple-300 border-purple-600/40",text: "text-purple-400",prog: "bg-purple-500" },
  red:   { bg: "from-red-500/10 to-transparent",   border: "border-red-700/50 hover:border-red-500/60",   badge: "bg-red-500/20 text-red-300 border-red-600/40",     text: "text-red-400",  prog: "bg-red-500" },
};

export default function LearnPage() {
  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Curriculum</h1>
        <p className="text-slate-400">52+ pelajaran terstruktur dari OT basics hingga security specialist.</p>
      </div>

      <div className="space-y-10">
        {levels.map((level, li) => {
          const levelModules = modules.filter((m) => m.levelId === level.id);
          const c = levelColorMap[level.color];
          return (
            <div key={level.id} className={`bg-gradient-to-br ${c.bg} border ${c.border} rounded-2xl p-6 transition-all`}>
              {/* Level header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border mb-2 ${c.badge}`}>
                    Level {level.id}
                    {li > 0 && <Lock className="w-3 h-3 ml-1 opacity-60" />}
                  </div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <span>{level.icon}</span> {level.title}
                  </h2>
                  <p className="text-sm text-slate-400 mt-1 max-w-xl">{level.description}</p>
                </div>
                <div className="flex items-center gap-6 text-sm text-slate-400 flex-shrink-0">
                  <div className="text-center">
                    <div className="text-lg font-bold text-white">{level.totalModules}</div>
                    <div className="text-xs">Modul</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-white">~{level.totalHours}h</div>
                    <div className="text-xs">Durasi</div>
                  </div>
                  <Link
                    href={`/learn/${level.slug}`}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${c.border} ${c.text} text-sm font-medium hover:bg-slate-800/50 transition-all`}
                  >
                    Mulai <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Module grid */}
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
                {levelModules.map((mod) => (
                  <Link
                    key={mod.id}
                    href={`/learn/${level.slug}/${mod.slug}`}
                    className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-700/50 hover:border-slate-600 hover:bg-slate-900/80 transition-all group"
                  >
                    <div className={`w-8 h-8 rounded-lg ${c.badge.split(" ")[0]} border ${c.badge.split(" ")[2]} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <BookOpen className={`w-4 h-4 ${c.text}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white leading-snug">{mod.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{mod.summary}</p>
                      <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-500">
                        <Clock className="w-3 h-3" />
                        <span>{mod.estimatedMinutes} menit</span>
                        <span>·</span>
                        <span>{mod.lessons.length} lessons</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Certificate badge */}
              <div className="mt-5 flex items-center gap-2 text-xs text-slate-500 border-t border-slate-700/50 pt-4">
                <Award className={`w-4 h-4 ${c.text}`} />
                <span>Selesaikan semua modul untuk mendapat sertifikat: <span className={`font-medium ${c.text}`}>{level.certificate}</span></span>
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
