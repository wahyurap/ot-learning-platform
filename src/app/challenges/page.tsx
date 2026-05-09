import { AppShell } from "@/components/layout/AppShell";
import { challenges } from "@/data/challenges";
import Link from "next/link";
import { Trophy, CheckCircle2, ArrowRight, Shield, Search, Zap, Target } from "lucide-react";

const catIcon: Record<string, React.ReactNode> = {
  forensics: <Search className="w-3.5 h-3.5" />,
  protocol: <Zap className="w-3.5 h-3.5" />,
  recon: <Target className="w-3.5 h-3.5" />,
  exploitation: <Shield className="w-3.5 h-3.5" />,
  defense: <Shield className="w-3.5 h-3.5" />,
};

const catColor: Record<string, string> = {
  forensics: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  protocol: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  recon: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  exploitation: "bg-red-500/20 text-red-300 border-red-500/30",
  defense: "bg-green-500/20 text-green-300 border-green-500/30",
};

const catLabel: Record<string, string> = {
  forensics: "Forensics",
  protocol: "Protocol",
  recon: "Recon",
  exploitation: "Exploitation",
  defense: "Defense",
};

export default function ChallengesPage() {
  const solved = challenges.filter((c) => c.isSolved).length;
  const totalPoints = challenges.filter((c) => c.isSolved).reduce((a, c) => a + c.points, 0);

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Challenges</h1>
        <p className="text-slate-400">CTF berbasis skenario OT nyata — dari forensics hingga exploitation.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">{solved}/{challenges.length}</div>
          <div className="text-xs text-slate-500 mt-1">Solved</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-yellow-400">{totalPoints}</div>
          <div className="text-xs text-slate-500 mt-1">Points Earned</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">{challenges.reduce((a, c) => a + c.points, 0)}</div>
          <div className="text-xs text-slate-500 mt-1">Total Points</div>
        </div>
      </div>

      {/* Challenge grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {challenges.map((ch) => (
          <Link
            key={ch.id}
            href={`/challenges/${ch.slug}`}
            className={`relative bg-slate-900 border rounded-xl p-5 transition-all hover:scale-[1.01] group ${ch.isSolved ? "border-green-700/40 hover:border-green-600/60" : "border-slate-800 hover:border-slate-600"}`}
          >
            {ch.isSolved && (
              <div className="absolute top-4 right-4">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
              </div>
            )}

            <div className="flex items-start gap-3 mb-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${catColor[ch.category]}`}>
                {catIcon[ch.category]}
              </div>
              <div className="flex-1 min-w-0">
                <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border mb-1 ${catColor[ch.category]}`}>
                  {catIcon[ch.category]}
                  {catLabel[ch.category]}
                </span>
                <h3 className="font-semibold text-white text-sm group-hover:text-cyan-300 transition-colors">{ch.title}</h3>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-3">{ch.description}</p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {ch.tags.map((tag) => (
                <span key={tag} className="text-xs bg-slate-800 text-slate-500 border border-slate-700 px-1.5 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={`text-xs ${i < ch.difficulty ? "text-yellow-400" : "text-slate-700"}`}>★</span>
                  ))}
                </div>
                <span className="text-xs text-slate-500">Diff {ch.difficulty}/5</span>
              </div>
              <div className="flex items-center gap-1 text-yellow-400 text-sm font-bold">
                <Trophy className="w-3.5 h-3.5" />
                {ch.points} pts
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className={ch.isSolved ? "text-green-400 font-medium" : "text-slate-500"}>
                {ch.isSolved ? "✓ Solved" : "Not solved"}
              </span>
              <span className="text-cyan-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                Buka <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
