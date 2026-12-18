# Kick GPU Saver

A lightweight userscript for [Kick](https://kick.com/) that reduces 3D GPU usage without lowering video quality, pausing background playback, or modifying chat messages.

**[Install the latest userscript](https://raw.githubusercontent.com/Hammanek/kick-gpu-saver/main/kick-gpu-saver.user.js)** · **[Download v1.0.0](https://github.com/Hammanek/kick-gpu-saver/releases/tag/v1.0.0)** · **[Český návod](README.cs.md)**

![Kick GPU Saver enabled on a live channel](kick-gpu-saver-on.png)

## Why?

Kick renders two live ambient canvases around the player, along with decorative animations and expensive blur effects. On one controlled local test, disabling those effects with this script reduced Chrome's **average 3D GPU engine utilization from 12.91% to 1.07%** while the same 720p stream kept playing. Hardware video decoding remained around 9–10%.

These are ten-second samples from one computer and stream, not a guaranteed saving on every device.

## What it changes

- Hides the live ambient video canvases.
- Stops the infinite `leaderboards-marquee` animation.
- Removes backdrop and progressive blur, including pseudo-elements.
- Preserves video quality, playback, chat, controls, and unrelated visual filters.

The visual tradeoff is simple: ambient glow and frosted-glass effects disappear.

## Browser compatibility

| Browser | Userscript manager |
|---|---|
| Chromium (Chrome, Edge, and others) | Tampermonkey or Violentmonkey |
| Firefox | Tampermonkey or Violentmonkey |

Both browser families are compatible and use the same `.user.js` installation link.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/) in your browser.
2. Click **[Install Kick GPU Saver](https://raw.githubusercontent.com/Hammanek/kick-gpu-saver/main/kick-gpu-saver.user.js)**. Your userscript manager should offer installation.
3. Confirm the installation and reload `https://kick.com/mikeses` or another Kick channel.

If your browser displays the source instead of the installer, create a new userscript in your manager, paste the complete contents of `kick-gpu-saver.user.js`, and save it.

For a pinned copy, download `kick-gpu-saver.user.js` from the **[v1.0.0 release](https://github.com/Hammanek/kick-gpu-saver/releases/tag/v1.0.0)**.

## Usage

Use the **GPU saver: ON/OFF** button in the bottom-left corner. The choice is stored locally under `kick-gpu-saver:enabled` and survives reloads and client-side navigation. If storage is blocked, optimization and toggling still work but the choice is not remembered.

The script has no dependencies, no special `@grant` capabilities, no account access, and makes no network requests of its own. Your userscript manager may check the declared update URL for newer versions.

After a significant Kick redesign, compare the page with **GPU saver: OFF** first if something looks wrong, and [open an issue](https://github.com/Hammanek/kick-gpu-saver/issues).

## Tests and evidence

- Final browser suite: **19/19 assertions passed**.
- Live 720p playback advanced during both OFF and ON transitions; chat continued updating.
- Storage persistence, blocked storage, client-side navigation, syntax, and CSS scoping were checked.
- Detailed measurements, limitations, and test history: [TEST-RESULTS.md](TEST-RESULTS.md) (Czech).
- Browser assertions: [`tests/browser-e2e.js`](tests/browser-e2e.js).

## License

Released under the [MIT License](LICENSE). Copyright © 2026 Hammanek.
