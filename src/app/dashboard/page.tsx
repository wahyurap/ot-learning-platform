import { AppShell } from "@/components/layout/AppShell";
import { levels } from "@/data/levels";
import { modules } from "@/data/modules";
import { challenges } from "@/data/challenges";
import { labs } from "@/data/labs";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import {
  BookOpen,
  FlaskConical,
  Trophy,
  Flame,
  Zap,
  ArrowRight,
  Clock,
  CheckCircle2,
  Lock,
} from "lucide-react";

const levelColorProg: Record<string, string> = {
  green: "bg-green-500",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  red: "bg-red-500",
};

const levelBorderMap: Record<string, string> = {
  green: "border-green-700/40 hover:border-green-500/60",
  blue: "border-blue-700/40 hover:border-blue-500/60",
  purple: "border-purple-700/40 hover:border-purple-500/60",
  red: "border-red-700/40 hover:border-red-500/60",
};

const recentLessons = modules.slice(0, 3).flatMap((m) => m.lessons.slice(0, 1));
const availableLabs = labs.filter((l) => l.isAvailable).slice(0, 3);
const featuredChallenges = challenges.slice(0, 3);

export default function DashboardPage() {
  return (
    <AppShell>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">Selamat Datang! 👋</h1>
        <p className="text-slate-400">Lanjutkan perjalanan belajar OT kamu hari ini.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "XP Total", value: "0", icon: Zap, color: "text-yellow-400" },
          { label: "Streak", value: "0 hari", icon: Flame, color: "text-orange-400" },
          { label: "Lesson Selesai", value: "0", icon: CheckCircle2, color: "text-green-400" },
          { label: "Jam Belajar", value: "0", icon: Clock, color: "text-blue-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <Icon className={`w-5 h-5 ${color} mb-2`} />
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Learning paths */}
        <div className="lg:col-span-2 space-y-6">
          {/* Level Progress */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                Learning Path
              </h2>
              <Link href="/learn" className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                Lihat semua <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-4">
              {levels.map((level, i) => (
                <Link
                  key={level.id}
                  href={`/learn/${level.slug}`}
                  className={`flex items-center gap-4 p-3 rounded-lg border ${levelBorderMap[level.color]} bg-slate-800/30 hover:bg-slate-800/60 transition-all group`}
                >
                  <div className="text-2xl w-10 text-center">{level.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-sm font-medium text-white">Level {level.id}: {level.title}</span>
                      {i === 0 && (
                        <span className="text-xs bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                          Aktif
                        </span>
                      )}
                      {i > 0 && (
                        <Lock className="w-3 h-3 text-slate-600" />
                      )}
                    </div>
                    <Progress value={i === 0 ? 0 : 0} color={levelColorProg[level.color]} />
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-xs text-slate-500">0 / {level.totalModules} modul</span>
                      <span className="text-xs text-slate-500">{level.totalHours}h total</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* Continue Learning */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                Mulai dari Sini
              </h2>
            </div>
            <div className="space-y-3">
              {recentLessons.map((lesson) => {
                const mod = modules.find((m) => m.id === lesson.moduleId)!;
                const level = levels.find((l) => l.id === mod.levelId)!;
                return (
                  <Link
                    key={lesson.id}
                    href={`/learn/${level.slug}/${mod.slug}`}
                    className="flex items-center gap-4 p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{lesson.title}</p>
                      <p className="text-xs text-slate-500">{mod.title} · {lesson.durationMinutes} menit</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 flex-shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Labs + Challenges */}
        <div className="space-y-6">
          {/* Featured Labs */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white flex items-center gap-2 text-sm">
                <FlaskConical className="w-4 h-4 text-purple-400" />
                Labs Tersedia
              </h2>
              <Link href="/labs" className="text-xs text-cyan-400 hover:text-cyan-300">
                Lihat semua
              </Link>
            </div>
            <div className="space-y-2.5">
              {availableLabs.map((lab) => (
                <Link
                  key={lab.id}
                  href={`/labs/${lab.slug}`}
                  className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                    <FlaskConical className="w-3.5 h-3.5 text-purple-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">{lab.title}</p>
                    <p className="text-xs text-slate-500">{lab.estimatedMinutes} menit</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-400" />
                </Link>
              ))}
            </div>
          </div>

          {/* Featured Challenges */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-white flex items-center gap-2 text-sm">
                <Trophy className="w-4 h-4 text-yellow-400" />
                Challenges
              </h2>
              <Link href="/challenges" className="text-xs text-cyan-400 hover:text-cyan-300">
                Lihat semua
              </Link>
            </div>
            <div className="space-y-2.5">
              {featuredChallenges.map((ch) => (
                <Link
                  key={ch.id}
                  href={`/challenges/${ch.slug}`}
                  className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-3.5 h-3.5 text-yellow-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">{ch.title}</p>
                    <p className="text-xs text-slate-500">{ch.points} pts · {"★".repeat(ch.difficulty)}{"☆".repeat(5 - ch.difficulty)}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
