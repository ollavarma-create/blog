---
title: Ouman EH-203 Manager – vanhalle lämmönsäätimelle uusi elämä
subtitle: RS-232-protokollan takaisinmallinnuksesta avoimen lähdekoodin hallintasovellukseen
date: 2026-11-30
draft: false
translation-key: ouman-eh203-manager
description: Ouman EH-203 Manager on avoimen lähdekoodin Linux- ja Windows-sovellus vanhan lämmönsäätimen valvontaan, asetusten hallintaan, varmuuskopiointiin ja palauttamiseen ilman Modbus-korttia tai pilvipalveluita.
summary: Dokumentoimattoman sarjaliikenneprotokollan tutkiminen johti modernin hallintasovelluksen kehittämiseen. Toimivaa tekniikkaa ei tarvitse vaihtaa vain sen iän vuoksi.
categories:
- engineering
tags:
- Ouman
- EH-203
- RS-232
- reverse engineering
- Python
- PySide6
- Linux
- Windows
- avoin lähdekoodi
- tekoäly
- kestävä kehitys
- Elektroniikka
- Ohjelmistokehitys
- Kotiautomaatio
series:
- Ouman EH-203 -integraatio
cover:
  image: ouman-eh203-social-preview.jpg
  alt: Ouman EH-203 Manager
  caption: Vanha lämmönsäädin ja moderni hallintasovellus.
toc: true
contentType: technical-documentation
featured: false
status: active
---

## Toimivaa tekniikkaa ei tarvitse vaihtaa vain sen iän vuoksi

Marraskuun alussa ryhdyin selvittämään, miten kaukolämpökeskuksessani olevan Ouman EH-203 -lämmönsäätimen saisi liitettyä Home Assistantiin ilman erillistä Modbus-korttia. Kirjoitin tästä artikkelissani [Ouman EH-203 -säädin Home Assistantiin ilman Modbus-korttia](https://ollavarma-create.github.io/blog/fi/posts/ouman-trend-windows11/).

Projektin aikana jouduin myös korjaamaan säätimen LCD-näytön. Korjauksesta kirjoitin erillisen artikkelin [Ouman EH-203:n LCD-näytön korjaus](https://ollavarma-create.github.io/blog/fi/posts/ouman-eh203-n%C3%A4yt%C3%B6n-korjaus/).

Alkuperäinen tavoitteeni oli varsin yksinkertainen: saada säätimen mittaustiedot luettua sarjaportin kautta. Projektista muodostui kuitenkin huomattavasti laajempi kuin alun perin suunnittelin.

Lopputuloksena syntyi **Ouman EH-203 Manager**, riippumaton avoimen lähdekoodin hallintasovellus Linuxille ja Windowsille. Ensimmäinen julkinen alfaversio julkaistiin 30.11.2026.

- [Projektin lähdekoodi GitHubissa](https://github.com/ollavarma-create/ouman-eh203)
- [Lataa Ouman EH-203 Manager](https://github.com/ollavarma-create/ouman-eh203/releases)

## Miksi tarvitaan uusi hallintasovellus?

Ouman EH-203 on myynnistä poistunut lämmönsäädin, mutta se ei tarkoita, että käytössä olevat säätimet olisivat teknisesti käyttökelvottomia.

Omassa kaukolämpökeskuksessani säädin hoitaa edelleen tehtävänsä. Se mittaa lämpötiloja, säätää venttiileitä ja huolehtii lämmityksestä sekä käyttöveden lämpötilasta. 

Laitteen suurimmat ongelmat eivät välttämättä liity sen varsinaiseen säätötekniikkaan. Käyttöliittymä, varaosien saatavuus ja vanhojen hallintaohjelmistojen yhteensopivuus nykyaikaisten käyttöjärjestelmien kanssa ovat aivan toisenlaisia ongelmia.

Miksi siis vaihtaisin toimivan säätimen, jos pystyn ratkaisemaan nämä ongelmat ohjelmistolla? Etenkin, kun korvaava säädin maksaa yli 1600 € ilman asennusta.

## Dokumentoimattoman sarjaliikenneprotokollan tutkiminen

Ouman EH-203:n oma RS-232-sarjaliikenneprotokolla ei ole Modbus RTU. Säätimen kanssa voidaan kuitenkin kommunikoida suoraan sen alkuperäisen sarjaportin kautta.

Sarjaliikenteen perusasetukset ovat:

- Nopeus 4800 bit/s
- 8 databittiä
- Ei pariteettia
- Yksi stop-bitti
- Ei vuonohjausta

Erillistä Modbus-korttia ei tarvita.

Hankin tutkimusta varten käytetyn EH-203-säätimen, jonka ohjelmistoversio on 2.15. Näin pystyin tutkimaan laitteen toimintaa ja muuttamaan sen asetuksia ilman, että kokeet vaikuttivat kotini lämmitykseen.

![Ouman EH-203 testipenkissä](eh203-testipenkki.jpg)

*Erillinen testisäädin mahdollistaa protokollan tutkimisen ja asetusten muuttamisen ilman kytkentää varsinaiseen lämmitysjärjestelmään.*

Takaisinmallinnus eli reverse engineering perustui järjestelmällisiin kokeisiin. Luin säätimen palauttamaa raakadataa, muutin yksittäistä asetusta säätimen omalla käyttöliittymällä ja vertasin vastauksia ennen muutosta ja sen jälkeen.

Näin pystyin tunnistamaan muun muassa:

- Parametrien sijainteja vastausviesteissä.
- Lämpötilojen esitystapoja ja skaalauskertoimia.
- Lämmityskäyrien rakennetta.
- Säätimen tilatietoja.
- Asetusten kirjoitusmekanismeja.
- Ohjelmistoversioiden välisiä eroja.

Kaikkien tavujen merkitystä ei ole vieläkään selvitetty. Tunnistamattomia kenttiä ei kuitenkaan ole syytä arvata eikä kirjoittaa summittaisesti.

Protokollatutkimuksen tulokset on dokumentoitu projektin GitHub-repossa:

- [Sarjaliikenneprotokolla](https://github.com/ollavarma-create/ouman-eh203/blob/main/docs/PROTOCOL.md)
- [Parametrikartta](https://github.com/ollavarma-create/ouman-eh203/blob/main/docs/PARAMETER_MAP.md)
- [Tutkimuksen nykytila](https://github.com/ollavarma-create/ouman-eh203/blob/main/docs/RESEARCH_STATUS.md)

## Varmuuskopiointi – miksi sitä ei pitäisi unohtaa?

Yksi projektin tärkeimmistä tavoitteista oli mahdollistaa säätimen asetusten varmuuskopiointi.

Jos vanha lämmönsäädin rikkoutuu, pelkkä varalaitteen hankkiminen ei vielä ratkaise ongelmaa. Lämmityskäyrät, lämpötilarajat, säätöparametrit ja monet muut asennuskohtaiset asetukset pitäisi saada siirrettyä uuteen laitteeseen.

Pahimmillaan nämä tiedot ovat olemassa ainoastaan rikkoutuneen säätimen muistissa.

Ouman EH-203 Manager käy varmuuskopioinnissa läpi kaikki 256 mahdollista parametriryhmän tunnistetta ja tallentaa säätimen palauttamat vastaukset JSON-tiedostoon. Myös vielä tunnistamattomat tiedot säilytetään raakamuodossa.

![Säätimen varmuuskopiointi](eh203-varmuuskopiointi.png)

*Säätimen asetusten varmuuskopiointi paikalliseen tiedostoon.*

Sovelluksella voidaan tarkastella ja vertailla varmuuskopioita myös ilman fyysistä säädintä.

Ensimmäisessä alfaversiossa on tunnistettu 87 vertailukelpoista asetusta.

![Varmuuskopioiden vertailu](eh203-varmuuskopioiden-vertailu.png)

*Kahden säätimen varmuuskopioiden vertailu.*

### Asetusten dokumentointi ja manuaalinen palauttaminen

Sovellus mahdollistaa säätimen asetusten tallentamisen selväkieliseen PDF- tai TXT-tiedostoon sekä tulostamisen paperille. Asetusten yhteydessä esitetään säätimen LCD-näytön valikkopolut ja viittaukset alkuperäisen käyttöohjeen sivunumeroihin.

Näin asetukset voidaan tarvittaessa palauttaa käsin suoraan säätimen käyttöliittymän kautta ilman tietokonetta, sarjaporttiyhteyttä tai Manager-sovellusta.

Ominaisuus helpottaa myös huoltohenkilöstön työtä, asetusten dokumentointia ja laitteen vaihtamista mahdollisen vikaantumisen yhteydessä. Tavoitteena on varmistaa, että laitteen asetukset säilyvät käyttökelpoisessa muodossa myös vuosikymmenten kuluttua.

![Asetusten vieminen tai tulostaminen](eh203-vie-asetukset.png)
*Asetusten tulostaminen tai vieminen.*


### Mukautuva palautus

Eri ohjelmistoversioiden välillä asetuksia ei välttämättä voida palauttaa kopioimalla raakadata sellaisenaan.

Tästä syystä sovellukseen toteutettiin mukautuva palautusmekanismi, joka huomioi tunnistettujen asetusten rakenteet ja tuetut kirjoitustoiminnot.

Testissä palautin tehdasasetuksiin palautetulle 2.15-testisäätimelle ohjelmistoversiolla 2.16 toimivasta säätimestä otetun varmuuskopion tunnistettuja asetuksia.

Virtakatkon jälkeen kaikki 87 kartoitettua asetusta vastasivat lähteen arvoja. Yksi asennuskohtaiseen mittausten reititykseen liittyvä raakadatan tavu jäi erilaiseksi.

Tulos oli rohkaiseva, mutta se ei vielä tarkoita, että mikä tahansa EH-203 voitaisiin palauttaa täydellisesti mistä tahansa varmuuskopiosta.


## Moderni graafinen käyttöliittymä

Kun protokollan perusteet olivat selvillä, ryhdyimme rakentamaan graafista käyttöliittymää Pythonilla ja PySide6:lla.

Halusin sovelluksesta sellaisen, että sen käyttäminen ei edellytä sarjaliikenneprotokollan tuntemista, heksadesimaalilukujen tulkitsemista tai komentorivin käyttämistä.

Sovellus on kaksikielinen ja toimii sekä suomeksi että englanniksi.

### Reaaliaikainen valvonta

![Ouman EH-203 Managerin pääikkuna](eh203-valvonta.png)

*Säätimen mittaus- ja tilatietojen reaaliaikainen seuranta.*

Valvontanäkymä näyttää käytettävissä olevia mittausarvoja, venttiilien tiloja ja muita tunnistettuja tietoja.

![Lämmityskäyrien reaaliaikainen tarkastelu](eh203-lammityskayrat-nyt.png)

*Lämmityskäyrän realiaikainen tarkastelu.*

Sovelluksen avulla säätimen toimintaa voidaan seurata tietokoneelta ilman, että kaikkia tietoja tarvitsee etsiä säätimen omasta LCD-näytöstä.

Tämä on hyödyllistä erityisesti silloin, kun säädin sijaitsee hankalassa paikassa kaukolämpökeskuksessa tai sen näyttö on huonokuntoinen.

### Lämmityskäyrien muokkaaminen

Lämmityskäyrä määrittää, millaista menoveden lämpötilaa lämmitysjärjestelmä tavoittelee eri ulkolämpötiloissa.

Säätimen omalla käyttöliittymällä käyrän muuttaminen onnistuu, mutta kokonaisuuden hahmottaminen pieneltä LCD-näytöltä on hankalaa.

![Lämmityskäyrien graafinen editori](eh203-lammityskayrat.png)

*Lämmityskäyrän graafinen tarkastelu ja muokkaaminen.*

Ouman EH-203 Managerissa olemassa olevia viisipisteisiä lämmityskäyriä voidaan muokata numeerisesti tai graafisesti. Muutoksia voi tarkastella ennen niiden lähettämistä säätimelle.

Alfaversio ei vielä tue kaikkia mahdollisia käyrätyyppejä tai niiden vaihtamista.

### Asetusten hallinta

![Säätimen asetusten hallinta](eh203-asetusten-hallinta.png)

*Säätimen tunnistettujen asetusten tarkastelu ja muokkaaminen.*

Sovellus sisältää myös erillisen asetusten hallintanäkymän. Kaikkia tunnistettuja asetuksia ei kuitenkaan voi kirjoittaa takaisin säätimelle.

Ensimmäisessä versiossa 34 asetusta on tunnistettu ohjelmallisen muokkauksen ehdokkaiksi. Niiden käyttöä rajoittavat asetuksen tyyppi, säätimen ohjelmistoversio ja käytettävä turvallisuusmenettely.

## Turvallisuus osana sovelluksen arkkitehtuuria

Lämmönsäätimen hallintasovellus poikkeaa monesta muusta työpöytäsovelluksesta.

Virheellinen kirjoitustoiminto voi vaikuttaa rakennuksen lämmitykseen, käyttöveden lämpötilaan, venttiilien toimintaan tai hälytyksiin.

Tästä syystä turvallisuutta ei haluttu toteuttaa pelkästään käyttöohjeeseen kirjoitettuna varoituksena, vaan osana sovelluksen toimintalogiikkaa.

Kirjoitustoiminnoissa käytetään muun muassa:

- Muutosten esikatselua.
- Kohdelaitteen ja nykyisten asetusten tarkistamista.
- Paikallista turvallisuusvarmuuskopiota.
- Muutostapahtumien lokikirjausta.
- Kirjoitettujen arvojen lukemista takaisin.
- Toiminnon keskeyttämistä odottamattoman vastauksen yhteydessä.

![Asetusmuutosten esikatselu](eh203-muutosten-esikatselu.png)

*Ennen asetuksen kirjoittamista käyttäjä voi tarkastaa suunnitellun muutoksen.*

Sovellus ei myöskään yritä epävarman kirjoitustapahtuman jälkeen automaattisesti uusia kirjoitusta tai palauttaa asetuksia summittaisesti.

Alfaversion kokeelliset kirjoitustoiminnot on tarkoitettu erilliselle testisäätimelle.

Sovellus ei ole sertifioitu huoltotyökalu eikä korvaa lämmitysjärjestelmän omia turvatoimintoja.

## Simulaattori – tutustu ilman säädintä

Halusin, että sovellukseen voivat tutustua myös henkilöt, joilla ei ole Ouman EH-203 -säädintä tai sopivaa sarjaliikennesovitinta.

Tästä syystä sovellukseen toteutettiin sisäänrakennettu simulaattori.

![Ouman EH-203 Managerin simulaattori](eh203-simulaattori.png)

*Simulaattorin avulla sovelluksen toimintaan voi tutustua ilman fyysistä säädintä.*

Sovellus tukee myös yhteensopivaan varmuuskopioon perustuvaa simulointia. Näin voidaan tarkastella asetuksia ja harjoitella tuettuja muokkaustoimintoja vaikuttamatta oikeaan laitteeseen.

Simulaattori ei ole lämmitysjärjestelmän fysikaalinen digitaalinen kaksonen. Sen tarkoitus on simuloida säätimen tiedonsiirtoa ja tunnistettuja asetuksia sovelluksen testaamista varten.

## Tekoäly kehityskumppanina

Tässä projektissa hyödynsin tekoälyä laajasti ohjelmiston suunnittelussa, protokollan analysoinnissa, ohjelmoinnissa, testien laatimisessa ja dokumentoinnissa.

Tekoälyn käyttäminen ei kuitenkaan poistanut tarvetta tuntea elektroniikkaa, sarjaliikennettä, lämmitysjärjestelmiä ja ohjelmistokehityksen periaatteita.

Tekoäly ei esimerkiksi voinut tietää varmasti, mitä tietty tavu dokumentoimattomassa vastausviestissä tarkoittaa.

Sen selvittämiseen tarvittiin fyysinen säädin, mittauksia, kokeita ja havaintojen vertailua.

Kehitystyö eteni iteratiivisesti: muodostimme hypoteeseja, testasin niitä oikealla laitteella, analysoimme tuloksia ja korjasimme toteutusta.

Joskus tekoäly ehdotti ratkaisua, joka osoittautui vääräksi. Joskus se löysi yksityiskohdan, jota en itse ollut huomannut.

Välillä se innostui rakentamaan hieman tarpeettoman raskasta julkaisuprosessia pienen avoimen lähdekoodin projektin ympärille.

Myös tekoälyn kanssa työskenneltäessä tarvitaan siis kriittistä ajattelua ja kykyä erottaa olennaiset asiat epäolennaisista.

Parhaimmillaan ihminen ja tekoäly täydentävät toistensa osaamista.

## Ohjelmistotestaus

Projektin aikana rakennettiin laaja automatisoitujen testien kokonaisuus.

Ennen paketointivaihetta testejä oli 214, ja myöhemmin niitä lisättiin muun muassa käyttöjärjestelmäkohtaisten toimintojen ja jakelupakettien testaamiseksi.

Automatisoidut testit tarkastavat esimerkiksi protokollan tulkintaa, varmuuskopiointia, kirjoitustoimintojen rajoituksia, simulaattoria ja asetusten käsittelyä.

Niiden lisäksi ohjelmistoa testattiin oikealla EH-203-säätimellä.

Automatisoitujen testien läpäiseminen ei kuitenkaan yksin takaa fyysisen lämmitysjärjestelmän turvallista toimintaa. Siksi testipenkillä tehtävät kokeet ovat olennainen osa kehitystyötä.

## Ensimmäinen julkinen alfaversio

Ouman EH-203 Managerin ensimmäinen julkinen alfaversio 0.1.0a2 julkaistiin GitHubissa 30.11.2026.

Sovellus on saatavilla kahdelle alustalle:

| Käyttöjärjestelmä | Jakelumuoto |
| --- | --- |
| Linux x86-64 | AppImage |
| Windows x64 | Siirrettävä ZIP-paketti |

Molemmat versiot on käännetty Nuitkalla, eikä tavallinen käyttäjä tarvitse erillistä Python-asennusta.

Linux-versiota olen testannut Fedorassa. Windows-versio on käynnistetty Windows 11:ssä, ja myös toinen käyttäjä on vahvistanut simulaattorin käynnistyvän omassa Windows-ympäristössään.

Windowsin fyysistä RS-232-yhteyttä säätimeen ei ole vielä varmennettu, koska käyttämälleni vanhalle USB–RS232-sovittimelle USB–RS232-sovittimelle ei ollut yhteensopivaa Windows-ajuria.

[Ensimmäinen julkinen alfaversio GitHubissa](https://github.com/ollavarma-create/ouman-eh203/releases)

*Ouman EH-203 Managerin ensimmäinen julkinen alfaversio löytyy GitHubista Releases-välilehdeltä.*

Alfaversion tarkoituksena on kerätä kokemuksia erilaisista käyttöjärjestelmistä, sarjaliikennesovittimista ja säätimen ohjelmistoversioista.

Myös pelkästään simulaattorilla tehty testaus on hyödyllistä.

## Paikallinen toiminta ja yksityisyys

Ouman EH-203 Manager ei sisällä telemetriaa, eikä sovelluksen käyttö edellytä käyttäjätiliä, tilausta tai pilvipalvelua.

Säätimen tiedot, varmuuskopiot ja muutostapahtumien lokit tallennetaan paikallisesti käyttäjän tietokoneelle.

Sovelluksen oma lähdekoodi on julkaistu MIT-lisenssillä. Kolmansien osapuolten komponenteilla on omat lisenssinsä.

Projekti on riippumaton eikä sillä ole virallista yhteyttä Oumaniin.

## Teknologian elinkaari ja kestävä kehitys

Nykyisin toimivia laitteita joudutaan usein vaihtamaan sen vuoksi, että niiden ohjelmistotuki päättyy, varaosia ei enää valmisteta tai vanha hallintaohjelmisto ei toimi uudessa käyttöjärjestelmässä.

Laitteen tekninen käyttöikä ja sen kaupallinen elinkaari ovat kuitenkin kaksi eri asiaa.

Ouman EH-203 on tästä hyvä esimerkki.

Säädin pystyy edelleen hoitamaan alkuperäistä tehtäväänsä. Sen säätöalgoritmit eivät ole muuttuneet käyttökelvottomiksi vuosien kuluessa. Sen sarjaportti toimii edelleen.

Sen sijaan, että korvaisimme koko laitteen, voimme rakentaa sen ympärille uuden ohjelmistokerroksen.

Tämä on mielestäni myös digitaalista kiertotaloutta. Vanhan laitteen hyödyntäminen ei edellytä sitä, että kaiken sitä ympäröivän teknologian pitäisi olla yhtä vanhaa.

Avoin lähdekoodi mahdollistaa lisäksi sen, että joku toinen voi jatkaa työtä, vaikka minä joskus lopettaisin projektin kehittämisen.

## Lataaminen, käyttöohjeet ja palaute

- [Ouman EH-203 Manager – GitHub](https://github.com/ollavarma-create/ouman-eh203)
- [Lataa Linux- tai Windows-versio](https://github.com/ollavarma-create/ouman-eh203/releases/latest)
- [Suomenkielinen käyttöohje](https://github.com/ollavarma-create/ouman-eh203/blob/main/docs/KAYTTOOHJE.md)
- [Alfatestauksen ohjeistus](https://github.com/ollavarma-create/ouman-eh203/blob/main/docs/ALPHA_TESTING.md)
- [Virheilmoitukset ja kehitysehdotukset](https://github.com/ollavarma-create/ouman-eh203/issues)

Jos sinulla on käytössäsi Ouman EH-203, kuulisin mielelläni kokemuksiasi sovelluksesta. Myös eri ohjelmistoversioista ja sarjaliikennesovittimista saatavat havainnot ovat arvokkaita.

**Toimivaa tekniikkaa ei tarvitse vaihtaa vain sen iän vuoksi.**

Päivitys 1.12.2026

Alfa .03 on ladattavissa ja siinä on merkittäviä muutoksia. Vanhat firmwaret 1.4x eivät sisällä kolmipistekäyrää. Firmiksen saanee kopioitua. 

<h2>Tekninen laitteistoanalyysi</h2>

<p>Ouman EH-203:n komponentit, muistirakenne,
testipisteet ja EPROMin kopiointiohjeet.</p>

<iframe
    src="tekninen-analyysi.pdf"
    width="100%"
    height="800"
    style="border: 1px solid #888;"
    title="Ouman EH-203 – Tekninen analyysi">
</iframe>

<p>
    <a href="tekninen-analyysi.pdf" target="_blank" rel="noopener">
        Avaa PDF erillisessä ikkunassa
    </a>
</p>