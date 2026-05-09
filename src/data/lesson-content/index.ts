import { level1Content } from "./level1";
import { level2Content } from "./level2";
import { level4Content } from "./level4";

export const lessonContent: Record<string, string> = {
  ...level1Content,
  ...level2Content,
  ...level4Content,
};

export function getLessonContent(slug: string): string {
  return (
    lessonContent[slug] ||
    `## ${slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}

> Konten untuk pelajaran ini sedang dalam pengembangan. Silakan cek kembali nanti.

Materi ini akan mencakup topik-topik penting sesuai kurikulum OT Learning Platform.`
  );
}
