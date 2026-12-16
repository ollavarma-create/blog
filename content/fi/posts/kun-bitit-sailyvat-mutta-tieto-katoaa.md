---
title: "Kun bitit säilyvät mutta tieto katoaa – digitaalisen muistin hauraus"
date: 2026-12-15T20:13:00+02:00
draft: false
categories: ["history", "engineering"]
contentType: "essay"
status: "active"
translationKey: digital-memory-fragility
slug: kun-bitit-sailyvat-mutta-tieto-katoaa
description: "Omakohtainen matka 1980-luvun kotitietokoneista salattuihin arkistoihin ja tekoälyyn – sekä käytännön periaatteet digitaalisen tiedon pitkäaikaissäilytykseen."
tags: ["Digitaalinen säilyvyys", "Tietoturva", "Teknologiahistoria", "Cryptoleaf", "Tekoäly", "Arkistointi"]
---

*Pohdintaa pitkäaikaisesta tiedonsäilytyksestä, salauksen paradokseista ja teknologisista riippuvuuksista.*

## Matka omaan digitaaliseen menneisyyteeni jatkuu

Aikaisemmassa kirjoituksessani [Pakettiradiosta generatiiviseen tekoälyyn](https://ollavarma-create.github.io/blog/fi/posts/pakettiradiosta-generatiiviseen-tekoalyyn/) tarkastelin yli neljän vuosikymmenen mittaista matkaani tietotekniikan parissa. Joulukuussa 2026 jatkoin arkistojeni tutkimista. Löysin Excel-tiedostoja vuodelta 1992, poliisin tietotekniikkakoulutuksen suunnitelmia, laiteinventointeja, verkkosuunnitelmia, Y2K-dokumentaatiota ja kansainvälisen tietohallinnon esityksiä.

Osa avautui lähes ongelmitta, osa vaati enemmän työtä. Muutoissa olin hävittänyt lukuisia CD-ROM-levyjä ja muita tallennusmedioita, joiden mukana oli todennäköisesti kadonnut huomattava määrä ammatillista historiaani. Kaikkein kiinnostavinta oli kuitenkin huomata, että osa tiedosta oli kadonnut, vaikka tiedostot olivat edelleen tallessa.

## Ensimmäiset tietokoneet

Pieksämäen radioamatöörikerholla OH4AB oli käytössä Apple II vihreällä kuvaputkinäytöllä. Muistan pelanneeni sillä peliä, jossa jahdattiin Hitleriä. Pelin nimi oli Castle Wolfenstein ja sitä voi pelata virtuaalisesti täällä [Castle Wolfenstein](https://www.virtualapple.org/castlewolfensteindisk.html). Vähitellen kiinnostuin myös ohjelmoinnista.

{{< figure src="/blog/images/digital-preservation/apple-ii.webp" alt="Apple II ja kaksi Disk II -levykeasemaa" caption="Apple II Salon Elektroniikkamuseossa. Valokuvattu vuonna 2023." >}}

Ensimmäinen oma tietokoneeni oli Sinclair ZX Spectrum. Sen peleistä erityisesti Hungry Horace on jäänyt mieleeni. Seuraavaksi tuli Commodore 64 ja kokonainen joukko erilaisia tietokonesukupolvia.

{{< figure src="/blog/images/digital-preservation/zx81.webp" alt="Sinclair ZX81:n alkuperäinen pakkaus" caption="Spectrumin edeltäjän, Sinclair ZX81:n pakkaus Salon Elektroniikkamuseossa vuonna 2023. Oma ensimmäinen koneeni oli ZX Spectrum." >}}

{{< figure src="/blog/images/digital-preservation/ram-fi.svg" alt="Esimerkkitietokoneiden keskusmuistin kapasiteetti logaritmisella asteikolla" caption="Valikoituja esimerkkikokoonpanoja, ei henkilökohtainen laiteinventaario. Kapasiteetin kasvu ei takaa tiedon säilymistä." >}}

Museossa säilytetään fyysisiä esineitä. Mutta kuinka paljon ensimmäisten kotitietokoneiden käyttäjien kirjoittamista ohjelmista ja teksteistä on enää jäljellä? Laitteen säilyttäminen ja sillä tuotetun tiedon säilyttäminen ovat kaksi eri asiaa.

{{< figure src="/blog/images/digital-preservation/radio-1992.webp" alt="Radioamatööriasema, Pakratt-dataliikenneohjain ja tietokone vuonna 1992" caption="Oma radioamatööriasemani vuonna 1992. Analoginen radiotekniikka ja digitaalinen tietoliikenne kohtasivat jo silloin." >}}

## Kun tietokone kaatui

1990-luvun alussa työskentelin poliisin tietotekniikan parissa. Siirryimme VTAM-pääteympäristöstä PC-pohjaisiin järjestelmiin. Rakensin verkkokäynnisteisiä työasemia, joissa ei ollut lainkaan kiintolevyjä. Viranomaistekstit tehtiin TEKO-tekstinkäsittelyllä; tekstin piti kestää tarkka ja tarkoitushakuinenkin tulkinta.

Eräänä aamuna töihin tullessani noin sata poliisia pyöritteli peukaloitaan. Uusi palvelin oli kaatunut. Muistikuvani mukaan ongelma liittyi verkkokortin IRQ15-keskeytyslinjan käyttöön. Tarkkaa mekanismia en enää pysty varmistamaan.

Kun rikospoliisi kirjoitti kuulustelukertomusta ja palvelin kaatui ennen tallentamista, saattoi hän joutua sanomaan kuulusteltavalle: ”Aloitetaanpas alusta.” Menetettyä vuorovaikutustilannetta ei kuitenkaan voi palauttaa samalla tavalla kuin tiedostoa.

Kerran lähdin nimismiespiiriin selvittämään palvelimen kaatumista. Saapuessani paikalle poliisit olivat jo löytäneet mahdollisen syyllisen: siivooja oli kertonut käyneensä palvelinhuoneessa ja epäili vahingossa kaataneensa palvelimen. Teknisen ja arkikielisen käsitteen ero oli melkoinen.

Tuolloin tiedon säilymisen ongelma oli välitön. Nyt tarkastelen sitä vuosikymmenten aikajänteellä.

## Kansainväliset verkot ja organisaation muisti

Vuodesta 1996 lähtien dokumentoin työssäni yhä enemmän. Sähköpostiliikenteen siirtäminen modeemiyhteyksiltä yrityksen WAN-verkkoon pudotti muistikuvani mukaan puhelinlaskuja kymmenistä tuhansista markoista muutamiin satoihin. NetWare-ympäristön asematunnuksia, ohjelmistojakelua ja työasemien asennuksia standardoitiin.

Vuonna 1998 Y2K-varautumisessa inventoitiin laitteita, BIOS-versioita, sovelluksia ja riippuvuuksia. Kävin Yhdysvalloissa koulutuksissa. Y2K-konsultointi oli mieleeni jääneen kokemuksen mukaan kallista, mutta sen erityinen markkina oli lyhytikäinen. Ehdottoman määräajan jälkeen kysyntä muuttui. Onnistuneen ennaltaehkäisyn paradoksi on, että tapahtumatta jäänyt vahinko voi saada varautumisen näyttämään jälkikäteen tarpeettomalta.

{{< figure src="/blog/images/digital-preservation/network-rack.webp" alt="Cisco-verkkolaitteita ja VPN-konsentraattori palvelinräkissä" caption="Yritysverkon laitteita 2000-luvun aikakaudelta. Verkkotunnisteita on peitetty julkaisukopiosta." >}}

Olen kohdannut myös tilanteen, jossa yrityksestä lähteneen työntekijän mukana katosivat verkkolaitteiden ylläpidon salasanat. Jouduin palauttamaan hallintapääsyn. Laitteet olivat edelleen olemassa, mutta organisaation kyky hallita niitä oli heikentynyt. Organisaation muistia ei pitäisi rakentaa yhden ihmisen biologisen muistin varaan.

## Kun hakukin piti suojata

Teollisuusympäristössä tutkimustiedon lisäksi piti suojata myös se, mitä tutkijat etsivät. Muistan, kuinka ulkopuolisia tutkimusaineistoja peilattiin paikallisille palvelimille, jotta tutkijoiden ei tarvinnut tehdä kiinnostuksen kohteitaan paljastavia hakuja ulkopuoliseen palveluun. Hakujen perusteella kilpailija olisi voinut päätellä, mitä yrityksessä kehitettiin ja millaisia patentteja saatettiin valmistella.

Paikallinen peilaus vähensi tätä riskiä, vaikka se ei tietenkään poistanut kaikkia tietovuotojen mahdollisuuksia. Sama periaate on ajankohtainen tekoälyn aikakaudella: kysymys voi olla arkaluonteisempi kuin vastaus. Paikallinen kielimalli ja sisäinen hakujärjestelmä voivat vähentää ulkopuolisia riippuvuuksia, jos myös niiden verkkoliikenne ja lokit on hallittu.

{{< figure src="/blog/images/digital-preservation/snap-server.webp" alt="Quantum Snap Server -verkkotallennuslaite" caption="Quantum Snap Server – aikakauden keskitetty verkkotallennusratkaisu. Tarkka käyttötarkoitus ei ole enää tiedossani." >}}

## Tietoturvallisuuden paradoksi

Vanhoista hakemistoistani löytyi TrueCryptin asennuspaketti, PGP:n avainrenkaita, salattuja virtuaalilevyjä ja Lotus Notes -tietokantoja. Aikoinaan niiden salaaminen oli perusteltua. Halusin suojata tietojani ulkopuolisilta.

Nyt olen itse ulkopuolinen.

Lotus Notesin ID-tiedosto on edelleen olemassa, mutta en enää muista salasanaa. Osa salatuista tietokannoista jää siksi toistaiseksi saavuttamattomiin.

Tietoturvallisuuden kolme perinteistä ulottuvuutta ovat luottamuksellisuus, eheys ja saatavuus. Salaus voi onnistua luottamuksellisuuden näkökulmasta ja samalla tehdä tiedosta saavuttamatonta, jos avaimet tai palautusmenetelmät katoavat. Ongelma ei ole salauksessa itsessään vaan avainten elinkaaren hallinnassa.

## Pelkkä ohjelmisto ei riitä

Muistan tehneeni kannettavien tietokoneideni kiintolevyistä virtuaalilevyjä. Olen todennäköisesti hävittänyt osan niistä. Vanhan tiedoston avaaminen saattaa edellyttää käyttöjärjestelmää, ohjelmistoversiota, kirjastoja, ajureita, konfiguraatioita, lisenssejä, sertifikaatteja, salausavaimia ja tiettyä laitteistoarkkitehtuuria. Jopa ulkopuolinen lisenssipalvelu voi olla kriittinen riippuvuus.

{{< figure src="/blog/images/digital-preservation/alphaserver.webp" alt="Compaq AlphaServer GS80" caption="Compaq AlphaServer GS80. Muistikuvani mukaan laite saattoi liittyä paikallisesti peilattuihin tutkimustietokantoihin, mutta käyttötarkoitus ei ole varmistunut. Alpha-arkkitehtuuri muistuttaa kokonaisen laskentaympäristön säilyttämisen tarpeesta." >}}

Tällaisen Alpha-palvelimen levykuvaa ei voi käynnistää tavallisena x86-virtuaalikoneena. Tarvitaan sopiva emulaattori ja alkuperäisen ympäristön muut riippuvuudet. Myös virtuaalikoneen snapshot voi olla riippuvainen kantalevykuvasta. Itsenäinen, testattu virtuaalikoneen kopio on paljon arvokkaampi kuin yksittäinen irrallinen snapshot.

{{< figure src="/blog/images/digital-preservation/layers-fi.svg" alt="Digitaalisen tiedon tulkinnan riippuvuuskerrokset" caption="Käsitteellinen malli: yhdenkin tarpeellisen kerroksen menetys voi estää tiedon tulkitsemisen." >}}

## Kun edes satunnaisluku ei ole itsestäänselvyys

Vuonna 2026 Cryptoleafin ja siihen liittyneen Cryptomosaic-tutkimuksen yhteydessä törmäsin abstraktimpaan ongelmaan: pseudosatunnaislukugeneraattoriin (PRNG). Cryptoleafin spread-spectrum-steganografiassa determinististä sekvenssiä tarvitaan määrittämään tiedon sijoittumista aaltomuunnoksen kertoimiin. Dekoodauksessa tarvitaan täsmälleen sama sekvenssi.

Sama siemenluku eli *seed* ei yksin takaa samaa tulosta eri algoritmeilla tai rajapinnoilla. NumPyn vanha RandomState käyttää MT19937-generaattoria, kun taas default_rng:n oletus on PCG64. Pythonin random()-sekvenssillä on rajattu yhteensopivuustakuu, joka ei ulotu kaikkiin rajapinnan toimintoihin.

{{< figure src="/blog/images/digital-preservation/prng-fi.svg" alt="Sama siemen eri generaattoreissa voi tuottaa eri sekvenssin" caption="Havainnollistava esimerkki, ei mitattu testivektori. Oikea avain ei yksin takaa oikeaa dekoodausta." >}}

Cryptomosaicin suunnittelussa ehdotin ChaCha20-pohjaista determinististä generaattoria, tarkkaa tiedostospesifikaatiota ja testivektoreita. Myös ChaCha20-variantti, nonce, laskurin alkutila, tavujärjestys ja lukujen muodostussäännöt pitäisi määritellä yksiselitteisesti. Satunnaisesti generoitu salausavain voidaan säilyttää turvallisesti; sen alkuperäistä generaattoria ei tarvitse toistaa. Dekoodaukseen tarvittava deterministinen sekvenssi sen sijaan täytyy pystyä rekonstruoimaan.

Cryptomosaic jäi tutkimusvaiheeseen, koska löysin olemassa olevia avoimia ratkaisuja sen keskeiseen ongelmaan. Suunnitelma ei ole validoitu toteutus. Testivektorit olivat vielä laatimatta, ja esimerkkikoodin 64-bittinen nonce poikkeaa RFC 8439:n 96-bittisestä variantista. Tämä itsessään osoittaa täsmällisen spesifikaation merkityksen.

## Avoin lähdekoodi ei yksin pelasta tietoa

Lähdekoodi voi riippua kääntäjästä, ohjelmointikielen versiosta, kirjastoista, prosessoriarkkitehtuurista, liukulukulaskennan yksityiskohdista ja verkkopalveluista. Tarvitaan lähdekoodin lisäksi kuvaus siitä, mitä ohjelmiston kuuluu tehdä, miten se rakennetaan ja miten oikeellisuus todennetaan.

Testivektorit ovat tunnettuja syötteitä ja odotettuja tuloksia. Tulevaisuuden ohjelmoija voi parhaimmillaan toteuttaa dekooderin uudelleen alkuperäistä ohjelmistoa käynnistämättä. Tämä edellyttää kuitenkin riittävän täydellistä spesifikaatiota eikä pelkkää algoritmin nimeä.

## Mitä kannattaa tehdä, jos haluaa tiedon säilyvän?

### 1. Säilytä alkuperäinen ja avoin tiedostomuoto

| Aineisto | Rinnakkainen säilytysmuoto |
|---|---|
| Tekstit | UTF-8, Markdown, PDF/A |
| Taulukkolaskenta | CSV, ODS |
| Valokuvat | TIFF, PNG, alkuperäinen RAW |
| Ääni | WAV/PCM, FLAC |
| Video | Alkuperäinen sekä dokumentoitu säilytysformaatti, esimerkiksi FFV1/Matroska |
| Tietokannat | SQL-vienti, CSV, skeema ja tietosanasto |
| Ohjelmistot | Lähdekoodi, binäärit, dokumentaatio ja riippuvuudet |
| Verkkosivut | HTML, resurssit, lähdekoodi, WARC |
| 3D-mallit | Alkuperäinen ja STEP |

CSV ei säilytä Excelin kaavoja eikä STEP välttämättä CAD-mallin parametrisia riippuvuuksia. Säilytä siksi alkuperäinen rinnalla ja tarkista muunnoksen sisältö. Avoimuus vähentää riippuvuuksia, muttei takaa ikuista luettavuutta.

### 2. Säilytä kokonaisia toimintaympäristöjä

Tee itsenäisiä levykuvia ja virtuaalikonekopioita. Säilytä laitteistokonfiguraatio, tarvittavat asennuspaketit, lähdekoodit, riippuvuudet ja käynnistysohje. Testaa palautus mieluiten eristetyssä ympäristössä. Vanhaa käyttöjärjestelmää ei pidä kytkeä tarpeettomasti internetiin.

### 3. Älä luota yhteen tallennusmediaan

3–2–1-periaate on hyvä lähtökohta: kolme kopiota, kaksi erilaista tallennusratkaisua ja yksi kopio toisessa sijainnissa. Ainakin yhden kopion olisi hyvä olla offline-tilassa tai muutoksilta suojattu. Siirrä sisältöä uusille medioille ennen kuin vanhojen lukulaitteet katoavat.

### 4. Varmista eheys

Luo esimerkiksi SHA-256-tarkistussummat ja säilytä vertailuarvot luotettavasti. Tarkistussumma havaitsee muutoksen, ei korjaa sitä. Tarvitaan myös ehjiä kopioita tai virheenkorjaustietoa. Tarkista arkiston eheys määräajoin.

### 5. Suunnittele salausavainten elinkaari

Salasanan muistaminen ei ole arkistointistrategia. Säilytä palautusavaimet turvallisesti erillään aineistosta, suunnittele oikeutettujen henkilöiden pääsy ja testaa palautus. Shamir's Secret Sharing voi hajauttaa avainten hallintaa, mutta myös kynnysarvo ja osien säilyminen on huomioitava. Suunnittele tarvittaessa salauksen migraatio ja digitaalinen perintö.

### 6. Dokumentoi myös itsestäänselvyydet

Selväkielinen README kertoo mitä aineisto sisältää, milloin ja miksi se luotiin, miten se avataan, mitkä ovat sen riippuvuudet ja kenellä on oikeus käyttää sitä. Tiedostojen rinnalle kannattaa säilyttää formaattispesifikaatiot ja testivektorit. Dokumentoi myös epävarmuudet.

### 7. Testaa palautettavuus säännöllisesti

Varmuuskopiointiohjelmiston onnistumisilmoitus ei todista palautettavuutta. Palauta otos toisessa ympäristössä ja varmista, että sisältö on todella käyttökelpoista. Tee esimerkiksi vuosittainen tarkistus sekä ylimääräinen tarkistus ennen merkittäviä laite- tai ohjelmistomigraatioita.

{{< figure src="/blog/images/digital-preservation/rosetta-fi.svg" alt="Digitaalisen arkiston Rosettan kiven osat" caption="Oma käsitteellinen mallini pitkäaikaisesti palautettavasta arkistosta: aineisto, tulkintatieto ja turvallisesti erillään säilytettävät avaimet." >}}

## Entä tekoälyn aikakausi?

Jos haluan säilyttää tekoälyn avulla toteuttamani järjestelmän, keskusteluhistoria ei välttämättä riitä. Saatetaan tarvita mallin painot, tokenizer, järjestelmäkehotteet, tietopohja, vektoritietokanta, ohjelmistoympäristö ja työkalut. Kaupallisen mallipalvelun kohdalla kaikkia näitä ei välttämättä saa itselleen. Paikallinen mallikaan ei takaa täsmälleen samaa tulosta eri laitteistolla tai ohjelmistoversiolla.

Voi olla helpompaa lukea vuonna 1992 tekemääni Excel-taulukkoa vuonna 2050 kuin rekonstruoida vuonna 2026 käyttämääni kaupallista tekoälypalvelua. Tämä on mahdollinen tulevaisuusskenaario, ei ennuste.

## Kaikkea ei voi tulostaa paperille

Paperi ei tarvitse käyttöjärjestelmää, sähköä tai verkkoyhteyttä lukemiseen. Mutta tietokantojen toiminnallisuus, ohjelmistot, ääni, videot, simulaatiot ja tekoälymallit eivät säily staattisessa tulosteessa.

Paperille voidaan kuitenkin tallentaa jotakin arvokasta: ohjeet digitaalisen tiedon tulkitsemiseen ja palauttamiseen. Eräänlainen digitaalisen arkiston Rosettan kivi. Arkaluonteiset avaimet on tietenkin suojattava myös paperilla.

{{< figure src="/blog/images/digital-preservation/aku-1992.webp" alt="Aku-kissa kurkottaa kuvaputkinäytölle vuonna 1992" caption="Aku vuonna 1992. Valokuva on edelleen helposti tulkittavissa, vaikka tietokoneen silloinen sisältö ei välttämättä ole palautettavissa." >}}

## Lopuksi – tieto tarvitsee tulevaisuuden lukijan

Olen vuosikymmenten aikana rakentanut järjestelmiä, joiden tarkoituksena oli parantaa tiedon saatavuutta, suojata informaatiota ja vähentää riippuvuuksia. Silti osa omasta digitaalisesta historiastani on nyt saavuttamattomissa.

En olisi aikanaan osannut ajatella, että tulevaisuudessa tekoäly auttaa tulkitsemaan vanhoja dokumenttejani, mutta en välttämättä kykene avaamaan itse salaamiani tiedostoja.

Ehkä pitkäaikaissäilytyksessä pitäisi lähteä siitä, että kaikki nykyiset ohjelmistot, laitteet, yritykset ja palvelut tulevat joskus katoamaan. Mitä meidän jälkeemme jää?

Tieto ei säily vain tallentamalla se. Meidän on säilytettävä myös mahdollisuus ymmärtää sitä.

**Bittien kuolemattomuus ei takaa tiedon kuolemattomuutta.**

## Lähteet ja lisälukeminen

- [Pakettiradiosta generatiiviseen tekoälyyn](https://ollavarma-create.github.io/blog/fi/posts/pakettiradiosta-generatiiviseen-tekoalyyn/), 8.12.2026.
- Omat arkistoasiakirjat 1992–2000 ja omakohtaiset muistikuvat. 
- [Cryptomosaic – Preparatory Research Document, rev. 7, 14.3.2026](https://github.com/ollavarma-create/cryptoleaf/blob/main/Reaearch%20document%20about%20cryptomosaic.md).
- [Cryptoleaf](https://github.com/ollavarma-create/cryptoleaf).
- [Library of Congress: Sustainability of Digital Formats](https://www.loc.gov/preservation/digital/formats/sustain/sustain.shtml) ja [Recommended Formats Statement](https://www.loc.gov/preservation/resources/rfs/).
- [RFC 8439 – ChaCha20 and Poly1305](https://www.rfc-editor.org/rfc/rfc8439.html).
- [NumPy: Random number generation compatibility policy](https://numpy.org/doc/stable/reference/random/compatibility.html) ja [Python: Notes on Reproducibility](https://docs.python.org/3/library/random.html#notes-on-reproducibility).

*Valokuvat: oma arkisto, mukaan lukien Salon Elektroniikkamuseossa vuonna 2023 otetut kuvat. Kaaviot ovat havainnollistavia, eivät mittaustuloksia.*
