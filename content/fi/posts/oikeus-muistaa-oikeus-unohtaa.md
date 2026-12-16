---
title: "Oikeus muistaa, oikeus unohtaa – digitaalisen itsemääräämisoikeuden paradoksi"
date: 2026-12-16T11:18:00+02:00
draft: false
featured: false
categories: ["society", "history"]
contentType: "essay"
status: "active"
translationKey: personal-data-retention
slug: oikeus-muistaa-oikeus-unohtaa
description: "Henkilökohtainen Data Retention Plan, LinkedInin tietovienti, pankkitositteet ja verotus: miksi digitaalinen autonomia edellyttää sekä muistamista että unohtamista."
tags: ["Arkistointi", "Tietosuoja", "Digitaalinen itsemääräämisoikeus", "LinkedIn", "Data retention", "Oikeusturva"]
---

*Mitä minun pitäisi säilyttää ja mitä minun pitäisi poistaa? Kysymys on samalla tekninen, taloudellinen, oikeudellinen ja filosofinen.*

## Vuodenvaihteen tietotilinpäätös

Miksi oikeastaan tarkastelen näin vuodenvaihteessa vanhoja dokumenttejani? Yritysmaailmasta minuun on juurtunut tapa, jota kutsutaan nimellä Document Retention Plan. Asiakirjojen säilyttäminen ei ole pelkkää varmuuskopiointia, vaan suunnitelmallista tiedon elinkaaren hallintaa: mitä säilytetään, millä perusteella, kuinka kauan ja miten tieto lopulta poistetaan?

Edellisessä kirjoituksessani [Kun bitit säilyvät mutta tieto katoaa](https://ollavarma-create.github.io/blog/fi/posts/kun-bitit-sailyvat-mutta-tieto-katoaa/) tarkastelin digitaalisen muistin teknistä haurautta. Tällä kertaa kysymys on päinvastainen. Entä jos tieto säilyy silloin, kun haluaisin sen katoavan, mutta on vaikeasti saatavissa silloin, kun tarvitsisin sitä?

Yrityksissä retention-käytäntöä ohjaavat muun muassa lakisääteiset velvoitteet, tietosuoja ja liiketoiminnan tarpeet. Oikeudellisesti merkityksellistä aineistoa ei saa hävittää tutkinnan tai oikeusriidan estämiseksi. Niin sanottu *legal hold* tarkoittaa normaalin poistamisen keskeyttämistä, kun aineistoa tarvitaan asian selvittämiseen. Sama ajatus on hyödyllinen myös yksityishenkilön arkistoinnissa.

Olen itse pyrkinyt puhdistamaan tarpeettomia tietojani ainakin kerran vuodessa. Kokemus on kuitenkin opettanut, ettei dokumentin tulevaa arvoa voi aina päätellä sen nykyisestä käyttötarpeesta.

## LinkedIn: lähes 18 vuotta digitaalista historiaa

Liityin LinkedIniin kesäkuussa 2008. Luovuttuani Facebookista noin vuonna 2020 käytin LinkedIniä aktiivisemmin, koska ajattelin ammatillisen verkoston soveltuvan paremmin asiakeskusteluun. Kokemukseni ei vastannut odotuksia.

Arviolta vuodesta 2023 alkaen sovelsin LinkedInissä henkilökohtaista Data Retention Plania. Poistin vanhoja julkaisuja jo niiden näkyvyyden hiipuessa ja pyrin viimeistään vuodenvaihteessa poistamaan edellisen vuoden julkaisut ja kommentit. Vuoden alussa profiilissani oli käytännössä yksi julkaisu, jossa ilmoitin tehneeni tämän puhdistuksen. Halusin aloittaa uuden vuoden puhtaalta pöydältä. Sosiaalinen media ei ollut minulle pysyvä arkisto.

Marraskuun 28. päivälle 2024 päivätyssä omassa kirjoituksessani *LinkedIn kommenttien poisto – mikä frustroiva kokemus!* dokumentoin kommenttien poistamisen vaikeutta. Kokeilin vanhaa JavaScript-ratkaisua sekä AutoKey- ja PyAutoGUI-työkaluja. Lopulta pyysin LinkedInin tukea poistamaan yli kuukauden vanhat kommenttini. Kirjoitus kertoo, ettei vastausta siihen mennessä ollut tullut. Yksittäisten kommenttien manuaalinen poistaminen vei aikaa.

Vuonna 2025 olin jo päättänyt luopua LinkedInistä. Helmikuun 20. päivänä 2026 selatessani omaa kommentointihistoriaani havaitsin kuitenkin vuosien takaisten kommenttieni olevan jälleen nähtävissä. Dokumentoin tilanteen kuvakaappauksilla ja videotallenteella. Kuvakaappauksessa kello on 14.02 ja käyttöliittymä näyttää noin kaksi vuotta vanhaa kommentointia.

En julkaise kuvakaappauksia tai videota, koska niissä näkyy myös muiden ihmisten tietoja. Alkuperäisaineisto on omassa arkistossani. Tein asiasta kantelun tietosuojavaltuutetulle. En esitä tässä viranomaisen ratkaisemaa oikeudellista johtopäätöstä.

Havaintoni on, että aiemmin poistetuiksi kokemani kommentit olivat jälleen näkyvissä. Vuoden 2024 kirjoitus dokumentoi poistamisyrityksiä, mutta ei todista jokaisen vuonna 2026 näkyneen kommentin aikaisempaa poistamista. Emme myöskään tiedä, oliko tekninen syy looginen poisto (*soft delete*), synkronointivirhe, välimuisti, indeksointi tai jokin muu mekanismi.

## Mitä LinkedInin tietovienti sisälsi?

Samalle päivälle, 20.2.2026, päivätty perustason vientipaketti sisälsi 42 alkuperäistä tiedostoa, joista kymmenen oli HTML-artikkeleita. Hakemistolistauksessa ei ollut erillistä tavallisten syötejulkaisujen, kommenttien tai tukipyyntöjen tiedostoa. Yksityisviestit olivat mukana, mutta kuvaamani tukipyyntö ei löytynyt niiden joukosta.

LinkedInin [tietovientiohje](https://www.linkedin.com/help/linkedin/answer/a1339364/downloading-your-account-data?lang=en) kuvaa erilaisia tietoluokkia ja vientivaihtoehtoja. Perusvienti ei ole sama asia kuin kattava GDPR:n mukainen henkilötietojen tarkastuspyyntö. Tiedoston puuttuminen ei osoita, ettei tietoa olisi muualla palvelussa.

Erityisen kiinnostava on Rich_Media.csv. Siinä on 130 yksilöllistä mediaosoitetta ja alkuperäiseen lataukseen viittaavaa päivämäärää. Vanhimmat ovat vuodelta 2018.

{{< figure src="/blog/images/personal-data-retention/media-fi.svg" alt="Mediatietueiden vuosijakauma: 2018 25, 2019 20, 2020 45, 2021 0, 2022 1, 2023 0, 2024 0, 2025 33 ja 2026 6" caption="Kuva 1. LinkedInin 20.2.2026 päivätyn Rich_Media.csv-tiedoston 130 tietuetta latausvuoden mukaan. Ei kaikkien latausten eikä palvelimella edelleen olevien tiedostojen inventaario." >}}

| Media | Tietueita |
|---|---:|
| Valokuvat | 62 |
| Videot | 37 |
| Artikkelien kansikuvat | 21 |
| Artikkelien sisältökuvat | 7 |
| Syötteen dokumentit | 3 |
| Yhteensä | 130 |

Kaikkiaan 90 tietuetta on vuosilta 2018–2020. Mediaosoitteissa on aikarajoitukseen viittaavia parametreja. Niitä ei ole tässä tutkimuksessa testattu, eikä metatiedon olemassaolo todista varsinaisen kuvan tai videon nykyistä saatavuutta. En voi myöskään osoittaa jokaisen mediaresurssin poistamisen ajankohtaa.

Vientipaketin HTML-artikkeleista puuttuivat kuvat kokemukseni mukaan. Tarkemmin tarkastettu artikkeli, joka oli julkaistu 19.2.2026, sisälsi tekstin, CSS-tyylit ja alkuperäisen julkaisuosoitteen, mutta ei kuvia. Pelkkä vientitiedosto ei siis takaa täydellistä julkaisuhistoriaa. Tämän artikkelin mukanaolo viennissä ei osoita aiemmin poistetun artikkelin palautumista.

## Algoritminen minä ja jälkimuisti

Ad_Targeting.csv sisälsi yhden käyttäjää kuvaavan rivin ja 32 kenttää, joista 27 oli täytetty. Puolipisteillä eroteltuja osaamisnimikkeitä oli 2 204 ja kiinnostuksen kohteita 147. Nämä ovat listan alkioiden lukumääriä, eivät todennettuja taitoja tai itsenäisesti mitattuja kiinnostuksen kohteita.

| Esimerkki luokituksesta | Vientitiedoston arvo |
|---|---|
| Ikäryhmä | 25 to 34 |
| Urataso | Entry |
| Työkokemus | 12+ years |

Ikäryhmä oli selvästi väärä. Urataso ei vastannut omaa käsitystäni ammatillisesta historiastani. Inferences_about_you.csv sisälsi viisi päätelmää. Palvelu luokitteli minut muun muassa teknologiasta kiinnostuneeksi ja aktiiviseksi sisällöntuottajaksi, joka vaikuttaa yleiseen mielipiteeseen ja julkiseen politiikkaan. Jälkimmäinen oli algoritmin luokitus, ei mitattu yhteiskunnallinen vaikutusvaltani.

Tiedon alkuperä ja johtamisen menetelmät eivät käy ilmi näistä tiedostoista. Miten nämä luokitukset muuttuvat, kun alkuperäinen julkaisu tai käyttäjätoiminta poistetaan? Kutsun mahdollista alkuperäisestä toiminnasta eriytynyttä laskennallista muistia *algoritmiseksi jälkimuistiksi*. Kyse on tässä ehdottamastani käsitteestä ja tutkimuskysymyksestä, ei osoitetusta LinkedInin sisäisestä poistomenettelystä.

Ihmisen eletty todellisuus, hänen itse esittämänsä digitaalinen minä ja järjestelmän laskennallinen representaatio eivät välttämättä vastaa toisiaan.

Toinen syy luopumishaluuni oli kokemukseni siitä, että LinkedInin näkyvyys ei suosinut syvällistä asiakeskustelua. Olen käsitellyt tätä jo artikkeleissani [Kun algoritmi alkaa säädellä sananvapautta](https://ollavarma-create.github.io/blog/fi/posts/kun-algoritmi-saadella-sananvapautta-linkedin/), [Exploiting Human Psychology in Tech Design](https://ollavarma-create.github.io/blog/en/posts/exploiting-human-psychology-in-tech-design-past-lessons-and-the-ai-driven-future/) ja [Going dark across the platform stack](https://ollavarma-create.github.io/blog/en/posts/going-dark-platform-stack/). En päättele yksittäisistä näkyvyyskokemuksista algoritmin todellisia painotuksia.

## Medium ja ulkoiset riippuvuudet

Luovuin myös Mediumista, koska en halunnut lukijoiden joutuvan maksamaan kirjoitusteni lukemisesta. Omassa arkistossani on 26.1.2025 päivätyn viennin yhteydessä tallennettu HTML-artikkeli vuodelta 2024. Havaintoni mukaan poistamiini artikkeleihin liittyneitä kuvia pystyi edelleen näkemään vientiaineiston kautta.

Kuvien alkuperäisiä HTML-osoitteita ja niiden tämänhetkistä verkkosaatavuutta ei ole tässä tarkistettu. Havainto ei siksi osoita, että Medium säilyttäisi kaikki poistetut kuvat pysyvästi. Se nostaa esiin yleisen arkistointiongelman: paikallinen HTML voi näyttää kokonaiselta dokumentilta, vaikka kuvat latautuisivat muualta. Käyttäjä ei välttämättä omista itsenäistä kopiota koko aineistosta.

LinkedInin [tietosuojaselosteen](https://www.linkedin.com/legal/privacy-policy) mukaan suljetun tilin tietoja poistetaan yleensä 30 päivässä, poikkeuksin. Tilin sulkeminen, yksittäisen julkaisun poistaminen, mediaobjektien poistuminen ja johdettujen tietojen poistaminen ovat eri asioita. Nykyinen seloste ei yksin kerro, miten aikaisemmat poistopyyntöni käsiteltiin.

## Kun tieto irrotetaan asiayhteydestään

Marraskuun 2024 kirjoitukseni käsitteli myös ammatillisen verkoston paljastumista sekä riskiä, että vanhoja kommentteja käytetään toisessa asiayhteydessä. Olen kokenut, että tieteellisiksi tarkoitetuista keskusteluista tehtyjä tulkintoja välitettiin entisille työnantajilleni. En voi osoittaa kaikkien yhteydenottojen motiiveja.

Helen Nissenbaumin [Privacy as Contextual Integrity](https://digitalcommons.law.uw.edu/wlr/vol79/iss1/10/) (2004) tarjoaa tälle teoreettisen viitekehyksen. Yksityisyys ei ole vain tiedon salaisuutta; merkitystä on myös sillä, kenelle tietoa välitetään, missä asiayhteydessä ja minkä sääntöjen mukaan. Tiedon käyttötarkoituksen vähittäistä laajenemista kutsutaan usein *function creepiksi*.

Myös GDPR:n 5 artiklassa säädetään muun muassa käyttötarkoitussidonnaisuudesta, minimoinnista, täsmällisyydestä ja säilytyksen rajoittamisesta. Artiklat 15, 16, 17 ja 20 koskevat pääsyä tietoihin, oikaisemista, poistamista ja tietyin edellytyksin siirrettävyyttä. Oikeus poistamiseen ei ole ehdoton: esimerkiksi lakisääteiset velvoitteet ja oikeusvaateet voivat edellyttää säilyttämistä. [EU:n yleinen tietosuoja-asetus](https://eur-lex.europa.eu/eli/reg/2016/679/oj).

{{< figure src="/blog/images/personal-data-retention/lifecycle-fi.svg" alt="Käsitteellinen vertailu käyttäjän, palvelun ja todistusarvon erilaisista tiedon elinkaarista" caption="Kuva 2. Kolme tiedon elinkaarta. Havainnollistava malli, ei mitattuja säilytysaikoja eikä väite tietyn palvelun arkkitehtuurista." >}}

## Säästövakuutus: kun menneisyyttä pitää todistaa

Lasteni synnyttyä otin heille säästövakuutukset, joihin maksoin vuosien ajan pieniä summia. Myöhemmin niihin kertyi myös lasten omia palkkatuloja ja isovanhemmilta saatuja perintöjä. Vakuutusten ehtojen mukaan varat oli nostettava viimeistään 30 vuoden iässä.

Kun vakuutukset nostettiin, lapset maksoivat tuotoista pääomatuloveroa. Tämän jälkeen Verohallinto katsoi varoja lahjaksi ja määräsi myös lahjaverotusta. Ensimmäinen muutoksenhakumme ei menestynyt. Jouduimme pyytämään pankilta yli kymmenen vuoden takaisia tapahtumatositteita, joiden hankkiminen maksoi. Muistikuvani mukaan yli kaksi vuotta vanhoista kuiteista perittiin erillinen palvelumaksu.

Myöhemmässä käsittelyssä myös lasten tulotietoja tarkastettiin, ja omien varojen osalta vaatimus hyväksyttiin. Alaikäisyyden aikana maksettuihin lahjoihin liittyvä vero jäi maksettavaksi.

Kuvaan tässä omaa kokemustani, en oikeudellista ennakkotapausta tai yleistä sääntöä säästövakuutusten verottamisesta. Sopimuksen ja päätösten yksityiskohtia ei julkaista. Mutta tapaus opetti, että vuosia vanhat tositteet voivat olla ratkaisevia oman oikeusturvan kannalta.

## Pankki ei ole henkilökohtainen pitkäaikaisarkisto

Pankin sisäinen säilytysaika, asiakkaan sähköinen pääsy, maksuttoman palvelun kesto ja yksittäisen maksutositteen saatavuus ovat eri asioita.

| Pankki | Esimerkki julkaistusta tiliotekäytännöstä |
|---|---|
| [Säästöpankki](https://www.saastopankki.fi/fi-fi/tilit-kortit-ja-maksaminen/tilit/kayttotili) | Kuluva ja edellinen vuosi maksutta; vanhempien haku ja toimitus maksullista. |
| [OP](https://www.op.fi/henkiloasiakkaat/paivittaiset/tilit/tilien-hoito) | Kuusi edellistä vuotta maksutta; yli kymmenen vuotta vanhoja tiliotteita ei voi saada. |
| [Danske Bank](https://danskebank.fi/sinulle/asiakaspalvelu/tilit/tiliote?section=loytaminen) | Kuluva ja kuusi edellistä vuotta sähköisessä arkistossa. |

Käytännöt ovat pankkikohtaisia ja voivat muuttua. Vertailu koskee tiliotteita, ei kaikkien yksittäisten maksutositteiden hintaa tai saatavuutta. Säästöpankin nykyinen ohje vastaa hyvin muistikuvaani kahden vuoden rajasta, mutta ei todista oman tapaukseni historiallista hinnoittelua.

Tallenna pankin virallinen PDF-tiliote muuttamattomana. Vie tapahtumat lisäksi CSV-muotoon, jos mahdollista. CSV helpottaa hakua ja laskentaa, mutta tapahtumaluettelo ei välttämättä korvaa virallista dokumenttia. Säilytä myös tärkeät yksittäiset kuitit, sopimukset ja päätökset.

## Verotuksen määräaika ei ole todisteen enimmäisikä

Suomessa tavallisen henkilöasiakkaan veroilmoitusta täydentäviä tositteita säilytetään Verohallinnon [ohjeen](https://www.vero.fi/henkiloasiakkaat/verokortti-ja-veroilmoitus/veroilmoitus_ja_verotuspaato/kuitit_ja_tosittee/) mukaan pääsääntöisesti kolme vuotta verovuoden päättymisestä. Muistiinpanovelvollisen toiminnan, kuten arvopaperikauppojen, tositteisiin sovelletaan kuuden vuoden säilytysaikaa ([arvopaperien ilmoittamisohje](https://www.vero.fi/tietoa-verohallinnosta/yhteystiedot-ja-asiointi/lomakkeet/tayttoohjeet/9a-arvopapereiden-luovutusvoitot-ja--tappiot-t%C3%A4ytt%C3%B6ohje/)).

Tuloverotuksen viranomaisaloitteinen oikaisuaika on normaalisti kolme vuotta verovuotta seuraavan vuoden alusta. Laissa on myös erityisiä jatkettuja määräaikoja ja rikosperusteinen määräaika. Katso [Verotuksen muuttaminen viranomaisaloitteisesti](https://www.vero.fi/syventavat-vero-ohjeet/ohje-hakusivu/49036/verotuksen-muuttaminen-viranomaisaloitteisesti4/). Eri verolajeilla ja tilanteilla on omat sääntönsä.

Jos esimerkiksi vuonna 1996 hankittu veronalaisesti myytävä kiinteistö luovutetaan vuonna 2026, vuoden 1996 hankintahinnan tosite voi olla välttämätön vuoden 2026 luovutusvoiton selvittämiseksi. Vanhaa verovuotta ei tarvitse avata uudelleen. Sama koskee vuoden 2010 perusparannuslaskua. Omaisuuteen liittyvät tositteet on järkevää säilyttää ainakin luovutukseen ja sitä koskevien määräaikojen sekä mahdollisen riidan päättymiseen saakka.

### Osakesijoittajan hankintameno

Tavallisella arvo-osuustilillä todellinen hankintameno tai hankintameno-olettama voi vaikuttaa ratkaisevasti verotettavaan voittoon. [Verohallinnon ohjeen](https://www.vero.fi/henkiloasiakkaat/omaisuus/sijoitukset/osakkeiden_myynt/) mukaan olettama on 20 % luovutushinnasta alle kymmenen vuoden omistuksissa ja 40 % vähintään kymmenen vuoden omistuksissa. Olettamaa käytettäessä ei vähennetä erikseen todellista hankintamenoa tai myyntikuluja.

Esimerkki: sijoittaja ostaa vuonna 2004 osakkeita 15 000 eurolla ja myy ne vuonna 2026 hintaan 20 000 euroa.

| | Todellinen hankintameno | Hankintameno-olettama |
|---|---:|---:|
| Myyntihinta | 20 000 € | 20 000 € |
| Vähennys | 15 000 € | 8 000 € |
| Verotettava voitto | 5 000 € | 12 000 € |
| Vero (30 %) | 1 500 € | 3 600 € |

Ero on 2 100 euroa. Laskelma olettaa 30 %:n verokannan, ei muita pääomatuloja, vähennyksiä tai kaupankäyntikuluja. Kyseessä ei ole osakesäästötili. Hankintameno-olettama voi toisessa tilanteessa olla edullisempi. Tosite säilyttää mahdollisuuden osoittaa todellisen hankintamenon, myös silloin kun myynti on tappiollinen.

Säilyttäisin tiliotteiden lisäksi kauppalaskelmat, hankintaerien päivämäärät ja kulut, arvopaperien siirtotiedot, yhtiötapahtumat sekä perintö- ja lahjaverotusarvot. Pelkkä tililtä veloitettu rahamäärä ei aina yksilöi hankintaerää riittävästi.

## Henkilökohtainen Data Retention Plan

En ehdota kaikkien tietojen ikuista säilyttämistä. Ehdotan riskiperusteista ja tapahtumaperusteista mallia, jossa säilytyksen peruste on tiedossa.

| Säilytysluokka | Käytännön suositus |
|---|---|
| Pitkäaikainen tai pysyvä | Tiliotteet, merkittävät maksutositteet, vakuutussopimukset, perintö- ja lahjaveropäätökset, omistus- ja koulutusasiakirjat. |
| Tapahtumaperusteinen | Omaisuuden hankintaerät, remontit ja sopimukset: vähintään siihen liittyvän myöhemmän tapahtuman ja oikeudellisten määräaikojen loppuun. |
| Määräaikainen | Tavanomaiset verotositteet, ostokuitit ja takuuasiakirjat niiden todellisen tarpeen ja vaatimusten mukaan. |
| Vuosittain arvioitava | Sähköposti, henkilökohtaiset projektit, valokuvat, julkaisut ja pilvipalvelujen sisältö. |
| Hallitusti poistettava | Tilapäistiedostot, tarpeettomat kopiot ja vanhentuneet tiedot, joilla ei ole säilytysperustetta. |
| Poistamisen keskeytys | Keskeneräiset riidat, viranomaisasiat ja oikeusvaateet. |

Pysyvä säilytys tarkoittaa tässä henkilökohtaista riskienhallintasuositusta eikä yleistä lakisääteistä velvollisuutta. Myös arkiston tietoturvariski kasvaa, jos säilyttää tarpeetonta aineistoa. Arkisto on salattava, varmuuskopioitava ja sen palautettavuus on testattava. Myös salausavainten ja käyttöohjeiden pitkäaikainen saatavuus on huomioitava.

## Vuosittainen henkilökohtainen tietotilinpäätös

{{< figure src="/blog/images/personal-data-retention/review-fi.svg" alt="Vuosittaisen tietotilinpäätöksen vaiheet: inventoi, kotiuta, luokittele, suojaa, testaa ja poista harkiten" caption="Kuva 3. Ehdottamani vuosittainen henkilökohtainen tietotilinpäätös." >}}

- Lataa viralliset pankkitiliotteet ja tapahtumatiedot sekä sijoitus- ja vakuutusasiakirjat.
- Kokoa veropäätökset, merkittävät kuitit ja omaisuuden hankintahistoria.
- Kotiuta pilvipalveluista tarvitsemasi tiedot ja varmista, että kuvat ja liitteet avautuvat myös ilman verkkoa.
- Arvioi säilyttämisen peruste, määräaika ja mahdolliset keskeneräiset asiat.
- Suojaa aineisto, tee erillinen varmuuskopio ja testaa palautus.
- Poista vasta tämän jälkeen tarpeettomat tiedot, joiden poistamiselle ei ole oikeudellista tai muuta perusteltua estettä.

Pankkitiedon tilantarve on pieni. Jos vuosittainen arkisto olisi 10 megatavua, 80 vuoden arkisto veisi noin 800 megatavua, vain 0,08 prosenttia yhden teratavun levytilasta (desimaalinen laskenta). Todelliset tiedostokoot vaihtelevat ja kustannuksiin kuuluvat myös ylläpito, suojaus ja varmuuskopiot.

## Oikeus muistaa ja oikeus unohtaa

Tietojen poistaminen sosiaalisesta mediasta ja taloudellisen todistusaineiston säilyttäminen vaikuttavat vastakkaisilta tavoitteita. Niillä on kuitenkin yhteinen lähtökohta: haluan itse hallita tietoni elinkaarta.

Tietosuojan paradoksi on, että jouduin itse säilyttämään tietojen poistamiseen liittyvää aineistoa voidakseni osoittaa, ettei poistaminen kokemukseni mukaan toteutunut odotetusti. Vuoden 2024 kirjoitus, jonka olisin voinut tarpeettomana hävittää, sai uuden todistusarvon vuonna 2026.

Digitaalinen itsemääräämisoikeus merkitsee minulle oikeutta ja käytännön kykyä muistaa, unohtaa, tietää ja todistaa. Nämä ovat ehdottamani käsitteelliset ulottuvuudet, eivät sellaisenaan luettelo lakisääteisistä oikeuksista.

Dokumentin ikä ei kerro sen arvosta. Joskus dokumentin arvo realisoituu vasta vuosikymmenien kuluttua. Toisinaan tarpeeton tieto puolestaan jää elämään paljon pidempään kuin sen alkuperäinen käyttötarkoitus.

Olemme ulkoistaneet osan muististamme instituutioille, joiden elinkaari ja intressit poikkeavat omistamme. Henkilökohtainen tietotilinpäätös on yksi tapa vähentää tätä riippuvuutta.

Seuraavaksi tutkin vanhoja Pegasus Mail -arkistoja ja Virtual PC -levykuvia käytännössä. Niiden palautettavuudesta en vielä tee johtopäätöksiä.

## Aineisto ja rajaukset

- Henkilökohtainen arkisto: 28.11.2024 päivätty kirjoitus kommenttien poistamisesta, LinkedIn-kuvakaappaukset ja videotallenne 20.2.2026 sekä samalle päivälle päivätty perustason tietovienti. Media-, mainonta- ja päättelytietueet analysoitiin paikallisista CSV-tiedostoista; lukumäärät kuvaavat kyseistä vientiä.
- Kuvallista todistusaineistoa, tunnisteellisia CSV-rivejä, allekirjoitettuja URL-osoitteita ja perheen veroasiakirjoja ei julkaista.
- Medium-havainto ja säästövakuutustapaus ovat omakohtaisia kuvauksia. Palvelinten sisäistä tilaa, jokaisen poistopyynnön toteutumista tai viranomaisratkaisua ei ole tässä varmennettu.
- Tekstissä linkitetyt palvelu- ja vero-ohjeet tarkistettu 16.12.2026; käytännöt voivat muuttua. Artikkeli ei ole henkilökohtaista vero- tai oikeudellista neuvontaa.
