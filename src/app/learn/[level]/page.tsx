import { AppShell } from "@/components/layout/AppShell";
import { levels } from "@/data/levels";
import { modules } from "@/data/modules";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Clock, ArrowRight, Award, ChevronRight } from "lucide-react";

const levelColorMap: Record<string, { border: string; text: string; badge: string; bg: string }> = {
  green:  { border: "border-green-700/50",  text: "text-green-400",  badge: "bg-green-500/20 border-green-600/40 text-green-300",  bg: "from-green-500/10" },
  blue:   { border: "border-blue-700/50",   text: "text-blue-400",   badge: "bg-blue-500/20 border-blue-600/40 text-blue-300",     bg: "from-blue-500/10" },
  purple: { border: "border-purple-700/50", text: "text-purple-400", badge: "bg-purple-500/20 border-purple-600/40 text-purple-300",bg: "from-purple-500/10" },
  red:    { border: "border-red-700/50",    text: "text-red-400",    badge: "bg-red-500/20 border-red-600/40 text-red-300",        bg: "from-red-500/10" },
};

export default async function LevelPage({ params }: { params: Promise<{ level: string }> }) {
  const { level: levelSlug } = await params;
  const level = levels.find((l) => l.slug === levelSlug);
  if (!level) notFound();

  const levelModules = modules.filter((m) => m.levelId === level.id);
  const c = levelColorMap[level.color];
  const totalLessons = levelModules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <AppShell>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/learn" className="hover:text-slate-300">Learn</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-300">{level.title}</span>
      </div>

      {/* Level header */}
      <div className={`bg-gradient-to-br ${c.bg} to-transparent border ${c.border} rounded-2xl p-7 mb-8`}>
        <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border mb-3 ${c.badge}`}>
          Level {level.id}
        </div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-3">
          <span className="text-4xl">{level.icon}</span>
          {level.title}
        </h1>
        <p className="text-slate-400 max-w-2xl mb-5">{level.description}</p>
        <div className="flex flex-wrap gap-6 text-sm">
          <div>
            <span className="text-white font-bold">{levelModules.length}</span>
            <span className="text-slate-400 ml-1.5">Modul</span>
          </div>
          <div>
            <span className="text-white font-bold">{totalLessons}</span>
            <span className="text-slate-400 ml-1.5">Pelajaran</span>
          </div>
          <div>
            <span className="text-white font-bold">~{level.totalHours}h</span>
            <span className="text-slate-400 ml-1.5">Durasi Total</span>
          </div>
          <div className={`flex items-center gap-1.5 ${c.text}`}>
            <Award className="w-4 h-4" />
            <span>Sertifikat: <strong>{level.certificate}</strong></span>
          </div>
        </div>
      </div>

      {/* Module list */}
      <div className="space-y-4">
        {levelModules.map((mod, mi) => (
          <div key={mod.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            {/* Module header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg ${c.badge} border flex items-center justify-center text-sm font-bold flex-shrink-0`}>
                  {mi + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{mod.title}</h3>
                  <p className="text-xs text-slate-500">{mod.summary}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                <div className="text-xs text-slate-500 hidden md:flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {mod.estimatedMinutes} menit
                </div>
                <Link
                  href={`/learn/${level.slug}/${mod.slug}`}
                  className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${c.border} ${c.text} hover:bg-slate-800 transition-all`}
                >
                  Buka <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
            {/* Lesson list */}
            <div className="divide-y divide-slate-800/50">
              {mod.lessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  href={`/learn/${level.slug}/${mod.slug}/${lesson.slug}`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800/40 transition-colors group"
                >
                  <BookOpen className="w-4 h-4 text-slate-600 group-hover:text-slate-400 flex-shrink-0" />
                  <span className="text-sm text-slate-300 group-hover:text-white flex-1">{lesson.title}</span>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    {lesson.hasInlineQuiz && (
                      <span className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-1.5 py-0.5 rounded text-xs">Quiz</span>
                    )}
                    <span>{lesson.durationMinutes}m</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
