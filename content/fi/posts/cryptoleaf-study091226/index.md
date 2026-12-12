---
title: Kun salainen viesti ei suostunut katoamaan
date: 2026-12-09
draft: false
translationkey: crytpleaf-studyday091226
slug: cryptoleaf-steganografiatutkimus
description: Kuinka Windowsin päivittämisestä ja keltaisesta korostuskynästä käynnistyi tuhansien kokeiden steganografiatutkimus yhteistyössä tekoälyn kanssa.
tags:
- Cryptoleaf
- Steganografia
- Tekoäly
- ChatGPT
- DWT
- QIM
- Tutkimus
- Teknologia
- Ohjelmistokehitys
categories:
- engineering
- research
contentType: experimental-research
featured: true
status: active
---

# Kun salainen viesti ei suostunut katoamaan – keltaisesta korostuskynästä steganografiatutkimukseen

## Kaikki alkoi Windowsin päivittämisestä

Eilen, 8. joulukuuta 2026, päivittelin Windowsia. Koska päivitysten yhteydessä joutuu toisinaan odottelemaan, aloin aikani kuluksi leikkiä kehittämälläni Cryptoleaf-sovelluksella Windows-ympäristössä.

Cryptoleaf on steganografiasovellus, jolla kuvaan voidaan piilottaa salattu viesti siten, ettei viestin olemassaolo ole silmin havaittavissa.

Mieleeni tuli yksinkertainen kysymys: mitä tapahtuu, jos kuvaa muokataan sen jälkeen, kun siihen on piilotettu viesti?

Aloitin keltaisella korostuskynällä. Sitten piirsin kuvan päälle viivoja ja tein erilaisia merkintöjä. Yllätyksekseni viesti oli edelleen palautettavissa salasanalla Kerttu.

![Värillisiä viivoja](encrypted-colorlines.jpg)

*Salattu viesti aukeaa oikein näin sotkuisesta kuvasta.*


Kokeilin seuraavaksi voimakkaampia muokkauksia. Tekoälyn avulla poistin kuvasta kynttilöitä ja lopulta myös koiramme Kertun.

![Kynttilä poistettu kuvasta](encrypted-candle-removed.jpg)
![Kerttu koira poistettu kuvasta](encryped-dog-ai-removed.jpg)

*Windowsin kuvaeditorilla poistettu kynttilä ja lopulta koira. Edelleen salattu viesti aukeaa!*

Viesti säilyi edelleen.

Sen sijaan eräät huomattavasti vähäisemmiltä vaikuttavat muutokset, kuten kuvan kirkkauden muuttaminen tai kiertäminen, estivät viestin palautumisen.

Miksi?

Tästä kysymyksestä käynnistyi tutkimus, jonka laajuutta en vielä siinä vaiheessa osannut arvata.

## Kun kokeileminen muuttuu tutkimukseksi

Satunnaiset kokeet ovat hyvä tapa löytää kiinnostavia ilmiöitä, mutta niiden perusteella ei vielä voi tehdä kovin pitkälle meneviä johtopäätöksiä.

Aloimme ChatGPT:n kanssa suunnitella järjestelmällisiä tutkimuksia. Vakioimme lähdekuvan, piilotetun viestin, ohjelmistoversion ja tutkimusympäristön. Muutimme yhtä ominaisuutta kerrallaan ja tallensimme tulokset myöhempää analysointia varten.

Jokainen tutkimus herätti uusia kysymyksiä, joiden perusteella suunnittelimme seuraavan koesarjan.

Tutkimuksen aikana Cryptoleafin varsinaiseen tuotantokoodiin ei tehty muutoksia. Tarkoituksena oli ymmärtää olemassa olevan algoritmin toimintaa ennen sen kehittämistä.

## Vaurion määrä ei kerro koko totuutta

Ensimmäinen merkittävä havainto liittyi siihen, miten vaurio jakautuu kuvassa.

Kun kuvasta peitettiin satunnaisesti valittuja 32 × 32 pikselin alueita mustalla, viestin palautumisen 50 prosentin raja oli noin 13,78 prosenttia kuva-alasta.

Kun sen sijaan peitettiin yksittäisiä satunnaisesti valittuja pikseleitä, vastaava raja oli vain noin 2,18 prosenttia.

![Viestin palautuminen satunnaisten pikseli- ja lohkovaurioiden kasvaessa](01-damage-thresholds.svg)

*Kuva 1. Mustien 32 × 32 pikselin lohkojen ja yksittäisten pikselien aiheuttamien vaurioiden vertailu. RD50 kuvaa tässä tutkimuksessa arvioitua vauriopeittoa, jolla viestin palautumisen onnistumisaste on 50 prosenttia.*

Miten on mahdollista, että pienten, lähes huomaamattomien vaurioiden vaikutus on suurempi kuin laajojen mustien alueiden?

Selitys löytyi Cryptoleafin käyttämästä diskreetistä wavelet-muunnoksesta (DWT).

Nykyinen algoritmi tallentaa informaatiota kertoimiin, joiden muodostamiseen osallistuvat 4 × 4 pikselin alueet. Laaja yhtenäinen vaurio tuhoaa informaatiota paikallisesti, mutta hajautettu pikselivaurio voi vaikuttaa huomattavasti suurempaan määrään näitä kertoimia.

![Palautumisaste eri kokoisilla vauriolohkoilla](02-spatial-scale.svg)

*Kuva 2. Vauriolohkon koon vaikutus palautumiseen 5, 10 ja 15 prosentin peitolla. Erityisen selvä muutos tapahtuu 2 × 2 ja 4 × 4 pikselin lohkojen välillä.*

Tutkimuksessa kävi myös ilmi, että vaurioalueen siirtäminen vain yhdellä tai kahdella pikselillä suhteessa tähän ruudukkoon saattoi muuttaa lopputuloksen täysin.

![Vauriokuvion kohdistuksen vaikutus Haar-muunnoksen ruudukossa](03-grid-phase.svg)

*Kuva 3. Samojen 4 × 4 pikselin vauriomaskien siirtäminen suhteessa Haar-muunnoksen LL2-ruudukkoon. Kymmenen prosentin peitolla kaikki 30 koetta onnistuivat ruudukkoon kohdistettuina, mutta yksikään 270 kokeesta ei onnistunut, kun maskia siirrettiin sekä vaaka- että pystysuunnassa.*

Kuvan visuaalinen laatu ja siihen piilotetun informaation säilyminen ovat siis kaksi eri asiaa.

### Myös vaurion väri vaikuttaa

Seuraavaksi tutkimme, muuttuuko viestin palautuminen, jos täsmälleen samat pikselit peitetään eri harmaasävyillä. Tulokset olivat yllättäviä: 2,5 prosentin pikselipeitolla musta väri mahdollisti palautumisen vain yhdessä kokeessa 30:stä, mutta harmaasävy 64 kaikissa 30 kokeessa.

![Satunnaisten pikselivaurioiden palautumisaste eri harmaasävyillä](04-pixel-fill.svg)

*Kuva 4. Viestin palautuminen eri harmaasävyillä ja vauriopeitoilla. Kullakin peittotasolla käytettiin samoja maskeja eri harmaasävyjen vertailuun.*

Ratkaisevaa ei siis ole yksin vaurion aiheuttaman muutoksen suuruus, vaan myös se, miten muutos vaikuttaa informaatiota kantavien kertoimien kvantisointiin.

## Kirkkauden muuttaminen paljasti matemaattisen ilmiön

Yksi tutkimuksen kiinnostavimmista vaiheista oli koko kuvan kirkkauden muuttaminen.

Cryptoleaf käyttää informaation tallentamisessa QIM-menetelmää (Quantization Index Modulation). Yksinkertaistettuna informaatiota tallennetaan muuttamalla kertoimia siten, että niiden kvantisoidut arvot edustavat nollia tai ykkösiä.

Algoritmin perusteella pystyimme ennustamaan, että kirkkauden muuttaminen voisi aiheuttaa jaksollisen ilmiön.

Ja juuri näin tapahtui.

Kun kuvan kirkkautta lisättiin kahdeksalla harmaasävyaskeleella, kaikki enemmistöäänestyksen jälkeen luetut 2 088 pakettibittiä muuttuivat vastakkaisiksi.

Kun kirkkautta lisättiin 16 askeleella, alkuperäinen viesti oli jälleen palautettavissa.

Myös 32 askeleen kirkkauslisäyksellä viesti palautui.

Kyseessä ei siis ollutkaan yksinkertainen informaation asteittainen tuhoutuminen, vaan matemaattisesti ennustettava kvantisointihilan jaksollinen käyttäytyminen.

Todellisessa kuvassa ilmiötä monimutkaistavat muun muassa pikseliarvojen leikkautuminen ja värimuunnokset. Silti mittaustuloksissa näkyi selvästi teorian ennustama käyttäytyminen.

![Bittivirheiden ja viestin palautumisen jaksollisuus kirkkausmuutoksissa](05-offset-phase.svg)

*Kuva 5. Kirkkausmuutosten vaikutus bittivirheisiin ja viestin palautumiseen. Noin kahdeksan harmaasävyaskeleen välein kvantisoinnin pariteetti vaihtuu, ja 16 askeleen välein se palaa lähtötilansa mukaiseen pariteettiin ideaalitapauksessa. Leikkautuminen tekee todellisesta vasteesta epäsymmetrisen.*

## Onko informaatio kadonnut vai emmekö vain löydä sitä?

Geometristen muutosten tutkimus tuotti ehkä koko tutkimuspäivän merkittävimmän havainnon.

Nykyinen Cryptoleaf ei pystynyt palauttamaan viestiä edes silloin, kun tutkimuskuvaa kierrettiin vain neljännesasteen verran.

Mutta mitä tapahtuu, jos kuva kierretään takaisin?

Tutkimme 40 erilaista nollasta poikkeavaa kiertokulmaa välillä −5 ja +5 astetta. Yhdessäkään tapauksessa normaali dekoodaus ei onnistunut.

Kun kuvalle tehtiin tunnettu käänteiskierto, viesti palautui kaikissa 40 tapauksessa.

Vastaavia tuloksia saatiin pikselisiirtymillä, kuvasuhteen muutoksilla ja peilauksilla.

Kaikkiaan geometrisia testitapauksia oli 121. Nykyinen dekooderi onnistui niistä 21 tapauksessa, mutta kun alkuperäinen geometrinen muunnos tunnettiin ja korjattiin, onnistuneiden palautusten määrä nousi 117:ään.

![Geometristen muunnosten palautuminen kolmella dekoodausmenetelmällä](06-geometric-recovery.svg)

*Kuva 6. Nykyisen automaattisen dekoodauksen, tunnetun alkuperäisen kuvakoon ja tunnetun käänteismuunnoksen vertailu. Kuvaaja havainnollistaa, kuinka suuri merkitys oikean geometrisen kohdistuksen löytämisellä on.*

Tämä ei vielä tarkoita, että ohjelmisto osaisi automaattisesti tunnistaa kaikki nämä muunnokset. Se osoittaa kuitenkin, että suuri osa informaatiosta oli edelleen olemassa.

Ongelma ei ollutkaan informaation katoaminen, vaan sen löytäminen.

## Voisiko vanhoja kuvia palauttaa paremmin?

Tutkimuksen viimeisessä vaiheessa tarkastelimme itse dekoodausprosessia.

Cryptoleaf tallentaa jokaisesta bitistä yhdeksän kopiota. Nykyinen dekooderi päättelee bitin arvon enemmistöäänestyksellä.

Mutta ovatko kaikki yhdeksän ääntä yhtä luotettavia?

Kokeilimme vaihtoehtoisia menetelmiä, joissa bittikopioille annetaan erilaisia painoarvoja niiden arvioidun luotettavuuden perusteella.

Tulokset eivät olleet yksiselitteisiä. Joissakin tilanteissa uusi menetelmä toimi paremmin, toisissa huonommin.

Kun säilytimme nykyisen menetelmän ja hyödynsimme vaihtoehtoisia menetelmiä sen rinnalla, saimme kuitenkin selvästi paremman lopputuloksen.

| Dekoodausmenetelmä | Onnistuneet palautukset |
|---|---:|
| Nykyinen enemmistöäänestys | 443/941 |
| Vaihtoehtoisten menetelmien yhdistelmä | 520/941 |

Saimme palautettua 77 sellaista viestiä, joiden palauttaminen nykyisellä äänestysmenetelmällä epäonnistui.

Suhteellinen parannus oli 17,38 prosenttia tässä tutkimusaineistossa. Kaikki onnistuneet palautukset varmennettiin AES-GCM-autentikoinnilla ja vertaamalla palautettua viestiä alkuperäiseen.

![Vaihtoehtoisten dekoodausmenetelmien onnistuneet palautukset](07-decoder-comparison.svg)

*Kuva 7. Kovan enemmistöäänestyksen, pehmeiden painotusmenetelmien ja virheenkorjausta hyödyntävien vaihtoehtojen vertailu. Kaikkien tutkittujen menetelmien yhdistelmä tuotti eniten varmennettuja palautuksia.*

Tutkimuksessa käytettiin tunnettua kuvakokoa ja tarvittaessa tunnettuja geometrisia korjauksia. Kyseessä ei siis vielä ole uuden automaattisen dekooderin suorituskykymittaus.

Erityisen kiinnostavaa on, ettei parannus edellyttänyt piilotetun informaation tallentamista uudelleen.

Tulevaisuudessa myös jo olemassa olevien Cryptoleaf-kuvien palauttaminen saattaa onnistua aikaisempaa paremmin.

## Ihmisen ja tekoälyn yhteistyö tutkimuksessa

Tämä tutkimus on mielestäni hyvä esimerkki siitä, miten generatiivista tekoälyä voidaan hyödyntää aivan muuhunkin kuin tekstien tai ohjelmakoodin tuottamiseen.

Tutkimuksen lähtökohtana oli oma uteliaisuuteni ja käytännössä tekemäni havainnot. ChatGPT auttoi muodostamaan hypoteeseja, suunnittelemaan koeasetelmia, kirjoittamaan tutkimusskriptejä, analysoimaan mittausaineistoa ja tulkitsemaan tuloksia matemaattisesti.

Suoritin kokeet omassa tutkimusympäristössäni ja toimitin tulokset takaisin analysoitaviksi.

Kyseessä oli jatkuva takaisinkytkentä:

Havainto → hypoteesi → koe → mittaus → analyysi → uusi hypoteesi.

Olennaista ei ollut yksittäisen tekoälyvastauksen oikeellisuus, vaan mahdollisuus kehittää ymmärrystä vaiheittain todellisten mittaustulosten perusteella.

Lopulta jouduimme jopa muuttamaan tutkimusaineiston siirtotapaa, koska ChatGPT Plus -tilaukseni liitetiedostojen latausraja tuli vastaan. Seuraaviin tutkimusskripteihin lisättiin automaattinen ZIP-paketointi.

Vuorokauden sisällä alkuperäisestä kokeilusta oli muodostunut:

- 6 629 mittausriviä sisältävä tutkimusaineisto
- yli 17,6 miljoonan QIM-bittikopion virheanalyysi
- kuusi Python-tutkimusskriptiä
- englanninkielinen tekninen tutkimusraportti
- avoimesti julkaistu tutkimusaineisto, jonka täydellinen ZIP-arkisto on noin 461 megatavun kokoinen

Tutkimuksessa ei kuitenkaan ollut kyse 6 629 toisistaan riippumattomasta kuvasta, vaan erilaisista kontrolloiduista muunnoksista, toistoista ja rinnakkaisista analyysimenetelmistä.

## Mitä seuraavaksi?

Tutkimuksen perusteella Cryptoleafin jatkokehitys kannattaa mielestäni jakaa kahteen erilliseen kokonaisuuteen.

Versiossa 0.3.1 voitaisiin kehittää dekooderia siten, että jo olemassa olevien kuvien sisältämä informaatio olisi nykyistä paremmin palautettavissa.

Versiossa 0.4 puolestaan voitaisiin kehittää itse informaation tallentamistapaa, kvantisointimenetelmiä ja virheenkorjausta.

Tutkimuksen tärkeä rajoite on, että käytimme yhtä lähdekuvaa ja yhtä 199 tavun hyötykuormaa. Tulokset eivät sellaisenaan osoita kaikkien kuvien käyttäytyvän samalla tavalla. Laajempi validointi jää tulevaisuuteen.

Myöskään steganografisen informaation havaittavuutta ulkopuoliselle tarkkailijalle ei tässä tutkimuksessa selvitetty.

## Lopuksi

On mielenkiintoista pohtia, miten paljon tietoa ympärillämme saattaa olla sellaista, jota emme kykene tulkitsemaan, vaikka informaatio itsessään olisi edelleen olemassa.

Tutkimuksen aikana havaitsimme useita tilanteita, joissa näennäisesti kadonnut viesti olikin yhä kuvassa. Tarvittiin vain toisenlainen tapa tarkastella sitä.

Ehkä tämä on myös laajemmin sovellettavissa oleva ajatus: toisinaan ongelman ratkaiseminen ei edellytä informaation lisäämistä, vaan olemassa olevan informaation tulkitsemista uudella tavalla.

Ja kaiken tämän sai aikaan Windowsin päivitys ja keltainen korostuskynä.

## Tutustu tutkimukseen

- [Cryptoleaf GitHubissa](https://github.com/ollavarma-create/cryptoleaf)
- [Englanninkielinen tekninen tutkimusraportti](https://github.com/ollavarma-create/cryptoleaf/blob/research-robustness-2026-12-09/docs/SPATIAL_DAMAGE_STUDY.md)
- [Tutkimuskuvaajat](https://github.com/ollavarma-create/cryptoleaf/tree/research-robustness-2026-12-09/docs/figures/robustness-2026-12)
- [Tutkimusjulkaisu ja ladattava mittausaineisto](https://github.com/ollavarma-create/cryptoleaf/releases/tag/research-robustness-2026-12-09)

Tutkimus toteutettiin 8.–9. joulukuuta 2026 yhteistyössä ChatGPT:n kanssa.
