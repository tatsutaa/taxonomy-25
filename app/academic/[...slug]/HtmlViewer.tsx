'use client';

import { useEffect, useRef } from 'react';
import renderMathInElement from '../../katex/contrib/auto-render';
import { useLanguage } from '../../language';

export function HtmlViewer({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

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
    if (area) {
      area.dataset.preserveTranslation = 'true';
      area.setAttribute('data-preserve-translation', 'true');
    }
    container.querySelectorAll('.katex, .katex-display, .kakikudashi-text, .kundoku-text, ruby, rt, rp')
      .forEach((element) => {
        element.setAttribute('data-preserve-translation', 'true');
      });
    if (!area) return;

    // ★ 書き下し文のテキスト・<ruby>を1文字(1単位)ずつの <span> に分解して段組み可能にする準備
    const prepareKakikudashi = () => {
      const kakiRoot = area.querySelector<HTMLElement>('.kakikudashi-text');
      if (!kakiRoot || kakiRoot.dataset.prepared === 'true') return;

      const units: HTMLElement[] = [];

      const extractNodes = (node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent || '';
          for (const ch of text) {
            if (ch.trim() === '') continue; // 改行や空白は無視
            const span = document.createElement('span');
            span.className = 'kaki-unit';
            span.textContent = ch;
            units.push(span);
          }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as HTMLElement;
          if (el.tagName === 'RUBY') {
            const span = document.createElement('span');
            span.className = 'kaki-unit kaki-ruby';
            span.appendChild(el.cloneNode(true));
            units.push(span);
          } else {
            // <p> タグなどの場合は中の子要素を展開し、段落末尾に改行マーカーを入れる
            el.childNodes.forEach(extractNodes);
            if (el.tagName === 'P') {
              const br = document.createElement('span');
              br.className = 'kaki-break';
              units.push(br);
            }
          }
        }
      };

      kakiRoot.childNodes.forEach(extractNodes);
      // 末尾の不要な改行マーカーを削除
      if (units.length > 0 && units[units.length - 1].classList.contains('kaki-break')) {
        units.pop();
      }

      kakiRoot.innerHTML = '';
      units.forEach((u) => kakiRoot.appendChild(u));
      kakiRoot.dataset.prepared = 'true';
    };

    prepareKakikudashi();

    // 2. 指定したコンテナ（.kundoku-text または .kakikudashi-text）を画面幅で自動段組みする関数
    const splitBlockIfOverflow = (currentBlock: HTMLElement, blockClass: string) => {
      const boxRect = currentBlock.getBoundingClientRect();
      if (boxRect.width === 0) return; // 非表示モード時はスキップ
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
        nextBlock.className = `${blockClass} auto-wrapped`;
        for (let i = overflowIndex; i < items.length; i++) {
          nextBlock.appendChild(items[i]);
        }
        currentBlock.parentNode?.insertBefore(nextBlock, currentBlock.nextSibling);
        splitBlockIfOverflow(nextBlock, blockClass);
      }
    };

    const layoutAllModes = () => {
      const isKakikudashi = area.classList.contains('mode-kakikudashi');
      const targetClass = isKakikudashi ? 'kakikudashi-text' : 'kundoku-text';

      const blocks = Array.from(area.querySelectorAll<HTMLElement>(`.${targetClass}`));
      if (blocks.length === 0) return;

      const primaryBlock = blocks[0];
      for (let i = 1; i < blocks.length; i++) {
        if (blocks[i].classList.contains('auto-wrapped')) {
          primaryBlock.append(...Array.from(blocks[i].childNodes));
          blocks[i].remove();
        }
      }

      splitBlockIfOverflow(primaryBlock, targetClass);
    };

    // 初回実行
    requestAnimationFrame(layoutAllModes);
    if (document.fonts) {
      document.fonts.ready.then(layoutAllModes);
    }

    // 横幅が変わった時だけ再計算（スマホスクロールの高さ変化は無視）
    let lastWidth = area.clientWidth;
    let resizeTimer: ReturnType<typeof setTimeout>;

    const observer = new ResizeObserver((entries) => {
      const newWidth = Math.round(entries[0].contentRect.width);
      if (newWidth !== lastWidth && newWidth > 0) {
        lastWidth = newWidth;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(layoutAllModes, 150);
      }
    });
    observer.observe(area);

    // 3. モード切り替えボタン（訓読文・白文・書き下し文）の制御
    const buttons = container.querySelectorAll<HTMLButtonElement>('.controls button');
    buttons.forEach((button) => {
      const mode = button.dataset.mode;
      if (mode === 'kundoku') button.textContent = t('readingMode');
      if (mode === 'hakubun') button.textContent = t('originalMode');
      if (mode === 'kakikudashi') button.textContent = t('modernJapaneseMode');
    });
    const handleClick = (e: Event) => {
      const target = e.currentTarget as HTMLButtonElement;
      const mode = target.id.replace('btn-', '');

      area.classList.remove('mode-hakubun', 'mode-kakikudashi');
      buttons.forEach((btn) => btn.classList.remove('active'));
      target.classList.add('active');

      if (mode !== 'kundoku') {
        area.classList.add(`mode-${mode}`);
      }
      buttons.forEach((button) => {
        const buttonMode = button.dataset.mode;
        if (buttonMode === 'kundoku') button.textContent = t('readingMode');
        if (buttonMode === 'hakubun') button.textContent = t('originalMode');
        if (buttonMode === 'kakikudashi') button.textContent = t('modernJapaneseMode');
      });
      // どのモード（訓読・白文・書き下し）に切り替えても即座に段組みを計算
      requestAnimationFrame(layoutAllModes);
    };

    buttons.forEach((btn) => btn.addEventListener('click', handleClick));

    return () => {
      clearTimeout(resizeTimer);
      observer.disconnect();
      buttons.forEach((btn) => btn.removeEventListener('click', handleClick));
    };
  }, [html, t]);

  return <div ref={ref} dangerouslySetInnerHTML={{ __html: html }} />;
}
