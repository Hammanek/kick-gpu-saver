// ==UserScript==
// @name         Kick GPU Saver
// @namespace    https://localhost/userscripts
// @version      1.0.0
// @description  Reduces Kick GPU usage without changing video quality or chat.
// @author       Hammanek
// @license      MIT
// @homepageURL  https://github.com/Hammanek/kick-gpu-saver
// @supportURL   https://github.com/Hammanek/kick-gpu-saver/issues
// @downloadURL  https://raw.githubusercontent.com/Hammanek/kick-gpu-saver/main/kick-gpu-saver.user.js
// @updateURL    https://raw.githubusercontent.com/Hammanek/kick-gpu-saver/main/kick-gpu-saver.user.js
// @match        https://kick.com/*
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  'use strict';

  const style = document.createElement('style');
  style.id = 'kick-gpu-saver-style';
  style.textContent = `
    canvas[class*="--ambient-"] {
      display: none !important;
      animation: none !important;
      transition: none !important;
    }

    [class*="animate-leaderboards-marquee"] {
      animation: none !important;
    }

    [class*="backdrop-blur"],
    [class*="backdrop-blur"]::before,
    [class*="backdrop-blur"]::after,
    [class*="progressive-blur"],
    [class*="progressive-blur"]::before,
    [class*="progressive-blur"]::after {
      -webkit-backdrop-filter: none !important;
      backdrop-filter: none !important;
    }
  `;

  const STORAGE_KEY = 'kick-gpu-saver:enabled';
  const readEnabled = () => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== 'false';
    } catch {
      return true;
    }
  };
  const writeEnabled = enabled => {
    try {
      localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch {
      // Optimization and toggling still work when storage is unavailable.
    }
  };

  const enabled = readEnabled();
  const installStyle = () => {
    document.documentElement.append(style);
    style.disabled = !enabled;
  };

  if (document.documentElement) {
    installStyle();
  } else {
    const bootstrapObserver = new MutationObserver(() => {
      if (!document.documentElement) return;
      bootstrapObserver.disconnect();
      installStyle();
    });
    bootstrapObserver.observe(document, { childList: true });
  }

  const installToggle = () => {
    if (!document.body || document.getElementById('kick-gpu-saver-toggle')) return;

    const button = document.createElement('button');
    button.id = 'kick-gpu-saver-toggle';
    button.type = 'button';
    button.style.cssText = `
      position: fixed;
      left: 16px;
      bottom: 16px;
      z-index: 2147483647;
      padding: 8px 12px;
      border: 1px solid #3f4650;
      border-radius: 8px;
      background: #090b0f;
      color: #ffffff;
      font: 600 12px/1.2 system-ui, sans-serif;
      cursor: pointer;
      opacity: 0.85;
    `;

    const render = () => {
      const enabled = !style.disabled;
      button.textContent = `GPU saver: ${enabled ? 'ON' : 'OFF'}`;
      button.setAttribute('aria-pressed', String(enabled));
      button.title = 'Toggle Kick GPU optimizations';
    };

    button.addEventListener('click', () => {
      style.disabled = !style.disabled;
      writeEnabled(!style.disabled);
      render();
    });

    render();
    document.body.append(button);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installToggle, { once: true });
  } else {
    installToggle();
  }
})();
