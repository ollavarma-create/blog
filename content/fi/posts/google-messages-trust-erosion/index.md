---
title: Kun edes KYLLÄ ei mene perille – Google ja digitaalisen luottamuksen eroosio
date: 2026-11-30
draft: false
tags:
- google
- privacy
- shadow-ban
- fossify
- sms
- android
- digital-sovereignty
- software-quality
- ai
- youtube
description: Viiden merkin tekstiviestin epäonnistuminen, digitaalinen luottamus, Googlen läpinäkymättömät järjestelmät ja avoimen lähdekoodin vaihtoehdot.
categories:
- society
contentType: case-study
featured: false
status: active
---

Vuonna 1994 markkinoille tullut Nokia 2110 osasi lähettää tekstiviestejä. Se ei tarvinnut tekoälyä, yhdysvaltalaisen teknologiayhtiön pilvipalvelua, käyttäjän profilointia eikä monimutkaista mainejärjestelmää.

Yli kolme vuosikymmentä myöhemmin käytössäni on huomattavasti tehokkaampi matkapuhelin, jonka viestintäsovellus hyödyntää koneoppimista, pilvipalveluita ja kehittyneitä tietoturvamekanismeja.

Se ei kuitenkaan onnistunut lähettämään viiden merkin tekstiviestiä.

**KYLLÄ.**

## Viisi merkkiä, joiden lähettäminen epäonnistui

Sain 29. marraskuuta 2026 Varsinais-Suomen hyvinvointialueelta eli Varhalta tekstiviestin, jossa minulle tarjottiin aikaisempaa hammashoitoaikaa. Mikäli ehdotettu aika sopisi, minun pitäisi yksinkertaisesti vastata viestiin sanalla KYLLÄ.

Google Messages ilmoitti:

> Lähetys epäonnistui. Katso vaihtoehdot

Yritin uudelleen. Kokeilin myös kirjoittaa sanan pienemmillä kirjaimilla. Kello 14.03 mennessä neljä lähetysyritystä oli epäonnistunut.

![SMS-viestin lähetys ei onnistu](sms-ei-onnistu.jpg)

*Google Messagesin näkymä kello 14.03. Sovelluksen tarjoamat vaihtoehdot olivat viestin poistaminen ja lähetyksen yrittäminen uudelleen.*

Testasin viestien lähettämistä vaimolleni. Se onnistui. Selvitin ongelmaa ChatGPT:n kanssa, joka ehdotti Fossify Messagesin asentamista.

Kuuden epäonnistuneen lähetyksen jälkeen vaihdoin Google Messagesin avoimen lähdekoodin Fossify Messages -sovellukseen. Viestin lähettäminen onnistui, ja viimeistään kello 14.08 sain Varhalta vastauksen:

![SMS-viesti meni perille Fossifylla, mutta tarjottu aika ei ollut enää saatavilla](aika-mennyt.jpg)

*Fossifyssa näkyvät aiemmat epäonnistuneet lähetykset sekä onnistunut lähetys ja Varhan vastaus.*

Tarjottu aika ei ollut enää saatavilla. Alkuperäinen hammashoitoaikani pysyi viestin mukaan voimassa. Minulta jäi kuitenkin käyttämättä mahdollisuus aikaisempaan aikaan. En tiedä, olisinko saanut ajan, jos ensimmäinen vastaukseni olisi mennyt perille.

Sama puhelin. Sama SIM-kortti. Sama operaattori. Sama vastaanottaja. Sama viestisisältö.

Eri sovellus.

Kyse ei ollut myöskään mistään monimutkaisesta multimediaviestistä. Google Messagesin kirjoituskentässä luki Tekstiviesti ja Fossifyn lähetyspainikkeen alla SMS. Käyttöliittymät viittaavat tavalliseen SMS-viestintään, mutta lähetyksen tarkkaa teknistä virhesyytä ei kuvista voi päätellä.

Miksi Google Messages ei onnistunut tehtävässä, jonka jo 1990-luvun matkapuhelin osasi suorittaa?

## Virheenkäsittely vuonna 2026

Olen työskennellyt tietotekniikan, tietoliikenteen ja IT-palveluiden laadunhallinnan parissa vuosikymmeniä. Eräs laadukkaan ohjelmiston perusominaisuuksista on asianmukainen virheenkäsittely.

Virheilmoituksen tarkoituksena ei ole ainoastaan kertoa käyttäjälle epäonnistumisesta. Sen pitäisi mahdollistaa ongelman tunnistaminen, korjaaminen tai ainakin asianmukainen raportointi.

Google Messages tarjosi kaksi vaihtoehtoa:

- Yritä uudelleen.
- Poista viesti.

Miksi lähetys epäonnistui? Hylkäsikö operaattori viestin? Oliko ongelma Androidin rajapinnassa? Luokitteliko Googlen järjestelmä viestin haitalliseksi? Oliko kyse sovellusvirheestä?

Mitään näistä tiedoista ei annettu.

Erityisen absurdiksi tilanteen tekee se, että Androidin oma `SmsManager`-rajapinta tarjoaa sovelluskehittäjille lukuisia virhekoodeja.

| Androidin virhekoodi | Selitys |
|---|---|
| `RESULT_ERROR_NO_SERVICE` | Ei verkkopalvelua |
| `RESULT_ERROR_LIMIT_EXCEEDED` | Lähetysraja ylitetty |
| `RESULT_ERROR_FDN_CHECK_FAILURE` | SIM-kortin sallittujen numeroiden (FDN) tarkistus epäonnistui |
| `RESULT_RIL_NETWORK_REJECT` | Verkko hylkäsi lähetyksen |
| `RESULT_RIL_REQUEST_RATE_LIMITED` | Pyyntöjen määrää rajoitettu |
| `RESULT_RIL_ACCESS_BARRED` | Verkkopääsy estetty |
| `RESULT_ERROR_GENERIC_FAILURE` | Määrittelemätön virhe |

Kun tarkempi virhetieto on saatavilla, sen näyttäminen käyttäjälle ei edellytä tekoälyä, pilvipalvelua eikä miljardien dollarien investointeja.

Se edellyttää lähinnä *hyvää ohjelmistosuunnittelua.*

ITIL-terminologialla ilmaistuna sovellus raportoi incidentin, mutta ei tarjoa käyttäjälle problem managementin kannalta olennaisia diagnostiikkatietoja.

## Epäluottamus ei synny tyhjästä

Yksittäisen tekstiviestin lähetysongelma ei normaalisti olisi blogikirjoituksen arvoinen asia. Ohjelmistoissa on virheitä, ja niitä tulee aina olemaan.

Omalla kohdallani tämä tapahtuma on kuitenkin osa pidempää kokemusten sarjaa, joka on vähitellen heikentänyt luottamustani Googleen ja muihin suuriin digitaalisiin alustoihin.

Olen jo pitkään yrittänyt selvittää, miksi julkaisemani sisältö on ajoittain ollut poikkeuksellisen vaikeasti löydettävissä ja miksi erilaisten verkkopalveluiden toiminnassa on esiintynyt selittämättömiä rajoituksia.

Yksi pohtimistani selityksistä on ollut *shadow ban* eli käyttäjälle ilmoittamatta tehty näkyvyyden rajoitus. Sen olemassaoloa omalla kohdallani en ole pystynyt osoittamaan.

### Kun sadat YouTube-videot katosivat hakutuloksista

Yksi alkuperäisistä syistä ryhtyä selvittämään mahdollista varjoestoa oli YouTube-kanavani näkyvyyden muuttuminen. Olin julkaissut satoja videoita, jotka olivat löydettävissä Googlen hakukoneella. Havaintoni mukaan videot näkyivät hakutuloksissa vielä yhtenä päivänä, mutta seuraavana päivänä en enää löytänyt niitä samoilla hauilla.

Noin puoli vuotta aikaisemman YouTube-kanavani poistamisen jälkeen kokeilin uudelleen uuden kanavan avulla. Aluksi videot löytyivät hakutuloksista. Näkyvyys säilyi noin viikon, minkä jälkeen havaitsin saman ilmiön uudelleen.

Uuden kanavan Minecraft-videoissa käytin taustamusiikkina myös Suno-tekoälyllä tekemiäni kappaleita, joita olin käyttänyt aikaisemmalla kanavallani. Pohdin, voisiko musiikin uudelleenkäyttö liittyä näkyvyyden muutokseen. Minulla ei kuitenkaan ollut tietoa siitä, että kappaleet olisivat aiheuttaneet tunnistuksen, tekijänoikeusvaatimuksen tai rajoituksen. Myöskään hakutuloksista katoaminen ei yksin osoita YouTuben asettamaa varjoestoa.

Kokemuksen merkitys oli siinä, että sama näkyvyyden muutos näytti toistuvan uuden kanavan kohdalla. Ilman tarkempaa tietoa hakukoneen indeksoinnista, sijoittelusta ja mahdollisista rajoituksista en pystynyt erottamaan toisistaan teknistä ongelmaa ja tarkoituksellista näkyvyyden rajoittamista.

### Siirtyminen alustalta toiselle

Olen poistanut aikaisemman GitHub-tilini, siirtänyt ohjelmistoprojektejani Codebergiin ja myöhemmin takaisin GitHubiin. Codebergin rajoittava suhtautuminen laajamittaiseen tekoälyavusteiseen ohjelmistokehitykseen ei sopinut omaan työskentelytapaani.

Olen myös kohdannut Thingiversessä ongelmia, joissa palvelun käyttö estyi Cloudflaren tarkistuksiin. Olin kirjoittanut profiiliini sanat ”Fuck you Google”, minkä jälkeen havaitsin IP-osoitteeseen liittyvältä vaikuttaneen käyttöeston.

Tapahtumien ajallinen yhteys ei kuitenkaan osoita niiden syy-yhteyttä. Cloudflarella on omat, Googlesta riippumattomat turvallisuus- ja mainejärjestelmänsä.

Yhteistä näille kokemuksille on ollut se, etten ole saanut riittävästi tietoa ongelmien todellisesta syystä. Siksi olen yrittänyt löytää juurisyytä tekoälyn avulla.

Juuri tämä on epäluottamuksen kasvualusta.

## Kun Googlen oma tekoäly epäilee Googlea

Tilanteen ironisimpia piirteitä on se, että olen käyttänyt Googlen omaa Gemini-tekoälyä selvittämään, mistä Googlen mahdollisissa rajoituksissa voisi olla kyse.

Gemini tuotti minulle useita laajoja tutkimusraportteja, joissa käsiteltiin muun muassa:

- Googlen Safe Browsing- ja Web Risk -järjestelmiä.
- GitHub-repositorioiden mahdollisia virheellisiä haittaohjelmaluokituksia.
- Palveluiden välillä leviävää negatiivista mainetta.
- Laitetunnisteisiin perustuvaa profilointia.
- Käyttäytymiseen perustuvaa biometristä tunnistamista.
- Kirjoitustyylin perusteella tapahtuvaa tunnistamista eli stylometriaa.
- Digitaalisen anonymiteetin heikentymistä.

Gemini esitti yhdeksi mahdolliseksi ongelmien lähteeksi GitHubissa julkaisemani ohjelmistot, kuten Cryptoleafin, joka on steganografiaa ja salaustekniikkaa hyödyntävä ohjelmistoprojekti.

Kolme Geminin raporttia käytti ilmiöstä nimitystä *The Algorithmic Oubliette* – algoritminen vankityrmä.

Raporttien keskeisenä hypoteesina oli, että yhdessä palvelussa syntynyt negatiivinen luokitus voisi levitä muihin palveluihin ja vaikuttaa lopulta henkilön koko digitaaliseen näkyvyyteen.

Eräässä raportissa Gemini meni niin pitkälle, että se esitti digitaalisesta profiilista irtautumisen edellyttävän vanhojen laitteiden hylkäämistä, käyttäytymistapojen muuttamista ja oman kirjoitustyylin häivyttämistä.

On kuitenkin tärkeää ymmärtää, että nämä varsin vakuuttavasti tuotetut raportit tutkimusviitteineen eivät olleet Googlen sisäisiä tutkimusasiakirjoja. Ne olivat Googlen kielimallin tuottamia analyysejä julkisista lähteistä ja sille esittämistäni kysymyksistä.

Gemini ei osoittanut, että minuun olisi kohdistettu tällaisia toimenpiteitä. Se ei myöskään osoittanut, että Google käyttäisi kaikkia kuvaamiaan tunnistusmenetelmiä yhtenäisenä, palvelurajat ylittävänä mainejärjestelmänä.

Teknologinen mahdollisuus ei ole sama asia kuin näyttö teknologian käyttämisestä.

Neljäs Geminin laatima raportti, joka käsitteli hakutulosten ideologista varjostamista, päätyikin huomattavasti varovaisempaan johtopäätökseen.

Käsittelin näitä raportteja ja niiden ongelmia tarkemmin aikaisemmassa artikkelissani:

[Going dark across the platform stack: a field report on what reputation systems actually do](https://ollavarma-create.github.io/blog/en/posts/going-dark-platform-stack/)

Tekoälyn vakuuttavasti esittämä, mutta todentamaton selitys voi itsessään aiheuttaa vahinkoa. *Käyttäjä voi sen perusteella tehdä merkittäviä päätöksiä*, poistaa vuosien aikana rakentamiaan käyttäjätilejä ja siirtää kokonaisia ohjelmistoprojekteja toisille alustoille.

Minun kokemuksessani kävi osittain juuri näin.

### Kun tekoälystä tulee myös asiantuntijakeskustelun tuottaja

Kirjallisten raporttien lisäksi syntyi Googlen tekoälyllä tuotettuja keskustelumuotoisia äänitteitä. Niiden kuunteleminen on havainnollinen tapa ymmärtää, kuinka vakuuttavasti tekoäly pystyy esittämään monimutkaisia ja epävarmoja hypoteeseja.

**Kuuntele alkuperäiset tekoälyn tuottamat äänitteet:**

- [Algoritminen saastuminen pyyhkii sinut pois (MP3, 5:36)](algoritminen-saastuminen.mp3) – suomenkielinen äänite.
- [Google's Secret Digital Reputation Score (MP3, 5:07)](google-secret-digital-reputation-score.mp3) – englanninkielinen äänite.

*Äänitteet ovat tekoälyn tuottamia keskusteluja, eivät aitoja asiantuntijahaastatteluja, Googlen virallisia kannanottoja tai riippumattomasti varmennettuja tutkimustuloksia. Niissä mahdollisesti esitetyt väitteet eivät osoita, että minuun olisi kohdistettu palvelurajat ylittäviä rajoituksia.*

Keskustelumuoto tuo tiedon arviointiin oman ongelmansa. Kun kaksi vakuuttavan kuuloista keskustelijaa pohtii samaa hypoteesia, kuulijalle voi syntyä vaikutelma useamman asiantuntijan toisistaan riippumattomasta arviosta. Todellisuudessa kyse on saman generatiivisen järjestelmän tuottamasta sisällöstä, eikä keskustelijoiden keskinäinen yksimielisyys lisää väitteiden todistusvoimaa.

Tilanteessa on myös ironinen piirre: etsin Googlen omalla tekoälyllä selitystä Googlen toimintaan, mutta tekoälyn tuottamat selitykset saattoivat itsessään lisätä epäluottamustani yhtiöön.

Julkaisen nämä äänitteet historiallisena aineistona siitä, millaista sisältöä sain käyttäessäni tekoälyä ongelmien juurisyiden selvittämiseen. Niiden tarkoitus ei ole todistaa varjoeston olemassaoloa, vaan havainnollistaa sitä, miten tekoälyn tuottaman esityksen vakuuttavuus ja sen tosiasiallinen näyttöarvo voivat erota toisistaan.

## Google voi estää viestien toimittamisen

Vaikka Gemini-raporttien laajimpia väitteitä ei ole osoitettu oikeiksi, Googlella on dokumentoidusti mekanismeja viestien suodattamiseen ja lähettäjien rajoittamiseen.

Google Messagesin omassa dokumentaatiossa todetaan:

> Messages detected as spam or scams can be dropped and senders can be suspended when found to violate the Google Terms of Service.

Google voi siis hylätä roskapostiksi tai huijaukseksi tunnistettuja viestejä sekä rajoittaa käyttöehtoja rikkoneiksi katsottujen lähettäjien palvelunkäyttöä.

Google Messages käyttää koneoppimista viestien analysointiin. Tavallisessa suojaustilassa viestien roskapostianalyysi tapahtuu laitteessa. Valinnainen tehostettu suojaus voi hyödyntää myös Googlen Private AI Compute -pilviympäristöä. Googlen mukaan viestitiedot käsitellään siellä suojatussa ympäristössä, johon edes Googlella ei ole pääsyä.

Viestien sisältämiä verkkolinkkejä voidaan lähettää Googlen palvelimille turvallisuustarkistusta varten.

Google perustelee näitä toimintoja käyttäjien suojelemisella huijauksilta ja roskapostilta. Tavoite on sinänsä ymmärrettävä.

Mutta jokainen automaattinen luokittelujärjestelmä voi tehdä virheitä.

Tietoturvassa tällaisesta virheestä käytetään nimitystä *false positive*: järjestelmä luokittelee harmittoman toiminnan haitalliseksi.

Mitä tapahtuu, jos tällainen virhe estää potilasta vahvistamasta lääkäriaikaansa?

En tiedä, aiheuttiko juuri roskapostisuodatus oman viestini lähetysongelman. Googlen dokumentaatio ei myöskään osoita, että siinä kuvattu estomekanismi koskisi juuri tällaista lähtevää tavallista SMS-viestiä.

Ongelma saattoi yhtä hyvin johtua teknisestä virheestä.

*Olisin kuitenkin halunnut tietää syyn.*

## Google Messagesin tiedonkeruulla on historiaa

Huoli Googlen viestintäsovellusten tiedonkeruusta ei perustu pelkästään spekulaatioon.

Trinity College Dublinin professori Douglas J. Leith julkaisi vuonna 2022 tutkimuksen *What Data Do The Google Dialer and Messages Apps On Android Send to Google?*

Tutkimuksessa havaittiin Google Messagesin lähettävän Googlen palvelimille muun muassa viestien lähetys- ja vastaanottoaikoja, lähettäjän puhelinnumeroita sekä viestien sisällöstä laskettuja kryptografisia tiivisteitä.

Tällaista tiedonkeruuta ei tarvita tavallisen SMS-viestin välittämiseen.

Google ilmoitti tutkimuksen seurauksena muuttavansa tiedonkeruukäytäntöjään. Vuoden 2022 tuloksia ei siten voida sellaisenaan pitää nykyisen Google Messagesin toiminnan kuvauksena.

Tutkimus osoittaa silti, miksi riippumattomalle ohjelmistojen tietosuoja-auditoinnille on tarvetta.

Suljetun lähdekoodin ohjelmistossa käyttäjä joutuu pitkälti luottamaan siihen, mitä ohjelmiston valmistaja kertoo.

## Fossify Messages – vaihtoehtoinen suunnittelufilosofia

Fossify Messages on avoimen lähdekoodin tekstiviestisovellus, joka ei edes pyydä Androidilta Internet-käyttöoikeutta.

Se ei tarvitse omaa pilvipalvelua eikä lähetä kehittäjälle käyttötietoja.

| Ominaisuus | Google Messages | Fossify Messages |
|---|---|---|
| SMS ja MMS | Kyllä | Kyllä |
| RCS | Kyllä | Ei |
| Päästä päähän -salaus | Tuetuissa RCS-keskusteluissa | Ei |
| Internet-käyttöoikeus | Kyllä | Ei |
| Lähdekoodi | Suljettu | Avoin |
| Pilvipalvelut | Kyllä | Ei omia pilvipalveluita |
| Telemetria | Kyllä | Ei kehittäjälle |
| Tekoälyanalyysi | Kyllä | Ei |
| Automaattinen huijaussuojaus | Kyllä | Ei vastaavaa |
| Paikallinen viestien suodatus | Kyllä | Kyllä |
| Mainokset | Ei | Ei |

Google Messages tarjoaa toiminnallisuuksia, joita Fossifyssa ei ole. Erityisesti päästä päähän salattu RCS voi suojata viestien sisältöä huomattavasti paremmin kuin perinteinen SMS.

Fossifyn käyttäminen ei myöskään automaattisesti estä Android-käyttöjärjestelmän muuta tiedonkeruuta tai Google-varmuuskopiointia.

Tietosuojan kannalta sovellusten perusfilosofioissa on silti merkittävä ero.

Google pyrkii suojaamaan käsittelemäänsä tietoa muun muassa salauksella ja turvallisuusmekanismeilla.

Fossify pyrkii välttämään tarpeetonta tiedon käsittelyä kokonaan.

Tietoa, jota ei kerätä, ei tarvitse suojata tietovuodoilta, väärinkäytöksiltä eikä tulevilta tietosuojakäytäntöjen muutoksilta.

## Monimutkaisuus luotettavuuden vihollisena

Tietoteknisissä järjestelmissä jokainen tarpeeton riippuvuus muodostaa uuden mahdollisen vikapisteen.

Perinteisessä tekstiviestinnässä tarvitaan lähettävä laite, vastaanottava laite ja teleoperaattoreiden infrastruktuuri.

Modernissa viestintäekosysteemissä tähän voidaan lisätä pilvipalveluita, rekisteröintipalveluita, käyttäjäprofiileita, mainejärjestelmiä, turvallisuusluokittelijoita ja tekoälymalleja.

Nämä voivat tuottaa lisäarvoa, mutta samalla ne voivat kasvattaa järjestelmän monimutkaisuutta ja vaikeuttaa ongelmien paikallistamista.

Tietoturvassa puhutaan usein CIA-mallista:

- **Confidentiality** – luottamuksellisuus.
- **Integrity** – eheys.
- **Availability** – saatavuus.

Viimeinen näistä näyttää toisinaan unohtuvan.

Jos viestintäjärjestelmän suojaus estää oikeutetun viestin toimittamisen, järjestelmä on epäonnistunut saatavuuden näkökulmasta. Tässä tapauksessa lähetysongelman syy jäi selvittämättä.

Terveydenhuollon viestinnässä tällä voi olla konkreettisia seurauksia.

## Läpinäkymättömyyden aiheuttama epäluottamuskierre

Luottamus ei yleensä katoa yhden tapahtuman seurauksena. Se murenee vähitellen.

Ensin jokin verkkosivu ei näy hakutuloksissa.

Sitten julkaistu sisältö ei tavoita yleisöä.

Seuraavaksi verkkopalvelu estää normaalin toiminnon kertomatta syytä.

Lopulta edes yksinkertainen tekstiviesti ei lähde.

Tapahtumilla voi olla täysin toisistaan riippumattomat tekniset syyt. Niiden yhteisvaikutus käyttäjän kokemukseen on silti todellinen.

Kun järjestelmät eivät tarjoa selityksiä, käyttäjä joutuu muodostamaan omia hypoteesejaan. Kun hän yrittää selvittää asiaa tekoälyn avulla, tekoäly saattaa puolestaan tuottaa vakuuttavan mutta todentamattoman selityksen.

Syntyy epäluottamuksen palautesilmukka:

1. Läpinäkymätön järjestelmä epäonnistuu.
2. Käyttäjä ei saa tietoa epäonnistumisen syystä.
3. Käyttäjä etsii vaihtoehtoisia selityksiä.
4. Tekoäly tuottaa mahdollisia, mutta toisinaan perusteettomia selityksiä.
5. Käyttäjän epäluottamus kasvaa.
6. Seuraava selittämätön ongelma vahvistaa epäluottamusta entisestään.

Teknologiayhtiöt eivät voi uskottavasti vaatia käyttäjiltään luottamusta, mikäli niiden järjestelmät eivät tarjoa riittävää läpinäkyvyyttä oman toimintansa arvioimiseen.

Luottamus on ansaittava.

## Mitä käyttäjällä pitäisi olla oikeus tietää?

Mielestäni modernin viestintäsovelluksen pitäisi vähintään pystyä kertomaan:

- Mitä tietoja viestinnästä kerätään?
- Mihin tarkoitukseen tietoja käytetään?
- Mitkä tahot osallistuvat viestin käsittelyyn?
- Miksi viestin lähettäminen epäonnistui?
- Oliko kyse teknisestä virheestä vai tietoisesta suodatuksesta?
- Onko käyttäjän palvelunkäyttöä rajoitettu?
- Miten mahdollisen virheellisen rajoituksen voi riitauttaa?

Nämä eivät ole kohtuuttomia vaatimuksia.

Ne ovat toimivan tietojärjestelmän, hyvän palvelunhallinnan ja digitaalisen oikeusturvan perusedellytyksiä.

## Lopuksi – teknologinen regressio

Minulla ei ole todisteita siitä, että Google olisi tarkoituksellisesti estänyt juuri minun tekstiviestini tai että sen taustalla olisi aikaisempiin kokemuksiini liittyvä shadow ban.

Minulla on kuitenkin konkreettinen havainto: Google Messages ei onnistunut lähettämään viestiä, jonka Fossify Messages onnistui lähettämään.

Minulla on myös dokumentoitua näyttöä siitä, ettei Google Messages kertonut epäonnistumisen syytä.

Se riittää perustelluksi syyksi vaihtaa sovellusta.

Teknologian kehityksen pitäisi lisätä ihmisen toimintakykyä, itsenäisyyttä ja vapautta. Sen ei pitäisi tehdä yksinkertaisista toiminnoista riippuvaisia sellaisista järjestelmistä, joiden toimintaa käyttäjä ei voi tarkastaa eikä ymmärtää.

**Kun 1990-luvun matkapuhelimen suorittama perustehtävä muuttuu vuonna 2026 läpinäkymättömäksi ongelmaksi, on aiheellista kysyä, onko kyse enää teknologisesta edistyksestä.**

Kaikki teknologinen kehitys ei ole edistystä. Joskus se on tarpeettoman monimutkaisuuden lisäämistä toimivaan järjestelmään.

Ja joskus paras ratkaisu on yksinkertaisesti poistaa järjestelmästä se, mitä siinä ei alun perinkään tarvittu.

**Nokia 2110 ei yrittänyt ymmärtää, kuka minä olen, mitä ajattelen tai miksi lähetän viestin. Sen tehtävänä oli välittää viestini vastaanottajalle.**

Siinä olisi edelleen hyvä suunnitteluperiaate.

---

## Lähteet

1. [Going dark across the platform stack: a field report on what reputation systems actually do](https://ollavarma-create.github.io/blog/en/posts/going-dark-platform-stack/), 29.4.2026.
2. [Google – How Google protects your privacy with spam and scam protection](https://support.google.com/messages/answer/9327903?hl=en).
3. [Google – Report spam in Google Messages](https://support.google.com/messages/answer/9061432?hl=en).
4. [Android Developers – SmsManager API Reference](https://developer.android.com/reference/android/telephony/SmsManager).
5. [Douglas J. Leith – What Data Do The Google Dialer and Messages Apps On Android Send to Google?](https://www.scss.tcd.ie/doug.leith/privacyofdialerandsmsapps.pdf), Trinity College Dublin, 2022.
6. [Fossify Messages – Privacy Policy](https://www.fossify.org/policy/messages/).
7. [Fossify Messages – GitHub-lähdekoodi](https://github.com/FossifyOrg/Messages).
8. [Fossify Messages – F-Droid](https://f-droid.org/en/packages/org.fossify.messages/).
9. [Codeberg – Protecting our FLOSS commons from LLMs](https://blog.codeberg.org/protecting-our-floss-commons-from-llms.html).

### Tausta-aineisto: Googlen Gemini-tekoälyn tuottamat raportit

Seuraavat Gemini-tekoälyllä tuottamani tausta-analyysit ovat saatavilla pyynnöstä:

- *The Algorithmic Oubliette: Systemic Mechanisms of Digital Erasure and Cross-Product Contamination within the Google Ecosystem.*
- *The Algorithmic Oubliette: A Forensic Examination of Digital Permanence, Identity Contamination, and the Impossibility of Erasure.*
- *The Algorithmic Oubliette: A Forensic Investigation into the Erasure of Anonymity, Systemic Profiling, and the Digital Contamination of Identity within the Google Ecosystem.*
- *Google-hakutulosten varjostus: Ideologiset, taloudelliset ja poliittiset taustat.*

Dokumentit eivät edusta Googlen tai kirjoittajan virallista kantaa eivätkä ole riippumattomia tutkimuksia. Ne dokumentoivat, kuinka vakuuttavasti kielimalli voi esittää todentamattomia väitteitä ja kuinka tällaiset väitteet voivat johtaa käyttäjää harhaan.
