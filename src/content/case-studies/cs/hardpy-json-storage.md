---
title: HardPy bez databáze
description: 'Nové úložiště pro open-source nástroj na testování zařízení: data v souborech JSON místo databáze.'
date: 2025-12-29
problem: HardPy, open-source nástroj pro testování zařízení, potřeboval ke svému běhu databázi CouchDB. Pro vývoj, ukázky a menší nasazení to byla zbytečná překážka.
solution: Společné rozhraní pro úložiště a k němu nová varianta, která ukládá data do souborů JSON. Panel operátora sám pozná, které úložiště se používá.
result: HardPy jde spustit bez externí databáze a stávající instalace fungují beze změny. Úprava je součástí projektu od prosince 2025.
link:
  label: Zobrazit pull request
  href: https://github.com/everypinio/hardpy/pull/239
  icon: github
---

## Problém

HardPy je knihovna v Pythonu, se kterou se staví testovací pracoviště pro zařízení. Průběh testů a výsledky ukládala do databáze CouchDB a z ní je četl i panel, který vidí operátor.

Kdo chtěl HardPy jen vyzkoušet nebo provozovat na jednom počítači, musel nejdřív zprovoznit databázový server.

## Řešení

Práce s daty byla svázaná přímo s CouchDB. Prvním krokem proto bylo oddělit, **co** se ukládá, od toho, **kam** se to ukládá. Každý druh dat (průběh testu, stav a dočasné reporty) dostal vlastní rozhraní a dvě implementace: původní pro CouchDB a novou pro soubory JSON.

Úložiště se vybírá v konfiguraci:

```toml
[database]
storage_type = "json"
storage_path = "result"
```

Na čem záleželo:

- **Zpětná kompatibilita.** Výchozí volbou zůstala CouchDB, takže se stávajícím uživatelům nic nezměnilo.
- **Bezpečný zápis.** Soubor se nahrazuje najednou, aby po přerušeném zápisu nezůstal rozepsaný.
- **Stejný panel pro obě varianty.** Panel operátora si typ úložiště zjistí sám a data načte buď z databáze, nebo přes API.

Součástí úpravy je i ukázkový projekt a dokumentace.

## Výsledek

HardPy jde spustit bez externí databáze. Výsledky jsou navíc v čitelných souborech, které se snadno archivují a sdílejí.

Úprava vyšla ve verzi 0.20.0. Později jsem na ni navázal historií testů v panelu operátora, která funguje s oběma úložišti.
