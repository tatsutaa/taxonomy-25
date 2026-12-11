"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "../language";
import {
  ARTICLE_TITLE_JA,
  ARTICLE_TITLE_ZH,
  ARTICLE_TITLE_ES,
  ARTICLE_TITLE_YUE,
  ARTICLE_TITLE_RU,
  ARTICLE_TITLE_FR,
  ARTICLE_TITLE_UR,
  ARTICLE_TITLE_ID,
  ARTICLE_TITLE_DE,
  ARTICLE_TITLE_VI,
  ARTICLE_TITLE_TR,
  ARTICLE_TITLE_KO,
  ARTICLE_TITLE_JV,
  ARTICLE_TITLE_IT,
  ARTICLE_TITLE_TA,
  ARTICLE_TITLE_FA,
  ARTICLE_TITLE_TE,
  ARTICLE_TITLE_MR,
  ARTICLE_TITLE_TH,
  ARTICLE_TITLE_GU,
  ARTICLE_TITLE_PL,
  ARTICLE_TITLE_PA,
  ARTICLE_TITLE_HA,
  ARTICLE_TITLE_MY,
  ARTICLE_TITLE_UK,
  ARTICLE_TITLE_MS,
  ARTICLE_TITLE_KN,
  ARTICLE_TITLE_AM,
  ARTICLE_TITLE_UZ,
  ARTICLE_TITLE_SW,
  ARTICLE_TITLE_NL,
  ARTICLE_TITLE_TL,
  ARTICLE_TITLE_YO,
  ARTICLE_TITLE_IG,
  ARTICLE_TITLE_SO,
  ARTICLE_TITLE_AZ,
  ARTICLE_TITLE_RO,
  ARTICLE_TITLE_CS,
  ARTICLE_TITLE_EL,
  ARTICLE_TITLE_HU,
  ARTICLE_TITLE_SV,
  ARTICLE_TITLE_DA,
  ARTICLE_TITLE_FI,
  ARTICLE_TITLE_NO,
  ARTICLE_TITLE_HE,
  ARTICLE_TITLE_KM,
  ARTICLE_TITLE_LO,
  ARTICLE_TITLE_SI,
  ARTICLE_TITLE_NE,
  ARTICLE_TITLE_KK,
  ARTICLE_TITLE_KA,
  ARTICLE_TITLE_HY,
  ARTICLE_TITLE_MN,
  ARTICLE_TITLE_SQ,
  ARTICLE_TITLE_BG,
  ARTICLE_TITLE_SR,
  ARTICLE_TITLE_HR,
  ARTICLE_TITLE_SK,
  ARTICLE_TITLE_SL,
  ARTICLE_TITLE_LT,
  ARTICLE_TITLE_LV,
  ARTICLE_TITLE_ET,
  ARTICLE_TITLE_PS,
  ARTICLE_TITLE_KU,
  ARTICLE_TITLE_ZU,
  ARTICLE_TITLE_XH,
  ARTICLE_TITLE_MG,
  ARTICLE_TITLE_CEB,
  ARTICLE_TITLE_AF,
  ARTICLE_TITLE_BE,
  ARTICLE_TITLE_BS,
  ARTICLE_TITLE_CA,
  ARTICLE_TITLE_GL,
  ARTICLE_TITLE_GA,
  ARTICLE_TITLE_IS,
  ARTICLE_TITLE_MK,
  ARTICLE_TITLE_NY,
  ARTICLE_TITLE_SN,
  ARTICLE_TITLE_RW,
  ARTICLE_TITLE_RN,
  ARTICLE_TITLE_LG,
  ARTICLE_TITLE_AK,
  ARTICLE_TITLE_FF,
  ARTICLE_TITLE_BM,
  ARTICLE_TITLE_WO,
  ARTICLE_TITLE_LN,
  ARTICLE_TITLE_KG,
  ARTICLE_TITLE_SG,
  ARTICLE_TITLE_TN,
  ARTICLE_TITLE_TS,
  ARTICLE_TITLE_SS,
  ARTICLE_TITLE_VE,
  ARTICLE_TITLE_ST,
  ARTICLE_TITLE_NSO,
  ARTICLE_TITLE_BO,
  ARTICLE_TITLE_AS,
  ARTICLE_TITLE_OR,
  ARTICLE_TITLE_MAI,
  ARTICLE_TITLE_BHO,
  ARTICLE_TITLE_DOI,
  ARTICLE_TITLE_KOK,
  ARTICLE_TITLE_KS,
  ARTICLE_TITLE_SD,
  ARTICLE_TITLE_SAT,
  ARTICLE_TITLE_MNI,
  ARTICLE_TITLE_PAM,
  ARTICLE_TITLE_PAG,
  ARTICLE_TITLE_ILO,
  ARTICLE_TITLE_BCL,
  ARTICLE_TITLE_WAR,
  ARTICLE_TITLE_HIL,
  ARTICLE_TITLE_HNI,
  ARTICLE_TITLE_ZZA,
  ARTICLE_TITLE_TK,
  ARTICLE_TITLE_KY,
  ARTICLE_TITLE_TT,
  ARTICLE_TITLE_BA,
  ARTICLE_TITLE_CV,
  ARTICLE_TITLE_TG,
  ARTICLE_TITLE_GN,
  ARTICLE_TITLE_QU,
  ARTICLE_TITLE_AY,
  ARTICLE_TITLE_SU,
  ARTICLE_TITLE_BUG,
  ARTICLE_TITLE_MIN,
  ARTICLE_TITLE_ACE,
  CATEGORY_LABELS,
  CATEGORY_LABELS_MULTI,
  CATEGORY_LABELS_YUE,
  CATEGORY_LABELS_HI,
  CATEGORY_LABELS_AR,
  CATEGORY_LABELS_BN,
  CATEGORY_LABELS_PT,
  CATEGORY_LABELS_RU,
  CATEGORY_LABELS_FR,
  CATEGORY_LABELS_UR,
  CATEGORY_LABELS_ID,
  CATEGORY_LABELS_DE,
  CATEGORY_LABELS_VI,
  CATEGORY_LABELS_TR,
  CATEGORY_LABELS_KO,
  CATEGORY_LABELS_JV,
  CATEGORY_LABELS_IT,
  CATEGORY_LABELS_TA,
} from "./categories";

export type TreeNode = {
  name: string;
  displayName: string;
  path: string;
  isDirectory: boolean;
  title?: string;
  articleCount: number;
  children?: TreeNode[];
};

function filterTree(nodes: TreeNode[], query: string): TreeNode[] {
  const q = query.trim().toLowerCase();
  if (!q) return nodes;

  const result: TreeNode[] = [];

  for (const node of nodes) {
    if (node.isDirectory) {
      const folderMatches =
        node.name.toLowerCase().includes(q) ||
        node.displayName.toLowerCase().includes(q);

      if (folderMatches) {
        result.push(node);
      } else if (node.children) {
        const filteredChildren = filterTree(node.children, q);
        if (filteredChildren.length > 0) {
          const count = filteredChildren.reduce(
            (sum, child) => sum + child.articleCount,
            0
          );
          result.push({
            ...node,
            articleCount: count,
            children: filteredChildren,
          });
        }
      }
    } else {
      const titleMatches = (node.title || "").toLowerCase().includes(q);
      const pathMatches = node.path.toLowerCase().includes(q);
      if (titleMatches || pathMatches) {
        result.push(node);
      }
    }
  }

  return result;
}

function TreeList({
  nodes,
  depth = 0,
  isSearching = false,
}: {
  nodes: TreeNode[];
  depth?: number;
  isSearching?: boolean;
}) {
  const { t, language } = useLanguage();
  const articleTitle = (title?: string) => {
    if (!title) return title;
    if (language === "ja") return ARTICLE_TITLE_JA[title] || title;
    if (language === "zh") return ARTICLE_TITLE_ZH[title] || title;
    if (language === "es") return ARTICLE_TITLE_ES[title] || title;
    if (language === "ru") return ARTICLE_TITLE_RU[title] || title;
    if (language === "fr") return ARTICLE_TITLE_FR[title] || title;
    if (language === "ur") return ARTICLE_TITLE_UR[title] || title;
    if (language === "id") return ARTICLE_TITLE_ID[title] || title;
    if (language === "de") return ARTICLE_TITLE_DE[title] || title;
    if (language === "yue") return ARTICLE_TITLE_YUE[title] || title;
    if (language === "vi") return ARTICLE_TITLE_VI[title] || title;
    if (language === "tr") return ARTICLE_TITLE_TR[title] || title;
    if (language === "ko") return ARTICLE_TITLE_KO[title] || title;
    if (language === "jv") return ARTICLE_TITLE_JV[title] || title;
    if (language === "it") return ARTICLE_TITLE_IT[title] || title;
    if (language === "ta") return ARTICLE_TITLE_TA[title] || title;
    if (language === "th") return ARTICLE_TITLE_TH[title] || title;
    if (language === "gu") return ARTICLE_TITLE_GU[title] || title;
    if (language === "pl") return ARTICLE_TITLE_PL[title] || title;
    if (language === "pa") return ARTICLE_TITLE_PA[title] || title;
    if (language === "ha") return ARTICLE_TITLE_HA[title] || title;
    if (language === "my") return ARTICLE_TITLE_MY[title] || title;
    if (language === "uk") return ARTICLE_TITLE_UK[title] || title;
    if (language === "ms") return ARTICLE_TITLE_MS[title] || title;
    if (language === "kn") return ARTICLE_TITLE_KN[title] || title;
    if (language === "am") return ARTICLE_TITLE_AM[title] || title;
    if (language === "uz") return ARTICLE_TITLE_UZ[title] || title;
    if (language === "sw") return ARTICLE_TITLE_SW[title] || title;
    if (language === "nl") return ARTICLE_TITLE_NL[title] || title;
    if (language === "tl") return ARTICLE_TITLE_TL[title] || title;
    if (language === "yo") return ARTICLE_TITLE_YO[title] || title;
    if (language === "ig") return ARTICLE_TITLE_IG[title] || title;
    if (language === "so") return ARTICLE_TITLE_SO[title] || title;
    if (language === "az") return ARTICLE_TITLE_AZ[title] || title;
    if (language === "ro") return ARTICLE_TITLE_RO[title] || title;
    if (language === "cs") return ARTICLE_TITLE_CS[title] || title;
    if (language === "el") return ARTICLE_TITLE_EL[title] || title;
    if (language === "hu") return ARTICLE_TITLE_HU[title] || title;
    if (language === "sv") return ARTICLE_TITLE_SV[title] || title;
    if (language === "da") return ARTICLE_TITLE_DA[title] || title;
    if (language === "fi") return ARTICLE_TITLE_FI[title] || title;
    if (language === "no") return ARTICLE_TITLE_NO[title] || title;
    if (language === "he") return ARTICLE_TITLE_HE[title] || title;
    if (language === "km") return ARTICLE_TITLE_KM[title] || title;
    if (language === "lo") return ARTICLE_TITLE_LO[title] || title;
    if (language === "si") return ARTICLE_TITLE_SI[title] || title;
    if (language === "ne") return ARTICLE_TITLE_NE[title] || title;
    if (language === "kk") return ARTICLE_TITLE_KK[title] || title;
    if (language === "ka") return ARTICLE_TITLE_KA[title] || title;
    if (language === "hy") return ARTICLE_TITLE_HY[title] || title;
    if (language === "mn") return ARTICLE_TITLE_MN[title] || title;
    if (language === "sq") return ARTICLE_TITLE_SQ[title] || title;
    if (language === "bg") return ARTICLE_TITLE_BG[title] || title;
    if (language === "sr") return ARTICLE_TITLE_SR[title] || title;
    if (language === "hr") return ARTICLE_TITLE_HR[title] || title;
    if (language === "sk") return ARTICLE_TITLE_SK[title] || title;
    if (language === "sl") return ARTICLE_TITLE_SL[title] || title;
    if (language === "lt") return ARTICLE_TITLE_LT[title] || title;
    if (language === "lv") return ARTICLE_TITLE_LV[title] || title;
    if (language === "et") return ARTICLE_TITLE_ET[title] || title;
    if (language === "ps") return ARTICLE_TITLE_PS[title] || title;
    if (language === "ku") return ARTICLE_TITLE_KU[title] || title;
    if (language === "zu") return ARTICLE_TITLE_ZU[title] || title;
    if (language === "xh") return ARTICLE_TITLE_XH[title] || title;
    if (language === "mg") return ARTICLE_TITLE_MG[title] || title;
    if (language === "ceb") return ARTICLE_TITLE_CEB[title] || title;
    if (language === "af") return ARTICLE_TITLE_AF[title] || title;
    if (language === "be") return ARTICLE_TITLE_BE[title] || title;
    if (language === "bs") return ARTICLE_TITLE_BS[title] || title;
    if (language === "ca") return ARTICLE_TITLE_CA[title] || title;
    if (language === "gl") return ARTICLE_TITLE_GL[title] || title;
    if (language === "ga") return ARTICLE_TITLE_GA[title] || title;
    if (language === "is") return ARTICLE_TITLE_IS[title] || title;
    if (language === "mk") return ARTICLE_TITLE_MK[title] || title;
    if (language === "ny") return ARTICLE_TITLE_NY[title] || title;
    if (language === "sn") return ARTICLE_TITLE_SN[title] || title;
    if (language === "rw") return ARTICLE_TITLE_RW[title] || title;
    if (language === "rn") return ARTICLE_TITLE_RN[title] || title;
    if (language === "lg") return ARTICLE_TITLE_LG[title] || title;
    if (language === "ak") return ARTICLE_TITLE_AK[title] || title;
    if (language === "ff") return ARTICLE_TITLE_FF[title] || title;
    if (language === "bm") return ARTICLE_TITLE_BM[title] || title;
    if (language === "wo") return ARTICLE_TITLE_WO[title] || title;
    if (language === "ln") return ARTICLE_TITLE_LN[title] || title;
    if (language === "kg") return ARTICLE_TITLE_KG[title] || title;
    if (language === "sg") return ARTICLE_TITLE_SG[title] || title;
    if (language === "tn") return ARTICLE_TITLE_TN[title] || title;
    if (language === "ts") return ARTICLE_TITLE_TS[title] || title;
    if (language === "ss") return ARTICLE_TITLE_SS[title] || title;
    if (language === "ve") return ARTICLE_TITLE_VE[title] || title;
    if (language === "st") return ARTICLE_TITLE_ST[title] || title;
    if (language === "nso") return ARTICLE_TITLE_NSO[title] || title;
    if (language === "bo") return ARTICLE_TITLE_BO[title] || title;
    if (language === "as") return ARTICLE_TITLE_AS[title] || title;
    if (language === "or") return ARTICLE_TITLE_OR[title] || title;
    if (language === "mai") return ARTICLE_TITLE_MAI[title] || title;
    if (language === "bho") return ARTICLE_TITLE_BHO[title] || title;
    if (language === "doi") return ARTICLE_TITLE_DOI[title] || title;
    if (language === "kok") return ARTICLE_TITLE_KOK[title] || title;
    if (language === "ks") return ARTICLE_TITLE_KS[title] || title;
    if (language === "sd") return ARTICLE_TITLE_SD[title] || title;
    if (language === "sat") return ARTICLE_TITLE_SAT[title] || title;
    if (language === "mni") return ARTICLE_TITLE_MNI[title] || title;
    if (language === "pam") return ARTICLE_TITLE_PAM[title] || title;
    if (language === "pag") return ARTICLE_TITLE_PAG[title] || title;
    if (language === "ilo") return ARTICLE_TITLE_ILO[title] || title;
    if (language === "bcl") return ARTICLE_TITLE_BCL[title] || title;
    if (language === "war") return ARTICLE_TITLE_WAR[title] || title;
    if (language === "hil") return ARTICLE_TITLE_HIL[title] || title;
    if (language === "hni") return ARTICLE_TITLE_HNI[title] || title;
    if (language === "zza") return ARTICLE_TITLE_ZZA[title] || title;
    if (language === "tk") return ARTICLE_TITLE_TK[title] || title;
    if (language === "ky") return ARTICLE_TITLE_KY[title] || title;
    if (language === "tt") return ARTICLE_TITLE_TT[title] || title;
    if (language === "ba") return ARTICLE_TITLE_BA[title] || title;
    if (language === "cv") return ARTICLE_TITLE_CV[title] || title;
    if (language === "tg") return ARTICLE_TITLE_TG[title] || title;
    if (language === "gn") return ARTICLE_TITLE_GN[title] || title;
    if (language === "qu") return ARTICLE_TITLE_QU[title] || title;
    if (language === "ay") return ARTICLE_TITLE_AY[title] || title;
    if (language === "su") return ARTICLE_TITLE_SU[title] || title;
    if (language === "bug") return ARTICLE_TITLE_BUG[title] || title;
    if (language === "min") return ARTICLE_TITLE_MIN[title] || title;
    if (language === "ace") return ARTICLE_TITLE_ACE[title] || title;
    return title;
  };
  const folderLabel = (name: string, displayName: string) =>
    CATEGORY_LABELS_MULTI[language]?.[name]
    || (language === "hi" ? CATEGORY_LABELS_HI[name] : undefined)
    || (language === "ar" ? CATEGORY_LABELS_AR[name] : undefined)
    || (language === "bn" ? CATEGORY_LABELS_BN[name] : undefined)
    || (language === "pt" ? CATEGORY_LABELS_PT[name] : undefined)
    || (language === "ru" ? CATEGORY_LABELS_RU[name] : undefined)
    || (language === "fr" ? CATEGORY_LABELS_FR[name] : undefined)
    || (language === "ur" ? CATEGORY_LABELS_UR[name] : undefined)
    || (language === "id" ? CATEGORY_LABELS_ID[name] : undefined)
    || (language === "de" ? CATEGORY_LABELS_DE[name] : undefined)
    || (language === "yue" ? CATEGORY_LABELS_YUE[name] : undefined)
    || (language === "vi" ? CATEGORY_LABELS_VI[name] : undefined)
    || (language === "tr" ? CATEGORY_LABELS_TR[name] : undefined)
    || (language === "ko" ? CATEGORY_LABELS_KO[name] : undefined)
    || (language === "jv" ? CATEGORY_LABELS_JV[name] : undefined)
    || (language === "it" ? CATEGORY_LABELS_IT[name] : undefined)
    || (language === "ta" ? CATEGORY_LABELS_TA[name] : undefined)
    || CATEGORY_LABELS[name]
    || displayName;
  return (
    <ul
      className={
        depth === 0
          ? "space-y-2.5"
          : "mt-1.5 ml-3.5 space-y-1 border-l-2 border-slate-200 dark:border-slate-700 pl-3.5"
      }
    >
      {nodes.map((node) => (
        <li key={node.path}>
          {node.isDirectory ? (
            <details
              className="group rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-xs transition-all"
              open={isSearching || depth === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3 font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors select-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2.5">
                  <svg
                    className="h-5 w-5 text-amber-500 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                  </svg>
                  <span>{node.isDirectory ? folderLabel(node.name, node.displayName) : node.displayName}</span>
                  <span className="ml-1 inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                            {node.articleCount}{t("articleItemUnit")}
                  </span>
                </span>

                <svg
                  className="h-4 w-4 text-slate-400 transition-transform duration-200 group-open:rotate-90"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </summary>

              <div className="px-3 pb-3 pt-1">
                {node.children && (
                  <TreeList
                    nodes={node.children}
                    depth={depth + 1}
                    isSearching={isSearching}
                  />
                )}
              </div>
            </details>
          ) : (
            <Link
              href={`/academic/${node.path}`}
              className="group/link flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-blue-50/80 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
            >
              <span className="flex items-center gap-2.5">
                <svg
                  className="h-4 w-4 text-slate-400 group-hover/link:text-blue-500 transition-colors shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span>{articleTitle(node.title)}</span>
              </span>
              <span className="text-xs text-slate-400 opacity-0 group-hover/link:opacity-100 transition-opacity">
                {t("academicRead")}
              </span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function AcademicExplorer({ initialTree }: { initialTree: TreeNode[] }) {
  const [query, setQuery] = useState("");
  const { t } = useLanguage();

  const filteredTree = useMemo(
    () => filterTree(initialTree, query),
    [initialTree, query]
  );

  return (
    <div>
      <div className="relative mb-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
          <svg
            className="h-4 w-4 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("academicSearchPlaceholder")}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-10 pr-10 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 shadow-xs focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={t("academicSearchClear")}
            className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            ✕
          </button>
        )}
      </div>

      {filteredTree.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center text-sm text-slate-500">
          {t("academicSearchNoResult", { query })}
        </div>
      ) : (
        <TreeList nodes={filteredTree} isSearching={query.trim().length > 0} />
      )}
    </div>
  );
}

export function AcademicArchiveHeader({ totalArticles }: { totalArticles: number }) {
  const { t } = useLanguage();
  return (
    <header className="mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {t("academicArchive")}
        </p>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {t("academicArticleCount", { count: totalArticles })}
        </span>
      </div>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {t("academicTitle")}
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        {t("academicDescription")}
      </p>
    </header>
  );
}

export function AcademicEmptyState() {
  const { t } = useLanguage();
  return (
    <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center text-slate-500">
      {t("academicNone")}
    </div>
  );
}

export function AcademicArticleNav({
  folderSegments,
  pageTitle,
}: {
  folderSegments: string[];
  pageTitle: string;
}) {
  const { t, language } = useLanguage();
  const articleTitleMaps: Record<string, Record<string, string>> = {
    ja: ARTICLE_TITLE_JA,
    zh: ARTICLE_TITLE_ZH,
    es: ARTICLE_TITLE_ES,
    yue: ARTICLE_TITLE_YUE,
    ru: ARTICLE_TITLE_RU,
    fr: ARTICLE_TITLE_FR,
    ur: ARTICLE_TITLE_UR,
    id: ARTICLE_TITLE_ID,
    de: ARTICLE_TITLE_DE,
    vi: ARTICLE_TITLE_VI,
    tr: ARTICLE_TITLE_TR,
    ko: ARTICLE_TITLE_KO,
    jv: ARTICLE_TITLE_JV,
    it: ARTICLE_TITLE_IT,
    ta: ARTICLE_TITLE_TA,
    fa: ARTICLE_TITLE_FA,
    te: ARTICLE_TITLE_TE,
    mr: ARTICLE_TITLE_MR,
    my: ARTICLE_TITLE_MY,
    uk: ARTICLE_TITLE_UK,
    ms: ARTICLE_TITLE_MS,
    kn: ARTICLE_TITLE_KN,
    am: ARTICLE_TITLE_AM,
    uz: ARTICLE_TITLE_UZ,
    sw: ARTICLE_TITLE_SW,
    nl: ARTICLE_TITLE_NL,
    tl: ARTICLE_TITLE_TL,
    yo: ARTICLE_TITLE_YO,
    ig: ARTICLE_TITLE_IG,
    so: ARTICLE_TITLE_SO,
    az: ARTICLE_TITLE_AZ,
    ro: ARTICLE_TITLE_RO,
    cs: ARTICLE_TITLE_CS,
    el: ARTICLE_TITLE_EL,
    hu: ARTICLE_TITLE_HU,
    sv: ARTICLE_TITLE_SV,
    da: ARTICLE_TITLE_DA,
    fi: ARTICLE_TITLE_FI,
    no: ARTICLE_TITLE_NO,
    he: ARTICLE_TITLE_HE,
    km: ARTICLE_TITLE_KM,
    lo: ARTICLE_TITLE_LO,
    si: ARTICLE_TITLE_SI,
    ne: ARTICLE_TITLE_NE,
    kk: ARTICLE_TITLE_KK,
    ka: ARTICLE_TITLE_KA,
    hy: ARTICLE_TITLE_HY,
    mn: ARTICLE_TITLE_MN,
    sq: ARTICLE_TITLE_SQ,
    bg: ARTICLE_TITLE_BG,
    sr: ARTICLE_TITLE_SR,
    hr: ARTICLE_TITLE_HR,
    sk: ARTICLE_TITLE_SK,
    sl: ARTICLE_TITLE_SL,
    lt: ARTICLE_TITLE_LT,
    lv: ARTICLE_TITLE_LV,
    et: ARTICLE_TITLE_ET,
    ps: ARTICLE_TITLE_PS,
    ku: ARTICLE_TITLE_KU,
    zu: ARTICLE_TITLE_ZU,
    xh: ARTICLE_TITLE_XH,
    mg: ARTICLE_TITLE_MG,
    ceb: ARTICLE_TITLE_CEB,
    af: ARTICLE_TITLE_AF,
    be: ARTICLE_TITLE_BE,
    bs: ARTICLE_TITLE_BS,
    ca: ARTICLE_TITLE_CA,
    gl: ARTICLE_TITLE_GL,
    ga: ARTICLE_TITLE_GA,
    is: ARTICLE_TITLE_IS,
    mk: ARTICLE_TITLE_MK,
    ny: ARTICLE_TITLE_NY,
    sn: ARTICLE_TITLE_SN,
    rw: ARTICLE_TITLE_RW,
    rn: ARTICLE_TITLE_RN,
    lg: ARTICLE_TITLE_LG,
    ak: ARTICLE_TITLE_AK,
    ff: ARTICLE_TITLE_FF,
    bm: ARTICLE_TITLE_BM,
    wo: ARTICLE_TITLE_WO,
    ln: ARTICLE_TITLE_LN,
    kg: ARTICLE_TITLE_KG,
    sg: ARTICLE_TITLE_SG,
    tn: ARTICLE_TITLE_TN,
    ts: ARTICLE_TITLE_TS,
    ss: ARTICLE_TITLE_SS,
    ve: ARTICLE_TITLE_VE,
    st: ARTICLE_TITLE_ST,
    nso: ARTICLE_TITLE_NSO,
    bo: ARTICLE_TITLE_BO,
    as: ARTICLE_TITLE_AS,
    or: ARTICLE_TITLE_OR,
    mai: ARTICLE_TITLE_MAI,
    bho: ARTICLE_TITLE_BHO,
    doi: ARTICLE_TITLE_DOI,
    kok: ARTICLE_TITLE_KOK,
    ks: ARTICLE_TITLE_KS,
    sd: ARTICLE_TITLE_SD,
    sat: ARTICLE_TITLE_SAT,
    mni: ARTICLE_TITLE_MNI,
    pam: ARTICLE_TITLE_PAM,
    pag: ARTICLE_TITLE_PAG,
    ilo: ARTICLE_TITLE_ILO,
    bcl: ARTICLE_TITLE_BCL,
    war: ARTICLE_TITLE_WAR,
    hil: ARTICLE_TITLE_HIL,
    hni: ARTICLE_TITLE_HNI,
    zza: ARTICLE_TITLE_ZZA,
    tk: ARTICLE_TITLE_TK,
    ky: ARTICLE_TITLE_KY,
    tt: ARTICLE_TITLE_TT,
    ba: ARTICLE_TITLE_BA,
    cv: ARTICLE_TITLE_CV,
    tg: ARTICLE_TITLE_TG,
    gn: ARTICLE_TITLE_GN,
    qu: ARTICLE_TITLE_QU,
    ay: ARTICLE_TITLE_AY,
    su: ARTICLE_TITLE_SU,
    bug: ARTICLE_TITLE_BUG,
    min: ARTICLE_TITLE_MIN,
    ace: ARTICLE_TITLE_ACE,
    th: ARTICLE_TITLE_TH,
    gu: ARTICLE_TITLE_GU,
    pl: ARTICLE_TITLE_PL,
    pa: ARTICLE_TITLE_PA,
    ha: ARTICLE_TITLE_HA,
  };
  const localizedPageTitle = articleTitleMaps[language]?.[pageTitle] || pageTitle;
  const folderLabel = (folder: string) =>
    CATEGORY_LABELS_MULTI[language]?.[folder]
    || (language === "hi" ? CATEGORY_LABELS_HI[folder] : undefined)
    || (language === "ar" ? CATEGORY_LABELS_AR[folder] : undefined)
    || (language === "bn" ? CATEGORY_LABELS_BN[folder] : undefined)
    || (language === "pt" ? CATEGORY_LABELS_PT[folder] : undefined)
    || (language === "ru" ? CATEGORY_LABELS_RU[folder] : undefined)
    || (language === "fr" ? CATEGORY_LABELS_FR[folder] : undefined)
    || (language === "ur" ? CATEGORY_LABELS_UR[folder] : undefined)
    || (language === "id" ? CATEGORY_LABELS_ID[folder] : undefined)
    || (language === "de" ? CATEGORY_LABELS_DE[folder] : undefined)
    || CATEGORY_LABELS[folder]
    || folder;

  return (
    <nav
      aria-label={t("articleBreadcrumb")}
      className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xs sticky top-0 z-10"
    >
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <li>
            <Link
              href="/academic"
              className="font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t("articleList")}
            </Link>
          </li>
          {folderSegments.map((folder, index) => (
            <li key={index} className="flex items-center gap-1.5">
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className="font-medium text-slate-600 dark:text-slate-300">
                {folderLabel(folder)}
              </span>
            </li>
          ))}
          <li className="flex items-center gap-1.5">
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="font-semibold text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-xs">
              {localizedPageTitle}
            </span>
          </li>
        </ol>
        <Link
          href="/academic"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 shadow-2xs hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          {t("backToArticleList")}
        </Link>
      </div>
    </nav>
  );
}

export default AcademicExplorer;
