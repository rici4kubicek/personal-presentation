---
title: Ovládání dvou panelů v Orynu
description: 'Příspěvky do open-source správce souborů v Rustu: dva panely, cesta v každém z nich a přesouvatelná lišta nástrojů, nejdřív v původním okně a pak znovu v novém.'
date: 2026-12-29
problem: V open-source správci souborů Oryn sdílely dva panely jeden řádek s cestou a lišta nástrojů mohla být jen nahoře. Kdo chtěl otevřít složku z cesty druhého panelu, musel ho nejdřív vybrat.
solution: Volitelný řádek s cestou v každém panelu, lišta, která může být na kterékoli straně okna a ukazovat klávesové zkratky, a tlačítka pro kopírování a přesun do druhého panelu. Když projekt přešel na nové okno, doplnil jsem do něj dva panely, cesty i lištu.
result: Dva panely, cesta v každém z nich i přesouvatelná lišta jsou součástí Orynu od verze 0.1.4. Do 1. ledna 2027 projekt přijal 22 mých pull requestů, mimo jiné češtinu a prohlížení složek na serverech.
link:
  label: Zobrazit pull requesty
  href: https://github.com/og-response/Oryn/pulls?q=is%3Apr+author%3Arici4kubicek
  icon: github
---

## Problém

Oryn je správce souborů pro macOS, Windows a Linux napsaný v Rustu. Do projektu přispívám, jeho autorem je někdo jiný.

V původním okně uměl zobrazit dvě složky vedle sebe, ale část ovládání toho nevyužívala naplno:

- Oba panely sdílely jeden řádek s cestou, který patřil aktivnímu panelu. Kdo chtěl použít cestu druhého panelu, musel ho nejdřív vybrat.
- Lišta nástrojů byla vždy nahoře.
- Kopírování a přesun do druhého panelu měly klávesy F5 a F6, ale žádná tlačítka v liště.

## Řešení

Práci na původním okně jsem rozdělil do tří samostatných pull requestů, aby šlo každý posoudit a přijmout zvlášť:

- **[Cesta v každém panelu](https://github.com/og-response/Oryn/pull/442).** Jedno kliknutí na složku ji otevře v panelu, ke kterému cesta patří, podobně jako v Krusaderu.
- **[Přesouvatelná lišta nástrojů](https://github.com/og-response/Oryn/pull/443).** Může být nahoře, dole, vlevo nebo vpravo. Tlačítka umí ukázat i klávesové zkratky, včetně těch, které si uživatel změnil.
- **[Tlačítka pro kopírování a přesun do druhého panelu](https://github.com/og-response/Oryn/pull/444).** Dělají totéž co F5 a F6, a když je otevřený jen jeden panel, jsou neaktivní.

Na čem záleželo:

- **Žádné překvapení pro stávající uživatele.** Cesty v panelech i zkratky na tlačítkách jsou ve výchozím nastavení vypnuté a lišta začíná nahoře.
- **Testy rozhraní.** Ke každé úpravě patří testy, které okno proklikají stejně jako uživatel.
- **Rozdíly mezi systémy.** Nová tlačítka prošla testy na macOS, ale na Linuxu a Windows neprošla. Oryn tam kreslí vlastní tlačítka okna, takže na záložky zbylo méně místa a druhá byla oříznutá. Lišta se pak včas přesunula na vlastní řádek a nový test kontroloval celý rozsah šířek okna.

## Nové okno

Všechny tři pull requesty byly přijaty 29. prosince 2026 po revizi, ve které autor projektu doplnil i několik drobných oprav. Týž den ale projekt nahradil původní okno novým, které dva panely ani nastavení nemělo. Verze s mými úpravami proto nikdy nevyšla.

Autora jsem se [zeptal na plány s novým oknem](https://github.com/og-response/Oryn/issues/452) a domluvili jsme se, které části doplním. Během následujícího dne byly přijaty:

- **[Dva panely](https://github.com/og-response/Oryn/pull/466).** Každý má vlastní záložky, historii, výběr i řazení a Oryn si oba pamatuje do dalšího spuštění. Předcházela tomu [samostatná úprava kódu](https://github.com/og-response/Oryn/pull/461), která chování neměnila, aby se obojí dalo snáz posoudit.
- **[Nastavení](https://github.com/og-response/Oryn/pull/469).** Malý panel, do kterého pak přibyly další volby.
- **[Poloha lišty a zkratky na tlačítkách](https://github.com/og-response/Oryn/pull/484)** a **[cesta v každém panelu](https://github.com/og-response/Oryn/pull/489).** Ukládají se stejně jako dřív, takže platí i to, co si uživatel nastavil v původním okně.

## Výsledek

Dva panely, cesta v každém z nich i přesouvatelná lišta jsou v Orynu od verze 0.1.4, která vyšla 30. prosince 2026. Tlačítka pro kopírování a přesun do druhého panelu v novém okně zatím nejsou. Klávesy F5 a F6 ale fungují a rovnou nabídnou složku z druhého panelu.

U ovládání panelů nezůstalo. Do 1. ledna 2027 projekt přijal 22 mých pull requestů. Patří k nim třeba [hledání v podsložkách](https://github.com/og-response/Oryn/pull/488), [čeština](https://github.com/og-response/Oryn/pull/597), [prohlížení složek na serverech SFTP a FTP](https://github.com/og-response/Oryn/pull/596) a [oprava nabídky](https://github.com/og-response/Oryn/pull/593), která mohla přesunout do koše jiný soubor, než pro který byla otevřená.

Na serverech se zatím dají složky jen prohlížet. Dál pracuji na ukládání hesel do systémové klíčenky.
