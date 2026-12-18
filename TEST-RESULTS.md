# Výsledky testů — Kick GPU Saver

Datum: 2026-12-18. Testovaná stránka: `https://kick.com/mikeses`, živý stream 1280×720, Chrome na Windows.

## Automatické behaviorální testy

- Task 1 RED: bez scriptu 7/8 kontrol selhalo (`optimization style`, ambient, marquee, blur a pseudoelementy); kontrolní nevybraný filtr správně zůstal zachovaný.
- Integrační RED: `document-start` odhalil `TypeError`, protože `document.documentElement` ještě neexistoval. Jednorázový bootstrap observer tuto chybu odstranil.
- Task 1 GREEN: **8/8 PASS** a `node --check kick-gpu-saver.user.js` exit 0.
- Task 2 RED: `missing #kick-gpu-saver-toggle`.
- Persistence RED: uložené OFF nebylo aplikováno, protože `HTMLStyleElement.disabled` nastavené před připojením bylo ignorováno. Stav se nyní aplikuje až po připojení stylu.
- Výchozí stav: **16/16 PASS**.
- Reálný reload s uloženým OFF: hodnota před startem scriptu i po něm `"false"`, **16/16 PASS**.
- Odepřený `localStorage`: getter ověřeně vyhazoval `SecurityError`; optimalizace a oba kliky fungovaly, **15/15 PASS** (jedna persistence kontrola je v tomto scénáři úmyslně N/A).
- Reálná klientská navigace `/mikeses` → `/jefrycz` → zpět: právě jeden style a jedno tlačítko, stále ON a uložené `"true"`.
- Finální spuštění přímo `kick-gpu-saver.user.js` v režimu `script`: **19/19 PASS**, právě jeden style/tlačítko, aktivní stream.
- Revizí doplněná kontrola nevybraného `backdrop-filter` včetně `::before` a `::after`: záměrná globální mutace způsobila RED přesně u těchto 3 kontrol; po jejím odstranění byla celá sada opět **19/19 GREEN**.
- Syntaxe výsledného scriptu i testů: oba `node --check` příkazy exit 0.

Test pokrývá pozdě přidané ambient prvky, marquee, elementární i pseudo backdrop blur, zachování nevybraného `filter: blur(1px)`, počet tlačítek, kliky ON/OFF, ARIA stav, text, uložení a obnovení počátečního stavu.

## Funkční kontrola videa a chatu

Po čistém reloadu s aktivní optimizací:

- Video běželo před i po OFF → ON, `readyState = 4` a rozlišení zůstalo 1280×720.
- Během dvou sekund OFF ušlo video **2,028204 s**.
- Během dvou sekund ON ušlo video **2,021648 s**.
- `currentTime` vzrostlo z 8,396256 na 14,472793.
- Obsah chatu se aktualizoval.
- Přepnutí stylovalo pouze cílené prvky; samotné video se nezastavilo.
- Výsledky funkční kontroly: **7/7 PASS**.

SPA test prokázal persistenci UI a stylů. Pro deterministickou kontrolu samotného přehrávače byl použit následný čistý reload, protože Kick po testované SPA cestě zpět ponechal prázdné video elementy ve stavu načítání.

## Měření GPU

Metoda: Windows čítač `\GPU Engine(*)\Utilization Percentage`, interval 1 s, 10 vzorků pro každý stav. Stejný aktivní tab a stejný běžící stream; ostatní testované taby byly před měřením zavřené. Hodnoty níže jsou z GPU procesu Chrome; druhý zjištěný Chrome proces hlásil nulové využití.

| Pořadí / stav | 3D průměr | 3D max | Video decode průměr | Video decode max |
|---|---:|---:|---:|---:|
| ON 1 | 1,26 % | 2,68 % | 9,46 % | 9,81 % |
| OFF | 12,91 % | 15,31 % | 8,95 % | 9,21 % |
| ON 2 | 1,07 % | 1,13 % | 9,51 % | 10,06 % |

V páru OFF → ON 2 je rozdíl **−11,84 procentního bodu**, tedy přibližně **91,7 % nižší využití 3D engine** v daném vzorku. Video decode se podle očekávání významně nezměnil. Krátké lokální měření nezaručuje stejné procento při jiném obsahu, rozlišení, okně, ovladači nebo hardwaru.

Dřívější diagnostická izolace pouze ambient vrstvy při dalších otevřených tabech naměřila 3D průměr 12,64 % se zapnutou ambient vrstvou a 7,58 % bez ní. To motivovalo cílení scriptu, ale hlavním kontrolovaným výsledkem je tabulka výše.

## Vzhled a konzole

- Screenshot zapnutého stavu: `kick-gpu-saver-on.png`.
- Oba ambient canvasy měly `display: none`; běžící animace už neobsahovaly `leaderboards-marquee` ani canvas cíle.
- Vizuálně je stream i chat čitelný, tlačítko vlevo dole nic důležitého nepřekrývá.
- Závěrečná konzole obsahovala dvě chyby stránky: sandboxované `about:blank` reklamní skripty a nepodporovaný jazyk Summarizer API. Po opravě bootstrapu se žádná chyba specifická pro userscript neobjevila.

## Rozsah ověření

Ověření proběhlo přes Chrome DevTools: `document-start` injekcí pro integrační scénáře a přímým spuštěním výsledného `.user.js` souboru pro finální sadu. Skutečná instalace do konkrétního Tampermonkey/Violentmonkey profilu nebyla automatizována.
