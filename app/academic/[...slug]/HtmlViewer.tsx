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

    const area = container.querySelector<HTMLElement>('#kanbun-area');
    if (!area) return;

    // 2. 画面幅に入り切らない行を自動的に下の段へ分割・折り返す関数
    const splitBlockIfOverflow = (currentBlock: HTMLElement) => {
      const boxRect = currentBlock.getBoundingClientRect();
      const leftLimit = boxRect.left - 2;
      const items = Array.from(currentBlock.children) as HTMLElement[];

      let overflowIndex = -1;
      for (let i = 0; i < items.length; i++) {
        const itemRect = items[i].getBoundingClientRect();
        if (itemRect.left < leftLimit) {
          const columnRight = itemRect.right;
          overflowIndex = i;
          while (
            overflowIndex > 0 &&
            Math.abs(items[overflowIndex - 1].getBoundingClientRect().right - columnRight) < 10
          ) {
            overflowIndex--;
          }
          break;
        }
      }

      if (overflowIndex > 0) {
        const nextBlock = document.createElement('div');
        nextBlock.className = 'kundoku-text auto-wrapped';
        for (let i = overflowIndex; i < items.length; i++) {
          nextBlock.appendChild(items[i]);
        }
        currentBlock.parentNode?.insertBefore(nextBlock, currentBlock.nextSibling);
        splitBlockIfOverflow(nextBlock);
      }
    };

    const layoutKanbun = () => {
      if (area.classList.contains('mode-kakikudashi')) return;

      const blocks = Array.from(area.querySelectorAll<HTMLElement>('.kundoku-text'));
      if (blocks.length === 0) return;

      const primaryBlock = blocks[0];
      for (let i = 1; i < blocks.length; i++) {
        if (blocks[i].classList.contains('auto-wrapped')) {
          primaryBlock.append(...Array.from(blocks[i].childNodes));
          blocks[i].remove();
        }
      }

      splitBlockIfOverflow(primaryBlock);
    };

    // 初回実行（フォント読み込み完了後・描画直後に即座に実行してチラつきを防ぐ）
    requestAnimationFrame(layoutKanbun);
    if (document.fonts) {
      document.fonts.ready.then(layoutKanbun);
    }

    // ★ スマホのスクロール（高さ変化）を無視し、「横幅」が変わった時だけ再計算する
    let lastWidth = area.clientWidth;
    let resizeTimer: ReturnType<typeof setTimeout>;

    const observer = new ResizeObserver((entries) => {
      const newWidth = Math.round(entries[0].contentRect.width);
      if (newWidth !== lastWidth && newWidth > 0) {
        lastWidth = newWidth;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(layoutKanbun, 150);
      }
    });
    observer.observe(area);

    // 3. モード切り替えボタン（訓読文・白文・書き下し文）の制御
    const buttons = container.querySelectorAll<HTMLButtonElement>('.controls button');
    const handleClick = (e: Event) => {
      const target = e.currentTarget as HTMLButtonElement;
      const mode = target.id.replace('btn-', '');

      area.classList.remove('mode-hakubun', 'mode-kakikudashi');
      buttons.forEach((btn) => btn.classList.remove('active'));
      target.classList.add('active');

      if (mode !== 'kundoku') {
        area.classList.add(`mode-${mode}`);
      }
      if (mode !== 'kakikudashi') {
        requestAnimationFrame(layoutKanbun);
      }
    };

    buttons.forEach((btn) => btn.addEventListener('click', handleClick));

    return () => {
      clearTimeout(resizeTimer);
      observer.disconnect();
      buttons.forEach((btn) => btn.removeEventListener('click', handleClick));
    };
  }, [html]);

  return <div ref={ref} dangerouslySetInnerHTML={{ __html: html }} />;
}
