"use client";
import { AppShell } from "@/components/layout/AppShell";
import { glossaryTerms } from "@/data/glossary";
import { useState, useMemo } from "react";
import { Search, BookMarked, Tag } from "lucide-react";

const allTags = Array.from(new Set(glossaryTerms.flatMap((t) => t.tags))).sort();

export default function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return glossaryTerms.filter((t) => {
      const matchQuery = !query || t.term.toLowerCase().includes(query.toLowerCase()) || t.definition.toLowerCase().includes(query.toLowerCase());
      const matchTag = !activeTag || t.tags.includes(activeTag);
      return matchQuery && matchTag;
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [query, activeTag]);

  const grouped = useMemo(() => {
    const map: Record<string, typeof filtered> = {};
    filtered.forEach((t) => {
      const letter = t.term[0].toUpperCase();
      if (!map[letter]) map[letter] = [];
      map[letter].push(t);
    });
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Glossary</h1>
        <p className="text-slate-400">{glossaryTerms.length} istilah OT dari basic hingga security.</p>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari istilah atau definisi..."
          className="w-full bg-slate-900 border border-slate-800 text-white pl-10 pr-4 py-3 rounded-xl outline-none focus:border-cyan-500 transition-colors"
        />
      </div>

      {/* Tag filter */}
      <div className="flex flex-wrap gap-2 mb-7">
        <button
          onClick={() => setActiveTag(null)}
          className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${!activeTag ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" : "bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-600"}`}
        >
          Semua ({glossaryTerms.length})
        </button>
        {allTags.map((tag) => {
          const count = glossaryTerms.filter((t) => t.tags.includes(tag)).length;
          return (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors flex items-center gap-1 ${activeTag === tag ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" : "bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-600"}`}
            >
              <Tag className="w-3 h-3" />{tag} ({count})
            </button>
          );
        })}
      </div>

      {/* Results count */}
      {(query || activeTag) && (
        <p className="text-sm text-slate-500 mb-4">{filtered.length} istilah ditemukan</p>
      )}

      {/* Glossary */}
      {grouped.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <BookMarked className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>Tidak ada istilah yang cocok.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {grouped.map(([letter, terms]) => (
            <div key={letter}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-sm">
                  {letter}
                </div>
                <div className="h-px flex-1 bg-slate-800" />
              </div>
              <div className="space-y-3">
                {terms.map((term) => (
                  <div key={term.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-colors">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-bold text-white text-base">{term.term}</h3>
                      <div className="flex flex-wrap gap-1 justify-end">
                        {term.tags.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                            className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${activeTag === tag ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" : "bg-slate-800 text-slate-500 border-slate-700 hover:border-slate-600 hover:text-slate-300"}`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">{term.definition}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
