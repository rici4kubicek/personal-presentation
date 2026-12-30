---
title: Ovládání dvou panelů v Orynu
description: 'Tři příspěvky do open-source správce souborů v Rustu: cesta v každém panelu, přesouvatelná lišta nástrojů a tlačítka pro kopírování a přesun mezi panely.'
date: 2026-12-29
problem: V open-source správci souborů Oryn sdílely dva panely jeden řádek s cestou a lišta nástrojů mohla být jen nahoře. Kdo chtěl otevřít složku z cesty druhého panelu, musel ho nejdřív vybrat.
solution: Volitelný řádek s cestou v každém panelu, lišta, která může být na kterékoli straně okna a ukazovat klávesové zkratky, a tlačítka pro kopírování a přesun do druhého panelu.
result: Všechny tři pull requesty byly přijaty v prosinci 2026. Projekt pak přešel na nové okno, které dva panely nemá, a já jsem nabídl, že do něj funkce doplním.
link:
  label: Zobrazit pull requesty
  href: https://github.com/og-response/Oryn/pulls?q=is%3Apr+author%3Arici4kubicek
  icon: github
---

## Problém

Oryn je správce souborů pro macOS, Windows a Linux napsaný v Rustu. Do projektu přispívám, jeho autorem je někdo jiný.

Uměl zobrazit dvě složky vedle sebe, ale část ovládání toho nevyužívala naplno:

- Oba panely sdílely jeden řádek s cestou, který patřil aktivnímu panelu. Kdo chtěl použít cestu druhého panelu, musel ho nejdřív vybrat.
- Lišta nástrojů byla vždy nahoře.
- Kopírování a přesun do druhého panelu měly klávesy F5 a F6, ale žádná tlačítka v liště.

## Řešení

Práci jsem rozdělil do tří samostatných pull requestů, aby šlo každý posoudit a přijmout zvlášť:

- **[Cesta v každém panelu](https://github.com/og-response/Oryn/pull/442).** Jedno kliknutí na složku ji otevře v panelu, ke kterému cesta patří, podobně jako v Krusaderu.
- **[Přesouvatelná lišta nástrojů](https://github.com/og-response/Oryn/pull/443).** Může být nahoře, dole, vlevo nebo vpravo. Tlačítka umí ukázat i klávesové zkratky, včetně těch, které si uživatel změnil.
- **[Tlačítka pro kopírování a přesun do druhého panelu](https://github.com/og-response/Oryn/pull/444).** Dělají totéž co F5 a F6, a když je otevřený jen jeden panel, jsou neaktivní.

Na čem záleželo:

- **Žádné překvapení pro stávající uživatele.** Cesty v panelech i zkratky na tlačítkách jsou ve výchozím nastavení vypnuté a lišta začíná nahoře.
- **Testy rozhraní.** Ke každé úpravě patří testy, které okno proklikají stejně jako uživatel.
- **Rozdíly mezi systémy.** Nová tlačítka prošla testy na macOS, ale na Linuxu a Windows neprošla. Oryn tam kreslí vlastní tlačítka okna, takže na záložky zbylo méně místa a druhá byla oříznutá. Lišta se teď včas přesune na vlastní řádek a nový test kontroluje celý rozsah šířek okna.

## Výsledek

Všechny tři pull requesty byly přijaty 29. prosince 2026 po revizi, ve které autor projektu doplnil i několik drobných oprav.

Týž den projekt nahradil původní okno novým, které zatím nemá dva panely ani nastavení. Verze s mými úpravami proto nikdy nevyšla a v aktuálním vydání nejsou. Volby pro cesty v panelech a pro lištu nástrojů ale v jádru aplikace zůstaly.

Autora jsem se [zeptal na plány s novým oknem](https://github.com/og-response/Oryn/issues/452) a nabídl pomoc s doplněním chybějících částí. Začít chci malým panelem nastavení.
