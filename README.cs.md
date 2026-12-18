# Kick GPU Saver

**[English README](README.md)** · **[Instalovat nejnovější userscript](https://raw.githubusercontent.com/Hammanek/kick-gpu-saver/main/kick-gpu-saver.user.js)** · **[Verze v1.0.0 ke stažení](https://github.com/Hammanek/kick-gpu-saver/releases/tag/v1.0.0)**

Userscript pro `https://kick.com/*`, který snižuje 3D GPU zátěž bez snížení kvality streamu nebo zásahu do chatu.

## Co vypíná

- živé ambient canvasy kolem přehrávače,
- nekonečnou animaci `leaderboards-marquee`,
- `backdrop-filter` a progresivní blur včetně pseudoelementů.

Nemění kvalitu videa, nepozastavuje přehrávání na pozadí, neblokuje reklamy/cookies a neupravuje zprávy chatu. Matné sklo a barevná záře kolem videa tedy zmizí, ale přehrávač a stránka zůstanou použitelné.

## Kompatibilita

| Prohlížeč | Userscript manažer |
|---|---|
| Chromium (Chrome, Edge a další) | Tampermonkey nebo Violentmonkey |
| Firefox | Tampermonkey nebo Violentmonkey |

Obě rodiny prohlížečů jsou kompatibilní a používají stejný instalační `.user.js` odkaz.

## Instalace

1. Nainstaluj **Tampermonkey** nebo **Violentmonkey** do svého prohlížeče.
2. V rozšíření zvol **Vytvořit nový userscript**.
3. Nahraď obsah editoru celým obsahem souboru [`kick-gpu-saver.user.js`](./kick-gpu-saver.user.js) a ulož jej (`Ctrl+S`).
4. Otevři nebo obnov `https://kick.com/mikeses`.

Script nemá externí závislosti, síťová `@grant` oprávnění ani přístup k jiným doménám.

## Ovládání

V levém dolním rohu je tlačítko **GPU saver: ON/OFF**. Přepnutí je okamžité; volba se uloží do `localStorage` pod klíčem `kick-gpu-saver:enabled` a přežije reload i SPA navigaci. Pokud je úložiště blokované, optimalizace a přepínač stále fungují, pouze se volba neuloží.

Po aktualizaci Kicku se mohou názvy CSS tříd změnit. Pokud by se vzhled nebo funkce zdály problematické, nejprve porovnej stránku s **GPU saver: OFF**.

## Ověření

Podrobnosti jsou v [`TEST-RESULTS.md`](./TEST-RESULTS.md). V kontrolovaném desetisekundovém měření stejného tabu klesl průměr Chrome **3D GPU engine z 12,91 % (OFF) na 1,07 % (ON)**. Hardware video decode zůstal přibližně 9–10 %. Jde o lokální krátké měření konkrétního streamu a počítače, nikoli garantovanou úsporu na každém zařízení.

## Soubory

- `kick-gpu-saver.user.js` — výsledný script k instalaci,
- `tests/browser-e2e.js` — behaviorální prohlížečová sada,
- `TEST-RESULTS.md` — RED/GREEN průběh, funkční kontroly a GPU čísla,
- `kick-gpu-saver-on.png` — vizuální kontrola zapnuté optimalizace.
