import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { HtmlViewer } from "./HtmlViewer";
import { AcademicArticleNav } from "../AcademicExplorer";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  if (
    !slug ||
    slug.some(
      (segment) =>
        segment === "." ||
        segment === ".." ||
        !/^[a-zA-Z0-9_.-]+$/.test(segment)
    )
  ) {
    notFound();
  }

  const contentDir = path.join(process.cwd(), "content");
  const filePath = path.join(contentDir, ...slug) + ".html";

  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const rawHtml = fs.readFileSync(filePath, "utf-8");

  // パンくずリスト用に <title> を抽出
  const titleMatch = rawHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const pageTitle = titleMatch ? titleMatch[1].trim() : slug[slug.length - 1];

  // 途中のフォルダ階層（最後のファイル名を除いた部分）
  const folderSegments = slug.slice(0, -1);

  const headMatch = rawHtml.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  const headStyles =
    headMatch?.[1].match(/<style[\s\S]*?<\/style>/gi)?.join("\n") || "";

    // ★ 修正：大文字・小文字を問わずパスに "kanbun" が含まれていれば kanbun.css を探して適用
  let categoryCss = "";
  const isKanbun = slug.some((segment) => segment.toLowerCase() === "kanbun");

  if (isKanbun) {
    // 1. まず記事と同じフォルダ内の kanbun.css を探す（例: content/Literature/Japanese/Kanbun/kanbun.css）
    const localCssPath = path.join(path.dirname(filePath), "kanbun.css");
    // 2. もしなければ content/kanbun/kanbun.css を探す
    const rootCssPath = path.join(contentDir, "kanbun", "kanbun.css");

    const targetCssPath = fs.existsSync(localCssPath)
      ? localCssPath
      : fs.existsSync(rootCssPath)
      ? rootCssPath
      : null;

    if (targetCssPath) {
      categoryCss = `<style>\n${fs.readFileSync(targetCssPath, "utf-8")}\n</style>\n`;
    }
  }


  const bodyMatch = rawHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyContent = bodyMatch ? bodyMatch[1] : rawHtml;

  return (
    <div data-academic-page="true" className="min-h-screen bg-slate-50/40 dark:bg-slate-950">
      <AcademicArticleNav folderSegments={folderSegments} pageTitle={pageTitle} />

      {/* 記事本体 */}
      <main className="article-body mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <HtmlViewer html={categoryCss + headStyles + bodyContent} />
      </main>
    </div>
  );
}
