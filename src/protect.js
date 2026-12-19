import { useEffect, useState } from 'react';

// Client-side deterrents only. They discourage casual copying / inspection;
// they cannot fully stop a determined user.

const targetEl = (e) => (e.target && e.target.nodeType === 1 ? e.target : e.target && e.target.parentElement);
const isTextField = (el) => !!(el && el.closest && el.closest('textarea, input'));

const BLOCKED_CTRL = new Set(['c', 'x', 'v', 'u', 's', 'p', 'a', 'f', 'g']);
const BLOCKED_CTRL_SHIFT = new Set(['i', 'j', 'c', 'k', 'e']);

function wipeClipboard() {
  try {
    navigator.clipboard && navigator.clipboard.writeText('');
  } catch {
    /* ignore */
  }
}

function devtoolsOpen() {
  // 1) debugger statement stalls only when DevTools is open
  const t0 = performance.now();
  new Function('debugger')();
  if (performance.now() - t0 > 100) return true;
  // 2) console formatter getter is read only when the console is open
  let opened = false;
  const probe = new Image();
  Object.defineProperty(probe, 'id', {
    get() {
      opened = true;
      return '';
    },
  });
  console.debug(probe);
  console.clear();
  return opened;
}

function pageTranslated() {
  const root = document.documentElement;
  if (/translated-(ltr|rtl)/.test(root.className)) return true;
  if (root.getAttribute('lang') !== 'en') return true;
  if (document.querySelector('font[style*="vertical-align"], [_msttexthash], [_msthash]')) return true;
  return false;
}

export function useProtection() {
  const [devtools, setDevtools] = useState(false);
  const [translated, setTranslated] = useState(false);

  useEffect(() => {
    const stop = (e) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };
    const add = (target, type, fn) => {
      target.addEventListener(type, fn, true);
      return () => target.removeEventListener(type, fn, true);
    };
    const offs = [];

    ['copy', 'cut', 'paste', 'contextmenu', 'dragstart', 'drop'].forEach((t) => offs.push(add(document, t, stop)));
    offs.push(add(document, 'selectstart', (e) => (isTextField(targetEl(e)) ? undefined : stop(e))));
    offs.push(add(document, 'keydown', (e) => {
      const k = (e.key || '').toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      if (k === 'f12' || k === 'printscreen') {
        if (k === 'printscreen') wipeClipboard();
        return stop(e);
      }
      if (mod && e.shiftKey && BLOCKED_CTRL_SHIFT.has(k)) return stop(e);
      if (e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].includes(k)) return stop(e);
      if (mod && BLOCKED_CTRL.has(k)) {
        if (k === 'a' && isTextField(targetEl(e))) return undefined; // typing aid only
        return stop(e);
      }
      if (e.shiftKey && k === 'f10') return stop(e);
      return undefined;
    }));
    offs.push(add(window, 'beforeprint', () => document.body.classList.add('printing')));
    offs.push(add(window, 'afterprint', () => document.body.classList.remove('printing')));

    const devTimer = setInterval(() => setDevtools(devtoolsOpen()), 1000);

    const checkTr = () => setTranslated(pageTranslated());
    const mo = new MutationObserver(checkTr);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'lang'] });
    mo.observe(document.body, { childList: true, subtree: true });
    const trTimer = setInterval(checkTr, 1500);
    checkTr();

    return () => {
      offs.forEach((f) => f());
      clearInterval(devTimer);
      clearInterval(trTimer);
      mo.disconnect();
    };
  }, []);

  return { locked: devtools || translated, devtools, translated };
}
