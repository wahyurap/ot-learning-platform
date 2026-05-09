import { AppShell } from "@/components/layout/AppShell";
import { labs } from "@/data/labs";
import Link from "next/link";
import { FlaskConical, Clock, Lock, ArrowRight, Zap } from "lucide-react";

const difficultyLabel = ["", "Beginner", "Easy", "Intermediate", "Hard", "Expert"];
const difficultyColor = ["", "text-green-400", "text-blue-400", "text-yellow-400", "text-orange-400", "text-red-400"];
const difficultyBg = ["", "bg-green-500/10 border-green-500/20", "bg-blue-500/10 border-blue-500/20", "bg-yellow-500/10 border-yellow-500/20", "bg-orange-500/10 border-orange-500/20", "bg-red-500/10 border-red-500/20"];

export default function LabsPage() {
  const available = labs.filter((l) => l.isAvailable);
  const upcoming = labs.filter((l) => !l.isAvailable);

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Virtual Labs</h1>
        <p className="text-slate-400">Praktik hands-on dengan simulasi OT environment yang realistis.</p>
      </div>

      {/* Available Labs */}
      <div className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Zap className="w-4 h-4 text-cyan-400" />
          Tersedia Sekarang
          <span className="text-sm font-normal text-slate-500">({available.length} lab)</span>
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {available.map((lab) => (
            <Link
              key={lab.id}
              href={`/labs/${lab.slug}`}
              className="bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl p-5 transition-all group flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/30 rounded-xl flex items-center justify-center">
                  <FlaskConical className="w-5 h-5 text-purple-400" />
                </div>
                <div className={`text-xs font-medium px-2 py-1 rounded-full border ${difficultyBg[lab.difficulty]}`}>
                  <span className={difficultyColor[lab.difficulty]}>{difficultyLabel[lab.difficulty]}</span>
                </div>
              </div>

              <h3 className="font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors">{lab.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed flex-1 mb-4">{lab.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {lab.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  {lab.estimatedMinutes} menit
                </div>
                <span className="flex items-center gap-1 text-cyan-400 text-xs font-medium group-hover:gap-2 transition-all">
                  Buka Lab <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Upcoming Labs */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Lock className="w-4 h-4 text-slate-500" />
          Segera Hadir
          <span className="text-sm font-normal text-slate-500">({upcoming.length} lab)</span>
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {upcoming.map((lab) => (
            <div
              key={lab.id}
              className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-5 opacity-60"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center">
                  <FlaskConical className="w-5 h-5 text-slate-600" />
                </div>
                <div className="text-xs font-medium px-2 py-1 rounded-full border bg-slate-800/50 border-slate-700">
                  <span className="text-slate-500">{difficultyLabel[lab.difficulty]}</span>
                </div>
              </div>

              <h3 className="font-semibold text-slate-400 mb-2">{lab.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{lab.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {lab.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-slate-800/50 text-slate-600 border border-slate-700/50 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-slate-600 text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  {lab.estimatedMinutes} menit
                </div>
                <span className="flex items-center gap-1 text-slate-600 text-xs">
                  <Lock className="w-3 h-3" /> Coming Soon
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
