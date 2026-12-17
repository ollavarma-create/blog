---
title: "Digitaalista arkeologiaa – Hiltsu.fi:n paluu Raspberry Pi:lle"
date: 2026-12-17
draft: false
translationKey: hiltsuarchive-digital-archaeology
description: "Vanhojen Plesk-varmuuskopioiden, Joomla-artikkelien ja dokumenttien palauttaminen paikalliseksi SHA-256- ja SQLite-pohjaiseksi arkistoksi."
tags: [digital-sovereignty, raspberry-pi, linux, python, sqlite, backups, digital-preservation]
categories: [engineering]
contentType: case-study
featured: false
status: active
---

Vuonna 1985 suoritin yleisluokan radioamatööritutkinnon. Ensimmäisellä yrityksellä en muistanut, miten transistorilla toteutetun VFO:n kytkentä piirretään. Yli neljä vuosikymmentä myöhemmin löysin pitkään etsimäni pätevyystodistuksen paikallisesta verkkosovelluksesta – en viranomaisen pilvipalvelusta vaan omalta Raspberry Pi:ltäni.

Todistus oli digitoitu vanhalle Hiltsu.fi-sivustolleni ja säilynyt sen varmuuskopioissa. Sen löytyminen oli konkreettinen muistutus siitä, ettei digitaalisen aineiston arvoa voi mitata käytöstä poistuneen ohjelmiston iällä.

## Kun verkkosivuston ylläpito loppuu

Hiltsu.fi oli henkilökohtaisen verkkosivustoni lisäksi kokonaisuus, johon kuului sukututkimusta, Sukuseura Hiltunen ry:n aineistoa, geneettistä sukututkimusta ja ammatillisia kirjoituksia. Sivustot käyttivät Joomlaa, MySQL:ää ja Plesk-palvelinympäristöä.

Joulukuussa 2013 tapahtunut tietomurto oli keskeinen syy domainin alasajoon. Muistikuvani mukaan myös korvaavan WordPress-sivuston suorituskyky palveluntarjoajan ympäristössä oli riittämätön. En halunnut käyttää aikaani jatkuvaan hyökkäysten torjuntaan. Löydetty 17.12.2013 päivätty WordPress-tietokantavedos sisältää kolme julkaistua artikkelia ja yhdeksän sivua, mikä sopii keskeneräiseen kokeiluun.

Tietomurron tekijää ja motiivia ei ole tässä työssä selvitetty. Niitä koskevat oletukset eivät ole forensisia johtopäätöksiä.

## Varmuuskopio ei ole sama asia kuin palautettu tieto

Ulkoiselta levyltä löytyi kymmenen Plesk-varmuuskopiota vuosilta 2008–2011, yhteensä noin 4,8 GiB. Ne olivat pääosin tiedostopäätteettömiä, sisäkkäisiä MIME-rakenteita, jotka sisälsivät muun muassa TAR-arkistoja, SQL-vedoksia ja Maildir-sähköposteja.

Ensimmäinen Pythonin MIME-dekoodaukseen perustunut purkukokeilu muutti binääristä sisältöä. Korvasimme sen tavutasolla toimivalla purkutyökalulla. Vanhojen TAR-tiedostonimien merkistöongelma ratkaistiin säilyttämällä alkuperäiset tavut SQLite BLOB -kentissä luettavan polun rinnalla.

Yhdeksän kopiota saatiin indeksoitua. Yhdestä, 31.3.2010 aamulla tehdystä kopiosta, puuttui ulomman MIME-rakenteen lopetus. Myöhemmin samana aamuna tehty suurempi kopio oli käsiteltävissä. Keskeneräinen kopio säilytettiin sellaisenaan; sen mahdollisia yksilöllisiä sisältöjä ei tutkittu loppuun.

## Tietokannat ilman vanhaa verkkopalvelinta

Joomla-tietokannat palautettiin verkottomiin MySQL-kontteihin. Vanhaa PHP-koodia ei käynnistetty. Kymmenestä Joomla-tietokantaversiosta vietiin kaikki artikkelirivit JSON-muotoon, myös roskakoriin siirretyt kirjoitukset.

| Sivusto | Tietueita | HTML-sisältöjä | Normalisoituja tekstisisältöjä |
|---|---:|---:|---:|
| Hiltsu.fi | 180 | 79 | 61 |
| Jobsearch | 86 | 43 | 43 |
| Sukututkimus | 36 | 14 | 13 |
| Sukuseura | 96 | 60 | 48 |
| Yhteensä | 398 | 196 | 165 |

Vain kahden artikkelitunnisteen normalisoitu teksti muuttui vertailukelpoisissa tilannevedoksissa. Molemmat olivat tervetuloa-sivuja, joiden muutokset vaikuttivat tavanomaisilta ylläpitopäivityksiltä. Tämä ei sulje pois haitallisia muutoksia HTML-koodissa, palvelintiedostoissa tai käyttäjätileissä.

## Sisältöosoitteinen arkisto

Sama tiedosto voi esiintyä lukuisissa varmuuskopioissa. Sen sijaan, että kopioisimme kaikki tiedostot uudelleen, laskimme niiden SHA-256-tunnisteet. SQLite säilyttää alkuperäiset polut ja ajankohdat, mutta jokainen yksilöllinen tavusisältö tallennetaan vain kerran.

![Sisältöosoitteisen tallennuksen vertailu](storage.svg)

| Mittari | Tulos |
|---|---:|
| Historialliset tiedostoviittaukset | 218 603 |
| Yksilölliset sisältöobjektit | 14 383 |
| Indeksoitu tiedostodata ennen deduplikointia | 4,069 GiB |
| Sisältöobjektit deduplikoinnin jälkeen | 1,357 GiB |
| Levytilasäästö | 66,66 % |

Kaikki 14 383 objektia läpäisivät SHA-256-tarkistuksen Fedorassa. Lisäksi palautimme koeluonteisesti 45 Sukuseuran dokumenttia suoraan objektivarastosta. Alkuperäisiä varmuuskopioita ei poistettu. Indeksi ei kata täydellisesti esimerkiksi tiedostojen omistajia, oikeuksia tai symbolisia linkkejä.

## HiltsuArchive 0.4

Rakensimme Pythonilla paikallisen selainliittymän, joka käyttää SQLite FTS5 -hakua. Indeksi sisältää 165 Joomla-tekstisisältöä, 57 sähköpostisisältöä, 51 PDF-dokumenttia ja 41 tekstitiedostoa. Yksi yli 16 MiB:n sähköposti jätettiin kokotekstihaun ulkopuolelle, mutta sen alkuperäinen sisältö säilyi.

Sovelluksella voi hakea tiedostoja, tarkastella historiallisia lähteitä, selata artikkeleita, vertailla versioita ja palauttaa alkuperäisiä tiedostoja. Vanhaa HTML:ää ei suoriteta sellaisenaan eikä ulkoisia kuvia ladata. Vanhempien SQL-vedosten artikkelisisältöjä ei ole vielä kaikkia normalisoitu hakua varten.

Sovellus siirrettiin Raspberry Pi 4:lle systemd-palveluksi. Molempien SQLite-tietokantojen eheystarkistukset palauttivat `ok`, ja palvelu oli aktiivinen sekä asetettu käynnistymään automaattisesti. Se toimii rajatussa sisäverkossa ilman erillistä käyttäjätunnistusta. Tämä on oman ympäristöni tietoinen ratkaisu, ei suositus julkiselle palvelulle: kaikki palveluun pääsevät lähiverkon laitteet voivat lukea aineistoa.

Keskeneräinen WordPress-kokeilu säilytettiin SQL-vedoksena. Aiemmin palautettu WordPress-blogi ja Pegasus Mail- sekä Outlook-arkistot jätettiin erillisiin toimiviin järjestelmiinsä. Kaiken yhdistäminen ei ole itseisarvo.

## Informaatio ja teknologia ovat eri asioita

Vanhat julkaisujärjestelmät eivät ole säilyttämisen itseisarvo. Olennaista on, että informaatio, sen alkuperä ja historiallinen konteksti säilyvät. Avoimet tiedostomuodot, paikallinen käsittely, tarkistussummat ja vähäinen määrä riippuvuuksia auttavat siinä.

Vuonna 2013 suljettu sivusto ei palannut verkkoon sellaisenaan. Sen sijaan sen sisältö sai uuden, kevyemmän elämän. Ja minä sain takaisin radioamatöörin pätevyystodistukseni.
