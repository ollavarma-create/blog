---
title: Kun lämpökeskus alkaa kertoa tarinaansa – Ouman EH-203 ja käyttöveden käyttäytyminen
date: 2026-12-04
draft: false
description: Ouman EH-203:n, ESPHomen, Home Assistantin ja InfluxDB:n avulla tutkitaan lämpimän käyttöveden säätöä, ennakointimittausta ja kiertovesipumpun vaikutusta lämpötiloihin.
slug: ouman-eh203-kayttoveden-monitorointi
categories:
- engineering
tags:
- Ouman EH-203
- ESPHome
- Home Assistant
- InfluxDB
- Kaukolämpö
- Grundfos
- Käyttövesi
- Säätötekniikka
- Energiatehokkuus
- Kotiautomaatio
- Rakennusautomaatio
keywords:
- Ouman EH-203
- LV kiertovesi
- käyttöveden ennakointimittaus
- kiertovesipumppu
- lämpimän käyttöveden säätö
- Home Assistant
- ESPHome
contentType: case-study
featured: false
status: active
---


# Kun lämpökeskus alkaa kertoa tarinaansa – Ouman EH-203 ja käyttöveden käyttäytyminen

Ouman EH-203:n Home Assistant -integraatio on ollut tuotantokäytössä vasta lyhyen aikaa, mutta se on jo tarjonnut uudenlaisen näkymän kiinteistön lämmitysjärjestelmän toimintaan.

Aikaisemmin lämpökeskuksen toimintaa pystyi tarkastelemaan lähinnä säätimen LCD-näytöltä. Nyt mittausarvot tallentuvat automaattisesti, ja järjestelmän käyttäytymistä voidaan analysoida myös jälkikäteen.

Ensimmäinen kiinnostava havainto liittyi lämpimän käyttöveden kiertoon.

## Yllättävä lämpötilan pudotus

Lämpimän käyttöveden kiertoveden lämpötila pysyi yön aikana hyvin tasaisesti noin 43 asteessa. Päivällä ja erityisesti aamuisin lämpötilassa esiintyi kuitenkin voimakkaita ja lyhytaikaisia pudotuksia.

Alimmillaan mittaus näytti vain 13,8 °C.

![Kiertovesi suihkun aikana](kiertovesi-14.png)
*Aamulla suihkun aikana Oumanin T8-mittaus laski 13,8 asteeseen.*

Ensimmäinen epäily kohdistui kiertovesijärjestelmän hydrauliseen toimintaan. Olisiko kyseessä viallinen takaiskuventtiili, riittämätön kiertovesipumpun teho tai kylmän veden takaisinvirtaus?

Mittausaineiston perusteella pudotukset liittyivät selvästi lämpimän käyttöveden kulutukseen, esimerkiksi suihkussa käyntiin.

## Mitä anturi todellisuudessa mittaa?

Oumanin käsikirjan tarkempi lukeminen antoi ilmiölle selityksen.

Mittaus T8 ei ole yksinomaan kiertoveden paluulämpötilan mittaus, vaan myös käyttöveden säädössä hyödynnettävä ennakointimittaus.

![Lämpötilasensorit putkistossa](lampotila-sensorit.jpg)
*Kuvassa säätöventtiilien toimilaitteet ja mustilla kiinnityspannoilla putkien pintaan asennetut lämpötila-anturit.*

Kun lämmintä käyttövettä ei kuluteta, mittaus kuvaa kiertoveden paluulämpötilaa. Kulutuksen aikana se voi puolestaan kuvata lämmönsiirtimen sisäistä lämpötilaa tai kylmän veden ja palaavan kiertoveden sekoittunutta lämpötilaa.

Säädin hyödyntää tätä tietoa ennakoidessaan lämpimän käyttöveden kasvavaa lämmöntarvetta.

Alun perin mahdolliselta vialta näyttänyt ilmiö osoittautuikin valmistajan dokumentaation mukaiseksi toiminnaksi.

Tämän havainnon perusteella myös kehittämieni ESPHome-integraation ja Ouman EH-203 Managerin mittausnimikkeitä tullaan tarkentamaan tulevissa julkaisuissa.

## Kuinka nopeasti säädin reagoi?

Jatkuva monitorointi mahdollisti myös käyttöveden säätövasteen tarkastelun.

Suihkun aikana käyttöveden menolämpötila laski hetkellisesti noin 50 asteeseen. Ouman reagoi avaamalla säätöventtiiliä ja palautti lämpötilan normaalille tasolle noin 30 sekunnissa.

![Menoveden vaihtelua](menovesi-58.png)
*Menoveden lämpötilan notkahdus suihkun aikana.*

Venttiilin ohjaus jäi alle 30 prosentin, mutta menoveden lämpötila palautui tästä huolimatta tavoitetasolle.

![Venttiilin ohjaus](venttiili-alle30.png)
*LV-venttiilin ohjaus suihkun aikana.*

Suurempi venttiilin avautuma ei siis välttämättä tarkoittaisi parempaa säätötulosta.

Jatkuva mittaus paljastaa myös käyttöveden menolämpötilan säännöllisen, jaksottaisen vaihtelun. Vaikka käyttöveden asetusarvo on 55 °C, hetkellinen lämpötila vaihtelee tyypillisesti noin 51–60 °C:n välillä.

Kyseessä on kiinnostava jatkotutkimuksen kohde, sillä pelkästään keskimääräisen lämpötilan tarkastelu ei paljastaisi tätä säätöjärjestelmän ominaisuutta.

## Kiertovesipumpun vaikutus

Lämpökeskuksen käyttöveden kiertovesipumppuna toimii Grundfos ALPHA2 25-40 N 180.

![Grundfos kiertovesipumput](grundfos-pumput.jpg)
*Pumppu P1 on kuuman käyttöveden (LV) pumppu, P2 on lattialämmityksen pumppu.*

Pumppu oli pitkään ollut vakionopeusasetuksella II. Kokeilun vuoksi nostin nopeuden asetukselle III muuttamatta muita lämpökeskuksen säätöparametreja.

| Mittaus | Nopeus II | Nopeus III |
|---|---:|---:|
| Pumpun sähköteho | 9 W | 21–22 W |
| T8 ilman käyttöveden kulutusta | 43,2 °C | 46,1 °C |

Kiertoveden mitattu lämpötila nousi lähes kolme astetta.

Suuremmalla kiertovirtauksella vesi viipyy putkistossa lyhyemmän aikaa ja ehtii jäähtyä vähemmän. Samalla on kuitenkin huomioitava pumpun lisääntynyt sähkönkulutus ja mahdollinen putkiston lämpöhäviöiden kasvu.

Osa käyttövesiputkiston luovuttamasta lämpöenergiasta päätyy rakennuksen lämmitykseen. Talvella se voi vähentää muun lämmityksen tarvetta, mutta kesällä sama lämpö voi olla tarpeetonta.

Koska mittaustiedot tallentuvat Home Assistantin lisäksi InfluxDB 2.x -aikasarjatietokantaan, voidaan samaan kuvaajaan yhdistää useita mittauksia.

Alla olevassa kuvaajassa vaaleansininen käyrä kuvaa LV-venttiilin ohjausprosenttia, oranssi lämpimän käyttöveden menolämpötilaa (T7) ja violetti kiertovesi- ja ennakointimittausta (T8).

Kuvaajan oikeassa reunassa näkyy, kuinka lämpimän käyttöveden juoksuttaminen kasvattaa LV-venttiilin ohjausta samalla, kun ennakointimittauksen lämpötila laskee. Menoveden lämpötila palautuu nopeasti normaalille tasolle.

Kuvaajasta voidaan havaita myös kiertovesipumpun nopeuden nostamisen vaikutus T8-mittauksen perustasoon.

![InfluxDB kuvaaja mittauksista](influxdb-view.png)
*InfluxDB 2.x -kuvaaja, jossa mittaukset on aggregoitu minuutin keskiarvoiksi. Puuttuvien mittauspisteiden väliset viivat eivät välttämättä kuvaa todellista lämpötilakehitystä.*


## Mittaako pinta-anturi veden todellista lämpötilaa?

Lämpökeskuksen lämpötila-anturit on kiinnitetty metalliputkien ulkopinnoille.

Tällaisen mittauksen tarkkuuteen voivat vaikuttaa anturin lämpökontakti, ympäröivän ilman lämpötila, putken eristys ja mittauspisteen sijainti.

Halusin siksi tehdä mahdollisimman yksinkertaisen riippumattoman mittauksen.

Käytin tavallista digitaalista kinkunpaistomittaria ja mittasin lämpimän käyttöveden lämpötilan lämpökeskuksesta kauimpana sijaitsevasta vesipisteestä.

![Veden lämpötila kauimmaisessa vesipisteessä](kuumavesi-kinkkumittari.jpg)
*Kuuman veden lämpötila kinkunpaistomittarilla mitattuna.*

Veden lämpötila nousi kauimmaisessa vesipisteessä 51 asteeseen, kun Oumanin käyttöveden asetusarvo oli 55 °C.

Tulos antaa myös hyödyllisen vertailukohdan, mutta ei vielä kerro kiertoveden todellista paluulämpötilaa. Myös mittarin tarkkuuteen liittyy epävarmuutta.

Käyttöveden lämpötilalla on merkitystä myös legionellabakteerin kasvun ehkäisemisessä, joten todellisen paluulämpötilan selvittäminen jää edelleen yhdeksi jatkotutkimuksen kohteeksi.

## Seuraavat tutkimuskohteet

Oumanin käsikirjan mukaan käyttöveden tehdasasetus on 58 °C. Nykyinen asetus on 55 °C.

Yksi mahdollinen jatkokoe on asetusarvon nostaminen tehdasasetukseen ja sen vaikutusten seuraaminen.

Samalla on mahdollista tarkastella Salon Kaukolämmön integraation kautta saatavaa kaukolämmön tulolämpötilaa, käyttöveden säätöventtiilin toimintaa ja kiertoveden lämpötilaa.

![Salon Kaukolämmön integraatiosta saatava tieto](kaukolampo-dashboard.png)
*Tekemäni Salon Kaukolämpö API-integraation dashboard-näkymää. Tuntimittauksen heittely johtuu API-rajapinnan käyttäytymisestä.*

Käytettävissä on nyt huomattavasti enemmän tietoa kuin aikaisemmin, eikä säätömuutoksia tarvitse tehdä pelkästään oletusten perusteella.

## Monitoroinnin todellinen arvo

Tämän tutkimuksen tarkoituksena ei ole osoittaa, että järjestelmä olisi täydellisesti optimoitu. Kaikkiin kysymyksiin ei vielä ole vastauksia.

Olennaisempaa on se, että järjestelmän toimintaa voidaan nyt havainnoida, muodostaa hypoteeseja, tehdä hallittuja muutoksia ja arvioida niiden vaikutuksia mitatun tiedon perusteella.

Yli 20 vuotta vanhan lämmönsäätimen ei tarvitse olla moderni IoT-laite, jotta sitä voitaisiin tutkia moderneilla menetelmillä.

Joskus suurin parannus ei synny itse järjestelmän muuttamisesta, vaan siitä, että ymmärrämme paremmin, miten olemassa oleva järjestelmä toimii.

## Projektit ja lähteet


- [Ouman EH-203 – vanhasta lämmönsäätimestä osaksi älykotia](https://ollavarma-create.github.io/blog/fi/posts/ha-esphome-ouman/)
- [Ouman EH-203 Manager – vanhalle lämmönsäätimelle uusi elämä](https://ollavarma-create.github.io/blog/fi/posts/ouman-eh203-manager/)
- [Ouman EH-203 -säädin Home Assistantiin ilman Modbus-korttia](https://ollavarma-create.github.io/blog/fi/posts/ouman-trend-windows11/)
- [Ouman EH-203:n LCD-näytön korjaus – zebrakumit, kontaktit ja hauras muovi](https://ollavarma-create.github.io/blog/fi/posts/ouman-eh203-n%C3%A4yt%C3%B6n-korjaus/)
- [Ouman EH-203 ESPHome -integraatio](https://github.com/ollavarma-create/ha-esphome-ouman-eh203)
- [Ouman EH-203 Manager](https://github.com/ollavarma-create/ouman-eh203)
- [Salon Kaukolämpö – Home Assistant -integraatio](https://ollavarma-create.github.io/blog/fi/posts/ha-salo-district-heating/) 
- Ouman EH-203 -käsikirja, sivut 7–9
