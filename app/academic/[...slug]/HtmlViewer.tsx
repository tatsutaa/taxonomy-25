'use client';

import { useEffect, useRef } from 'react';
import renderMathInElement from '../../katex/contrib/auto-render';

export function HtmlViewer({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    // 1. 既存のKaTeX数式レンダリング
    renderMathInElement(container, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
    });

    // 2. 漢文のモード切り替えボタン（訓読文・白文・書き下し文）の制御
    const buttons = container.querySelectorAll<HTMLButtonElement>('.controls button');
    const area = container.querySelector<HTMLElement>('#kanbun-area');

    if (!area || buttons.length === 0) return;

    const handleClick = (e: Event) => {
      const target = e.currentTarget as HTMLButtonElement;
      const mode = target.id.replace('btn-', ''); // 'kundoku' | 'hakubun' | 'kakikudashi'

      area.classList.remove('mode-hakubun', 'mode-kakikudashi');
      buttons.forEach((btn) => btn.classList.remove('active'));
      target.classList.add('active');

      if (mode !== 'kundoku') {
        area.classList.add(`mode-${mode}`);
      }
    };

    buttons.forEach((btn) => btn.addEventListener('click', handleClick));

    // クリーンアップ（ページ遷移時のメモリリーク防止）
    return () => {
      buttons.forEach((btn) => btn.removeEventListener('click', handleClick));
    };
  }, [html]);

  return <div ref={ref} dangerouslySetInnerHTML={{ __html: html }} />;
}
