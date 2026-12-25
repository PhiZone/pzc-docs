import { readdirSync, readFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const srcRoot = resolve(here, "../../../generated/reference");

function collectMarkdownFiles(dir: string): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(fullPath);
    }
  }
  return files.sort();
}

function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, "");
}

const notice = [
  "::: info",
  "此参考文档由 `PhiZone/playless` 源码自动生成，当前仅提供英文版本。",
  ":::",
  "",
].join("\n");

export default {
  paths() {
    return collectMarkdownFiles(srcRoot).map((filePath) => {
      const rel = relative(srcRoot, filePath).replaceAll("\\", "/");
      const slug = rel.replace(/\.md$/, "");
      const raw = readFileSync(filePath, "utf-8");
      const body = stripFrontmatter(raw).trimStart();
      return {
        params: { slug },
        content: `${notice}\n${body}`,
      };
    });
  },
};
