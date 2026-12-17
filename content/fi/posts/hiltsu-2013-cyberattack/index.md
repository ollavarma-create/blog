---
title: "Hakkeroiko kaukainen sukulaiseni hiltsu.fi:n? – Vuoden 2013 tietomurron anatomia"
date: 2026-12-17
draft: false
translationKey: hiltsu-2013-cyberattack
description: "Kolmentoista vuoden takainen tietomurto rekonstruoidaan 1,5 miljoonasta HTTP-lokirivistä, sähköposteista ja historiallisesta BGP-aineistosta."
summary: "Kolmentoista vuoden takainen tietomurto rekonstruoidaan 1,5 miljoonasta HTTP-lokirivistä, sähköposteista ja historiallisesta BGP-aineistosta."
tags: [cybersecurity, digital-preservation, digital-sovereignty, joomla, forensic-analysis, bgp, genealogy, python]
categories: [engineering, history]
contentType: case-study
featured: false
status: active
---

*Digitaalinen arkeologia, osa II – mitä vanhat lokit kertovat, kun niitä osaa kysyä uudelleen?*

Vuonna 2010 tutkin Hiltusten DNA-projektissa isälinjoja ja pohdin venäläisten ja puolalaisten tutkijoiden kanssa, millaisia yhteyksiä Y-kromosomin markkerit saattaisivat kertoa Pohjois- ja Itä-Euroopan historiasta. Keskustelussa vilahtelivat myös Rurikin ja Gediminaksen historialliset sukulinjat. Joulukuussa 2013 vanha hiltsu.fi-sivustoni joutui tietomurron kohteeksi. Muistin jo tuolloin nähneeni venäläisiä IP-osoitteita lokeissa.

Kun palautin arkistoni joulukuussa 2026, mieleeni tuli hieman absurdi ajatus: olisiko Putin kaukainen sukulaiseni, joka ei pitänyt tutkimuksestani?

Kyseessä on vitsi, ei väite sukulaisuudesta eikä syytös. Minulla ei ole varmennettua tietoa Putinin Y-DNA:sta, enkä ole löytänyt näyttöä hänen tai Venäjän valtion osallisuudesta tietomurtoon. Historialliset Y-STR-yhtäläisyydet ja hypoteesit eivät yksin todista sukulaisuutta tiettyyn historialliseen henkilöön. Vitsi toimii tässä johdantona kysymykseen, joka on paljon kiinnostavampi: **mitä todella tapahtui ja mitä säilyneet jäljet sallivat meidän päätellä?**

Tämä kirjoitus jatkaa artikkeliani [Digitaalista arkeologiaa – Hiltsu.fi:n paluu Raspberry Pi:lle](../hiltsuarchive-digital-archaeology/). Siinä palautettiin vanhoja dokumentteja ja tietokantoja. Nyt käytämme säilynyttä aineistoa kokonaan uuden tiedon tuottamiseen.

## 1. Webhotelli vuonna 2005: käytettävyys ei ole tietoturvaa

Kesäkuussa 2005 kyselin Suncometilta webhotellipalveluista. Säilyneessä myyntiviestissä 27.6.2005 kerrottiin neljän minuutin katkoksista kesäkuun aikana, 99,99 prosentin toteutuneeksi ilmoitetusta käytettävyydestä ja 99,9 prosentin käytettävyystakuusta. Katkosten joukossa mainittiin myös yksi yöllinen hakkerointiyritys. Nämä ovat palveluntarjoajan tuolloin ilmoittamia lukuja, eivät omia mittauksiani.

Jälkikäteen asetelmassa on ironiaa. Palvelin voi olla erittäin hyvin käytettävissä ja silti väärän tahon käytössä. Saatavuus, eheys ja luottamuksellisuus ovat erillisiä ominaisuuksia. Saatavuuden optimointi ei itsessään ratkaise sovelluskerroksen tietoturvaa.

## 2. Ensimmäiset varoitusmerkit

Tammikuun 25. päivänä 2011 Joomla-ylläpidon kirjautumistiedostoja oli kadonnut. Suncomet kertoi saaneensa kolme vastaavaa raporttia Joomla-asennuksista ja esitti vaihtoehdoiksi sovellusvirheen tai haavoittuvuuden. Päivitin Joomlan 1.5.22-versioon ja palautin puuttuvat tiedostot. Kirjoitin samana iltana:

> Aika erikoinen tapaus, aivan kuin jokin scripti olisi tuhonnut login* tiedostot.

Korjaus auttoi. Syy ei varmistunut. Uusin nyt löytynyt Plesk-varmuuskopio on päivätty seuraavalle aamulle, 26.1.2011. Ajallinen yhteys on kiinnostava, mutta en tiedä, otinko kopion juuri kyseisen ongelman vuoksi.

Heinäkuun 25. päivänä 2012 lokiin ilmestyi ensimmäinen tässä analyysissä löydetty BOT for JCE -tunniste. Syyskuun 29. päivänä 2012 puolestaan kirjoitin sähköpostissa, että Joomla-järjestelmään oli joskus murtauduttu, tiedostojen linkittäminen ei onnistunut ja tietokannan korjaaminen vaikutti hankalalta. Samassa viestissä harkitsin Facebookia vaihtoehtona:

> Juuri noiden päivitys/hakkerointiongelmien takia olisi hyvä saada tiedot jonnekin missä ihmiset kuitenkin käyvät ja ajattelin Facebookin olevan sellainen.

Nämä kaksi havaintoa eivät todista yhteistä hyökkääjää tai edes samaa tietomurtoa. Ne dokumentoivat kuitenkin kasvavaa ylläpitovelkaa. [Joomlan oma versiohistoria](https://docs.joomla.org/Joomla_1.5_version_history) kertoo 1.5-sarjan elinkaaren päättymisestä vuonna 2012. Vuoden 2013 marraskuun [julkaisutiedot](https://www.joomla.org/announcements/release-news/joomla-3-2-0-stable-released.html) kuvaavat myös epävirallisen tietoturvatuen jatkuneen vain vuoden 2012 loppuun.

![Aikajana vuosilta 2005–2026](11-timeline.svg)

*Kuva 1. Tapahtuma-aikaiset viestit ja myöhemmän analyysin aikajana. Vuosien 2011, 2012 ja 2013 ongelmia ei ole osoitettu yhdeksi jatkuvaksi hyökkäykseksi.*

## 3. Aineisto ja menetelmä

Alkuperäinen pääloki, `access_log.processed`, oli 376 988 072 tavua ja sisälsi 1 519 638 lokiriviä ajalta 30.12.2011–15.12.2013. Löytyneen kaksoiskappaleen SHA-256 oli sama:

```text
7e9a28833532119cf9091ae3a5b5b94bd5094292301590836064eaa2e83f8e43
```

Samaa aineistoa ei siis laskettu kahdesti. Joulukuulta 2013 säilyi lisäksi kolmen Joomla-tietokannan pakattuja vedoksia. Varsinaista hyökkäysajan tiedostovarmuuskopiota tai alkuperäistä haittakoodia ei ole löydetty käytettävissä olevasta arkistosta. Vanhempia Plesk-kopioita on vuosilta 2008–2011.

Analyysi tehtiin paikallisesti Linuxissa AWK:lla, grepillä, Pythonilla ja RIPEstatin historiallisilla reitityskyselyillä. Tekoäly avusti kysymysten muodostamisessa, tilastojen tarkastelussa ja visualisoinnissa. Käytimme Apache Combined Log Format -tyyppisestä aineistosta seuraavia muuttujia:

- Lähde-IP, aikaleima, HTTP-metodi ja tiedostopolku.
- HTTP-vastauskoodi ja lokiin kirjattu vastauskoko.
- User-Agent ja Referer silloin, kun ne olivat saatavilla.

Päälokissa ei ole luotettavaa Host-kenttää, joten kaikkia pyyntöjä ei voida sitoa tiettyyn aliverkkotunnukseen. Referer on asiakkaan ilmoittama tieto, ei varmennettu kohde. HTTP 200 ei todista PHP-koodin onnistunutta suorittamista. POST-pyyntöjen sisältöä, HTTP-vastausten varsinaista sisältöä, vuoden 2013 sähköpostipalvelimen raakalokeja tai haittakoodia ei ole käytettävissä. Julkaistut tilastot perustuvat paikallisesti laskettuihin tuloksiin; kuvaajat ovat näiden aggregaattien rekonstruktioita, eivät uusi riippumaton ajo koko lokista.

## 4. Joulukuun 2013 liikennepiikki

![HTTP-pyyntöjen päiväkohtaiset määrät](01-traffic.svg)

*Kuva 2. Kaikki päälokin pyynnöt 1.–15.12.2013. Päivät perustuvat lokin UTC+1-aikaleimoihin. Viimeinen päivä on osittainen.*

Joulukuun ensimmäisen viikon päivittäinen HTTP-liikenne oli noin 950–1 900 pyyntöä. Joulukuun 8. päivänä määrä nousi 4 643:een, kun edellisenä päivänä se oli 1 872. Tämä on noin 148 prosentin kasvu. Päiväkohtainen maksimi 10.12. oli 5 676 pyyntöä.

Lokissa oli koko tarkastelujakson aikana 3 323 BOT for JCE -tunnisteella varustettua pyyntöä. Tunniste ei yksin osoita hyödyntämisen onnistumista. JCE-lisäosassa oli aikakaudella dokumentoituja tiedostojen lataamiseen liittyviä haavoittuvuuksia, esimerkiksi [CVE-2011-5134](https://nvd.nist.gov/vuln/detail/CVE-2011-5134) ja [CVE-2012-2902](https://nvd.nist.gov/vuln/detail/CVE-2012-2902). Ensimmäisen kuvauksessa mainitaan nimenomaan kaksoispäätteinen tiedosto. Tapauksessani tarkkaa JCE-versiota ja hyödyntämisen edellytyksiä ei ole varmennettu.

Joulukuun 7.–8. päivän tapahtumissa JCE:hen kohdistuneita pyyntöjä seurasi pyyntöjä epäilyttäviin PHP- ja PHP/GIF-nimisiin tiedostoihin. Tämä tekee JCE-reitistä vahvan ehdokkaan, mutta ei todista yksittäistä CVE:tä tai onnistuneen murtautumisen täsmällistä mekanismia.

## 5. Kaksi epäiltyä PHP-palvelua

Kaksi polkua nousi tilastoista poikkeuksellisen selvästi esiin:

| Polku | Pyynnöt | Eri lähde-IP:t |
|---|---:|---:|
| /images/stories/newsINSo.php | 898 | 96 |
| /images/stories/sslgBF4.php | 12 799 | 1 672 |
| Yhteensä | 13 697 | 1 719 |

![Kahden PHP-polun päiväkohtainen liikenne](02-endpoints.svg)

*Kuva 3. Ensimmäinen polku havaittiin 7.12. ja toinen 8.12.2013. Jälkimmäisen liikenne kasvoi voimakkaasti.*

![HTTP-vastausten tilat päivittäin](03-status.svg)

*Kuva 4. Kahden polun HTTP 200-, 403- ja 404-vastaukset. Vastauskoodi ei yksin todista tiedoston sisältöä.*

Joulukuun 12. päivänä pelkästään sslgBF4.php:hen kirjattiin 3 177 pyyntöä eli noin 59,8 % kaikista kyseisen päivän päälokin pyynnöistä. En pidä pelkkää kuormituspiikkiä näyttönä palvelunestohyökkäyksestä: liikenteen profiili ja palveluntarjoajan myöhempi selvitys viittaavat pikemminkin palvelun automatisoituun hyödyntämiseen.

![Lähde-IP-osoitteiden päällekkäisyys](04-overlap.svg)

*Kuva 5. Polkujen välillä oli 49 yhteistä lähde-IP:tä; 47 näkyi vain ensimmäisessä ja 1 623 vain toisessa. IP-osoitteiden lukumäärä ei ole hyökkääjien tai laitteiden lukumäärä.*

Yhteisistä osoitteista 45 sai HTTP 200 -vastauksen molemmilta poluilta. Niistä 44:ssä viimeisen ensimmäiseen polkuun kohdistuneen 200-vastauksen ja toiseen polkuun kohdistuneen ensimmäisen 200-vastauksen välinen aika oli positiivinen. Positiivisten välien mediaani oli 44,1 tuntia. Yksi osoite käytti polkuja rinnakkain, joten sen väli oli negatiivinen.

![Positiivisten siirtymäaikojen jakauma](07-transition-gaps.svg)

*Kuva 6. Positiiviset aikavälit, n = 44. Jakauma on ehdollinen valitulle otokselle.*

Tulos sopii osittaiseen siirtymiseen polulta toiselle, mutta ensimmäinen polku oli muutenkin aktiivinen aikaisemmin. Ajoituksesta ei voida päätellä keskitettyä komentopalvelinta tai sitä, että samat ihmiset vaihtoivat työkalua.

## 6. Digitaalinen sormenjälki – 554 tavua

Kaikki 13 697 pyyntöä jakaantuivat 13 619 POST-pyyntöön ja 78 GET-pyyntöön. POST-pyynnöistä 13 617 eli 99,985 % kirjattiin ilman User-Agent-tunnistetta. Kaksi poikkeusta ilmoitti Firefox 16 -tyyppisen tunnisteen ja sai 220 tavun HTTP 200 -vastauksen.

| Metodi ja vastaus | Pyyntöjä |
|---|---:|
| POST 200, 554 tavua | 12 560 |
| GET 200, 221 tavua | 54 |
| POST 200, 579 tavua | 19 |
| POST 200, 220 tavua | 2 |
| POST 403 | 1 035 |
| GET 403 | 24 |
| POST 404 | 3 |

![HTTP-metodin ja vastauskoon sormenjälki](06-fingerprint.svg)

*Kuva 7. Vastausprofiilit. Logaritminen asteikko näyttää myös harvinaiset osumat. Kaikkiaan 12 635 HTTP 200 -vastausta, 1 059 HTTP 403 -vastausta ja kolme HTTP 404 -vastausta.*

Kun etsimme koko 1,5 miljoonan rivin lokista yhdistelmää POST, HTTP 200 ja 554 tavua, löytyi 12 562 osumaa. Niistä 12 560 eli 99,984 % liittyi juuri näihin kahteen polkuun. Kaksi muuta osumaa olivat saman osoitteen /index.php-pyyntöjä tammikuussa 2012. Sama vastauskoko ei todista samaa koodia, mutta yhdessä ajoituksen, HTTP-metodien ja käyttöprofiilin kanssa se muodostaa erittäin tunnusomaisen käyttäytymissormenjäljen.

![579 tavun poikkeamat viidellä lähdeosoitteella](08-variants.svg)

*Kuva 8. Viisi 579 tavun vastauksia saanutta lähde-IP:tä on anonymisoitu A–E. Kaikki saivat myös tavallisia 554 tavun vastauksia.*

Vastauskoon 25 tavun ero voi olla esimerkiksi vakiomuotoinen virheilmoitus. Ilman alkuperäistä vastaussisältöä merkitys jää avoimeksi. HTTP 200 ei ole synonyymi onnistuneelle haittaohjelmakomennolle.

## 7. Neljän tunnin rytmi

Kaikki kahteen polkuun kohdistuneet GET-pyynnöt tulivat samasta lähde-IP:stä. Pyyntöjä oli 78. Ensimmäisten kahden yksittäisen tarkistuksen jälkeen molempia polkuja tarkistettiin 38 kertaa pareittain, pääosin noin neljän tunnin välein ja yleensä 0–2 sekunnin sisällä toisistaan. Tarkistukset jatkuivat myös HTTP 403 -vastausten alettua.

![Automaattisten GET-tarkistusten rytmi](05-monitor.svg)

*Kuva 9. Piste vastaa yhtä GET-pyyntöä. Vihreä = HTTP 200, punainen = HTTP 403. Puuttuvat pisteet ovat puuttuvia havaintoja, eivät nollaksi interpoloitua liikennettä.*

Tämä tukee vahvasti automaattisen saatavuusvalvonnan hypoteesia. Emme tiedä, oliko valvonta hyökkääjän, jonkin ulkopuolisen palvelun vai muun osapuolen tekemää. Emme myöskään tiedä, oliko kyse komentopalvelimesta. Aineistossa erottuvat silti kaksi erilaista toimintaroolia: lähes yksinomaan POST-pyyntöjä tekevä hajautettu käyttö ja yhden osoitteen säännölliset GET-tarkistukset.

## 8. Mitä historiallinen BGP kertoo Venäjä-yhteydestä?

Vuonna 2013 olin jo käynyt lokeja läpi. Löysin vanhasta sähköpostista 15.12.2013 kirjoittamani huomion siitä, että venäläisiksi tulkitsemistani osoitteista oli yritetty päästä administrator-hakemistoon. Nyt oli mahdollista tarkastaa asiaa historiallisella BGP-aineistolla.

Nykyiseen IP- tai ASN-rekisteriin perustuva haku ei riitä 13 vuoden takaisten tapahtumien analysointiin. Reititys, verkkoetuliitteet ja rekisterinhaltijat muuttuvat. Ensimmäiset RIPEstat Routing Status -kyselyt palauttivat tyhjiä origin-kenttiä, vaikka kattavia reittejä löytyi. Emme tulkinneet niitä lopulliseksi näytöksi. Käytimme sen sijaan [RIPE RIS Routing History -rajapintaa](https://stat.ripe.net/docs/data-api/api-endpoints/routing-history.html), ajalta 1.–17.12.2013 ja parametrilla min_peers=1.

| Historiallinen reitti | Origin-AS | Valittuja osoitteita | RIS full-feed -peerejä |
|---|---|---:|---:|
| 81.163.128.0/19 | AS47694 | 3 | 105 |
| 62.76.40.0/21 | AS48172 | 1 | 106 |
| 95.163.64.0/18 | AS12695 | 1 | 106 |
| 173.255.224.0/20 | AS8001 | 1 | 106 |

![Historialliset BGP-reitit](09-bgp.svg)

*Kuva 10. Reitit olivat havaittavissa RIPE RIS -aineistossa 7.12. klo 00.00 – 16.12. klo 07.59.59 UTC. Peerejä ei pidä sekoittaa hyökkääjiin.*

AS47694:n nykyinen nimi on Level-MSK; [RIPE-siirtolokiin perustuva historiatieto](https://rirtracker.com/asn/47694/) kertoo siirrosta Didan Groupilta vuonna 2017. AS48172 esiintyy [marraskuun 2014 RIPE-reititysraportissa](https://www.ripe.net/ripe/mail/archives/routing-wg/2014-November/002883.html) nimellä Oversun, RU. AS12695:n [nykyinen rekisteritieto](https://bgp.he.net/AS12695) yhdistää sen Digital Networkiin Venäjällä. AS8001:n [vuoden 2015 BGP-raportti](https://www.mail-archive.com/apops%40apops.net/msg00304.html) yhdistää sen yhdysvaltalaiseen Net Access Corporationiin. Viimeksi mainittu oli säännöllisiä GET-pyyntöjä tehneen osoitteen historiallinen origin-AS. Lähteiden ajankohdat eroavat toisistaan; emme ole varmistaneet kaikkien operaattorien vuoden 2013 rekisteritietoja erikseen.

Venäläisiin verkkoihin liittyvä havainto on siis perusteltu, mutta verkkoreitin origin ei ole fyysisen sijainnin, käyttäjän kansallisuuden tai valtiollisen toimijan todiste. Kuusi osoitetta valittiin niiden käyttäytymisen perusteella; niitä ei ole satunnaisotettu kaikista 1 719 osoitteesta. Koko joukon historiallista ASN- tai maajakaumaa ei laskettu.

## 9. Mitä palveluntarjoaja tiesi vuonna 2013?

Ratkaiseva tieto löytyi vasta vanhasta Gmail Takeout -arkistosta, joka sisälsi 1 469 vuodelle 2013 päivättyä viestiä, joista 207 joulukuulta. Paikallinen MIME-sisältöhaku palautti alkuperäisen teknisen tukikirjeenvaihdon.

Suncometin asiakaspalvelu ilmoitti 15.12.2013 klo 13.08 Suomen aikaa, että tilin Joomla-asennuksiin oli murtauduttu, tilin kautta oli lähetetty runsaasti roskapostia ja yritetty murtautua muihin järjestelmiin. He epäilivät Joomla-asennusten poistamista ja käyttöoikeuksien muuttamista, ja ilmoittivat oikeuksien olevan korjatut.

Klo 15.03 lähetetyssä vastauksessa palveluntarjoaja täsmensi sähköpostilokin yhdistäneen roskapostin sukuseura.hiltsu.fi:hin ja muun muassa sen /images/index.php-polkuun, jossa heidän arvionsa mukaan oli haittakoodia. Omasta päälokistani löytyi kyseiselle polulle vain yksi täsmällinen osuma, HTTP 403, osana 30 nopean POST-pyynnön sarjaa 13.12.2013. Lokien kattavuus tai aliverkkotunnusten erilliset lokit voivat selittää eron. Emme voi yhdistää tätä osumaa varmasti samaan virtuaalipalvelimeen.

Toinen oleellinen tieto oli se, että jobsearch-aliverkkotunnuksen Joomla-asennus toimi palveluntarjoajan mukaan tilin päätunnuksen oikeuksilla. Olin luullut poistaneeni testiasennuksen jo ajat sitten. Heidän arvionsa mukaan se oli mahdollinen reitti koko webhotellitilin tiedostoihin ja käyttöoikeuksiin. Tilin pääkäyttäjä ei tässä tarkoita fyysisen palvelimen root-käyttäjää.

![Mahdollinen tapahtumien kokonaisrakenne](12-architecture.svg)

*Kuva 11. Palveluntarjoajan raportoima tilin laajuinen oikeusrakenne ja HTTP-lokeista johdetut hypoteesit. Kaikkien PHP-polkujen tarkkaa yhteyttä roskapostiin ei ole todistettu.*

Aineisto ei osoita, olivatko kaikki havainnot saman toimijan tekemiä. Mukana on myös erillisiä RFI-tyyppisiä pyyntöjä ja Joomla-hakemistoihin kohdistuneita kartoituksia, joiden havaitut vastaukset olivat 403. Haavoittunut sivusto voi biologista analogiaa käyttäen olla opportunististen toimijoiden ekologinen lokero. Se ei tarkoita, että näiden toimijoiden keskinäinen suhde olisi tässä tapauksessa selvitetty.

## 10. Kuusi sekuntia ja peruuttamaton päätös

Päälokissa 13.12.2013 klo 00.48.56 (+0100) havaittiin HTTP 200 ja klo 00.49.02 HTTP 403 epäiltyyn PHP-polkuun. Suomen aikaa kello oli 01.48.56–01.49.02. Näiden havaintojen väli on kuusi sekuntia. Se ei ole todistettu käyttöoikeusmuutoksen tai hallinnollisen sulkemisen kesto.

Sähköpostini 15.12. kertoo tyhjiltä näyttäneistä aliverkkotunnuksista, varmuuskopioista ja Pleskin Permission denied -virheestä. Palveluntarjoajan mukaan käyttöoikeuksia oli korjattu. Siksi aiempi hypoteesi palveluntarjoajan automaattisesta sulkemisesta ei ole enää riittävä selitys. Emme tiedä, kuka oikeudet muutti tai milloin, eikä tiedostojen näkymättömyys yksin todista niiden poistamista.

Keskustelin poliisin kanssa ja ilmoitin 16.12.2013, ettei rikosilmoitusta tehtäisi. Tämä oli oma päätökseni silloisten tietojen perusteella, ei poliisin varmennettu attribuutiopäätös.

Yritin vielä rakentaa sivuston uudelleen WordPressillä. Joulukuun 17. päivän viestissä kerroin uusista hakkerointiyrityksistä heti asennuksen jälkeen. Olin analysoinut lokeja, lisännyt .htaccess-estoja ja kokeillut Wiresharkia FTP-ongelmien selvittämisessä. PHP-ympäristöä koskeva automaattinen auditointi 19.12. antoi arvosanan F ja pistemäärän 22,50.

![Tietoturva-auditoinnin raportoidut löydökset](10-audit.svg)

*Kuva 12. Auditoinnin ilmoittamat 3 korkean, 4 keskitason ja 17 matalan riskin löydöstä. Skannerin havainnot eivät ole itsenäinen todiste hyökkäyksen mekanismista.*

Suncomet tarjosi maksutonta palvelinsiirtoa, joka valmistui 8.1.2014. Sivujen lataaminen kesti kuitenkin oman silloisen viestini mukaan edelleen 30 sekunnista minuuttiin. Samana aamuna kirjoitin:

> Enpä jaksa tapella tämän kanssa enää.

Irtisanoin palvelun; Suncomet vahvisti sopimuksen päättyvän 22.3.2014. Otin samana päivänä yhteyttä Viestintävirastoon myös verkkotunnuksen irtisanomisesta. Päätös ajaa hiltsu.fi alas ei siis ollut yhden epäonnistuneen kirjautumisen aiheuttama tunnekuohu. Se oli pitkän ylläpitokuorman ja epäonnistuneiden palautusyritysten seuraus.

Olin tuolloin erittäin kiireinen, eikä minulla ollut mahdollisuutta käyttää vapaa-aikaani jatkuvaan hyökkäysten torjuntaan. Muistan, kuinka pettyneitä Sukuseura Hiltunen ry:ssä oltiin päätökseeni. Olin tehnyt seuran sivuja vapaaehtoisesti. Tekninen häiriö muuttui näin myös yhteisölliseksi menetykseksi: digitaalinen palvelu oli osa monen ihmisen toimintaa, vaikka sen ylläpitovastuu oli käytännössä yhden ihmisen harteilla.

## 11. Mitä tiedämme ja mitä emme?

| Kysymys | Näytön tila |
|---|---|
| Murtauduttiinko webhotellitilille? | Palveluntarjoajan tapahtuma-aikainen, lokeihin perustuva ilmoitus |
| Lähetettiinkö roskapostia ja yritettiinkö muita murtoja? | Palveluntarjoajan ilmoitus; raakoja sähköpostilokeja ei ole |
| Oliko JCE sisäänpääsyreitti? | Vahva lokihypoteesi; tarkka versio ja mekanismi avoinna |
| Olivatko kaksi epäiltyä PHP-polkua teknisesti yhteydessä? | Vahva käyttäytymispohjainen näyttö, ei alkuperäistä koodia |
| Oliko neljän tunnin valvonta automatisoitu? | Erittäin vahva ajoitushavainto; valvojan identiteetti avoin |
| Kuka esti pääsyn 13.12.? | Ei tiedetä |
| Mihin 554 tavun vastaus liittyi? | Ei tiedetä |
| Oliko sukututkimus tai DNA hyökkäyksen kohde? | Ei näyttöä |
| Oliko kyse valtiollisesta hyökkäyksestä? | Ei näyttöä |

Haittakoodin, POST-sisällön, täydellisen vhost-lokiaineiston ja lähtevän liikenteen lokien puuttuminen estää tarkemman attribuution. Tämä ei sulje pois henkilötietojen vaarantumista; siitä ei vain voida tehdä johtopäätöstä näillä lähteillä. Kaikki IP-osoitteet eivät ole välttämättä haitallisia, eivätkä ne vastaa yksilöllisiä ihmisiä.

## 12. Mitä tästä opimme vuonna 2026?

Ensimmäinen opetus on tilien ja sovellusten eristäminen. Vanhentunut, unohtunut testiasennus ei saa jakaa tuotannon laajuisia oikeuksia. Toinen on ylläpidon elinkaaren huomioiminen: tietoturvapäivitysten päättyminen on suunnittelukysymys, ei pelkkä tekninen yksityiskohta. Kolmas on palautettavuus. Tietokannan varmuuskopio ei korvaa tiedostojärjestelmän varmuuskopiota, ja verkosta erillinen, testatusti palautettava kopio voi olla ainoa tie takaisin.

Vuonna 2012 harkitsin Facebookia, koska dynaamisen sivuston ylläpito oli työlästä. Vuonna 2026 julkaisen kirjoituksiani Hugolla ja Gitillä. Staattinen sivusto poistaa julkisen PHP-suorituksen ja jatkuvasti verkossa olevan sovellustietokannan tarpeen. Se ei poista kaikkia riskejä – versionhallintatilit, riippuvuudet, CI/CD ja varmuuskopiot on edelleen suojattava. Sisällön omistaminen ei myöskään tarkoita, että sen hosting-palvelu olisi immuuni katkoksille.

Tietoturva ei voi perustua siihen, että vapaaehtoisella ylläpitäjällä on rajattomasti aikaa. Jos palvelu on yhteisön kannalta tärkeä, ylläpitovastuun, varmuuskopioiden ja lopettamissuunnitelman on oltava yhteisönkin tiedossa.

Geneettisessä sukututkimuksessa menneisyyttä rekonstruoidaan mutaatioiden jättämistä jäljistä. Digitaalisessa forensiikassa tarkastellaan järjestelmien jättämiä jälkiä. Molemmissa tapauksissa tulkinta vaatii vertailuaineistoa, vaihtoehtoisia hypoteeseja ja kykyä erottaa havainto päätelmästä.

**Vuonna 2013 menetin toimivan verkkosivuston. Vuonna 2026 ymmärsin huomattavasti paremmin, mitä sille tapahtui.** Tämä oli mahdollista, koska olin säilyttänyt tietoa, jonka tulevaa käyttötarkoitusta en vielä silloin tuntenut.

## Aineisto, lähteet ja toistettavuus

- Omistajan yksityinen HTTP-loki `access_log.processed`, 30.12.2011–15.12.2013; SHA-256 yllä. AWK- ja Python-analyysien aggregoidut tulokset 17.12.2026.
- Yksityinen sähköpostiarkisto: Suncomet 27.6.2005, 25.1.2011, 15.–20.12.2013 ja 8.1.2014; omat viestini 25.1.2011, 29.9.2012, 15.–20.12.2013 ja 8.1.2014. Lainaukset ovat rajattuja otteita; tunnisteita, salasanoja ja muiden henkilöiden tietoja ei julkaista.
- RIPE NCC [Routing History](https://stat.ripe.net/docs/data-api/api-endpoints/routing-history.html) ja [Routing Status](https://stat.ripe.net/docs/data-api/api-endpoints/routing-status.html). Kyselyt: 81.163.128.0/19, 62.76.40.0/21, 95.163.64.0/18 ja 173.255.224.0/20; 1.–17.12.2013 UTC; min_peers=1; aineisto haettu 17.12.2026.
- [Joomla 1.5 -versiohistoria](https://docs.joomla.org/Joomla_1.5_version_history), [JCE CVE-2011-5134](https://nvd.nist.gov/vuln/detail/CVE-2011-5134), [JCE CVE-2012-2902](https://nvd.nist.gov/vuln/detail/CVE-2012-2902).
- [Kuvaajien aggregoidut lähdetiedot ja generointikoodi](https://github.com/ollavarma-create/blog/tree/main/tools/hiltsu-2013). Kuvien pohjana ovat omistajan paikallisen analyysin tulokset. Raakalokeja tai alkuperäisiä sähköposteja ei julkaista.

Aiheesta myös: [Digitaalinen arkeologia – oikeus muistaa](../digital-archaeology-right-to-remember/) ja [Tietoturva vuonna 2005 ja tekoälyn aikakaudella](../tietoturva-vuonna-2005/).
