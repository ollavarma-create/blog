---
title: Digitaalinen arkeologia – oikeus muistaa 22 vuotta myöhemmin
date: '2026-12-16'
summary: 'Käytännön koe vanhojen sähköpostiarkistojen ja virtuaalilevyjen saavutettavuudesta:
  Pegasus, MBOX, Lotus Notes, Outlook ja digitaalinen itsemääräämisoikeus.'
tags:
- digital-preservation
- digital-sovereignty
- email
- mbox
- virtualization
- open-source
draft: false
categories:
- engineering
contentType: essay
featured: false
status: active
translationKey: digital-archaeology-right-to-remember
---

Tänään, 16. joulukuuta 2026, avasin sähköposteja vuodelta 2004. En kirjautunut vanhaan sähköpostipalveluun, palauttanut verkkotunnusta enkä pyytänyt palveluntarjoajalta lupaa. Purin vanhan Pegasus Mail -arkiston ja käynnistin ohjelman.

Tämä kirjoitus jatkaa artikkeliani [Oikeus muistaa, oikeus unohtaa](https://ollavarma-create.github.io/blog/fi/posts/oikeus-muistaa-oikeus-unohtaa/). Siinä tarkastelin digitaalista itsemääräämisoikeutta. Nyt halusin kokeilla, mitä se tarkoittaa käytännössä: mitä omasta digitaalisesta historiastani voin edelleen lukea, kun alkuperäinen teknologinen ympäristö on muuttunut?

## Pegasus Mail: 22 vuotta sähköpostihistoriaa

Vanha Pegasus Mail 4.4 -ympäristö ei aluksi löytänyt käyttäjää. Ongelma ratkesi lopulta hyvin yksinkertaisesti: nimesin ohjelman hakemistossa olevan `PMAIL.CFG`-tiedoston uudelleen nimelle `old-PMAIL.CFG` ja käynnistin ohjelman. Pegasus loi uuden konfiguraation. Vanha tiedosto oli 1 024 tavua, uusi 512 tavua. Tiedostojen kokoero ei itsessään kerro konfiguraatioiden sisällön erosta.

![Vanha konfiguraatiotiedosto](old-config.webp)

![Ensimmäinen käynnistys](first-start.webp)

![Käyttäjää ei löydy](missing-user.webp)

![Uudet asetukset](new-settings.webp)

![Uusi käynnistys](restart.webp)

Vanhat käyttäjähakemistot ja viestit tulivat jälleen käyttöön. Pystyin lukemaan vuoden 2004 sähköposteja ja avaamaan myös testattuja liitetiedostoja. Alkuperäisestä arkistosta kannattaa tehdä työkopio ennen tällaista koetta.

![Pegasus Mailin käyttäjät](users.png)

![Sähköposteja vuodesta 2004](mail-2004.png)

![Testattu liitetiedosto](attachments.webp)

Vanhoista viesteistä löytyy myös aikakauden teknologiahistoriaa ja mahdollisesti vitsejä, joita ei enää löydy verkosta. Tämä on minusta yksi kokeen hauskimmista puolista. Sähköpostitse kiertänyt huumori oli digitaalista kansanperinnettä: sen levittämiseen ei tarvittu suosittelualgoritmia eikä tykkäyslaskuria.

## MBOX: kun sähköpostiohjelmaakaan ei tarvita

Minulla oli myös Pegasuksesta viety MBOX-arkisto. Se avautui Windowsin Notepadilla. Kuvassa näkyy vuonna 2005 Lotus Notesilla lähetetty viesti, joka on säilynyt toisen sähköpostiohjelman arkistossa. Myös Hordesta viety `Sent.mbox` avautui samalla tavalla; siinä näkyy vuonna 2009 SquirrelMaililla lähetetty viesti.

![Pegasuksen MBOX-vienti tekstieditorissa](pegasus-mbox.png)

![Horden MBOX-vienti tekstieditorissa](horde-mbox.png)

MBOX on tekstipohjainen sähköpostiviestien säiliömuoto, josta on useita variantteja. Viestien otsakkeet ja tekstisisältö voivat olla luettavissa suoraan. Quoted-printable-koodaus, merkistöt ja MIME-liitteet edellyttävät kuitenkin asianmukaista tulkintaa. Notepad ei sellaisenaan palauta liitteitä. MBOX ei myöskään välttämättä säilytä kaikkia alkuperäisen sovelluksen metatietoja.

## Lotus Notes: tiedosto on tallella, mutta avain ei

Lotus Notes 9 avasi vanhoja Lotus Notes 7.0.3:n salaamattomia NSF-tietokantoja, muun muassa kalenteria sisältävän arkiston. Yli gigatavun salattu sähköpostitietokanta ei kuitenkaan avautunut: en muistanut alkuperäisen käyttäjä-ID:n salasanaa.

Lähestyin NSF-muotoa myös takaisinmallinnuksen (*reverse engineering*) kautta. Kokeellisessa OpenNSF-projektissani tutkin fyysisiä tietueita, kenttädeskriptoreita, LMBCS-merkistöä ja aikaleimoja. ODS 43 -aineistossa fyysinen skannaus löysi 280 dokumenttiehdokasta, vaikka normaali luettelointi ei palauttanut käyttäjädokumentteja. Kokeellisella `$SealData`-deskriptoreiden käsittelysäännöllä tunnistettujen lomakkeiden määrä kasvoi A/B-kokeessa 143:sta 203:een. Erillisessä laatutarkastuksessa 199 kalenteriehdokkaasta 192 sai uskottavan alkamisajan (192/199). Havainnot eivät osoita, että kaikki tietueet olisivat yksilöllisiä, aktiivisia tai eheitä; osa voi olla poistettua tai vanhentunutta aineistoa. Kenttien kohdistuksessa ja aikavyöhyketulkinnassa jäi epävarmuutta.

Takaisinmallinnus ehti edetä varsin pitkälle, kunnes huomasin, että pyörä oli jo keksitty: [Sherlock NSF Parser](https://github.com/Sherlock-Forensics/sherlock-nsf-parser) oli Rust-pohjainen ratkaisu samaan ongelma-alueeseen. Hyödynsin sitä tutkimuksessa, enkä jatka oman rinnakkaisen lukijan kehittämistä. Tiedostorakenteen tulkitseminen ei kuitenkaan ole sama asia kuin salauksen purkaminen. Tarvittavia avaimia ei saatu käyttöön.

Tämä ei ole argumentti salausta vastaan. Salaus suojaa myös oikeutta unohtaa ja yksityisyyttä. Pitkäaikainen avainhallinta on kuitenkin osa arkistointia: säilynyt salattu tiedosto ei yksin takaa omistajan pääsyä sisältöön.

## Outlook: kun Windows ehdottaa 3D-tulostinta

Seuraavaksi kokeilin noin 166 megatavun Outlookin PST-arkistoa. Windows 11 ei osannut ehdottaa mitään sovellusta, jolla olisin saanut arkiston auki. Tarjolla oli Firefox, Notepad ja jopa Ultimaker Cura. Sähköpostien 3D-tulostaminen olisi epäilemättä uudenlainen arkistointimenetelmä, mutta tällä kertaa halusin vain lukea viestejä.

![Windowsin sovellusehdotukset PST-tiedostolle](pst-open.webp)

![Notepadin epäonnistunut PST-koe](pst-notepad.webp)

Tämä ei osoita, ettei Windowsille olisi olemassa PST-lukijoita. Kyse oli testatun Windows-ympäristön tarjoamista vaihtoehdoista. Siirryin Fedoraan, jossa käytin libpst:n `readpst`-työkalua:

```bash
sudo dnf install libpst
mkdir -p outlook-export
readpst -r -o outlook-export archive.pst
find outlook-export -type f -name mbox -exec grep -aHc '^From ' {} \;
```

Työkalu avasi tiedoston indeksit ja tunnisti suomenkielisen kansiohierarkian. Syntyi kaksi MBOX-tiedostoa, joiden teksti oli luettavissa tavallisilla työkaluilla.

| Kansio | Koko (`du -h`) | MBOX-erotinrivejä |
|---|---:|---:|
| Lähetetyt | 142 MiB | 54 |
| Poistetut | 4,4 MiB | 99 |
| Yhteensä | noin 147 MiB (koko vientihakemisto) | 153 |

`readpst` raportoi Lähetetyt-kansiosta 55 käsiteltyä kohdetta, mutta erotinrivejä löytyi 54. Eron syytä ei selvitetty. Muita kohteita ohitettiin, eikä tiedostokokojen suhde ole palautusprosentti. Viestien ja liitteiden täydellistä eheyttä ei varmennettu.

Erityisen ironista on, että Poistetut-kansion ensimmäisen viestin lähettäjä oli Microsoftin Outlook-tiimi elokuussa 2008. Microsoftin omassa formaatissa säilytetty viesti saatiin jälleen luettavaksi Linuxissa avoimen lähdekoodin työkalulla. Microsoft on julkaissut [PST-formaatin teknisen määrittelyn](https://learn.microsoft.com/en-us/openspecs/office_file_formats/ms-pst/), mikä on pitkäaikaissäilytyksen kannalta arvokasta.

![Kolme reittiä MBOX-muotoon](mbox-paths.png)

## Virtuaalilevyt: kokonainen tietokone aikakapselina

Arkistossani oli myös vanhojen PC-koneiden virtuaalilevyjä. Windows 11 pystyi lukemaan Windows 98:n pelilevyn ja Windows Vistan levykuvan sisällön. Peliaineiston päiväys oli 1.8.2009 ja Vista-aineisto sisälsi vuosien 2006–2007 aikaleimoja. Monien ulompien arkistotiedostojen aikaleimat olivat vuodelta 2014; syytä tähän ei ole varmennettu.

![Windows 98:n peliaineisto](win98.webp)

![Vista-virtuaalilevyn sisältö](vista.webp)

![Virtuaalilevy Windowsin levynhallinnassa](disk.webp)

Olin jo vuonna 2024 dokumentoinut vanhojen Windows 98- ja XP-ympäristöjen käynnistämisen VirtualBoxissa sekä Windows 10:n UEFI/GRUB-asennuksen siirtämisen virtuaalikoneeseen: [Moving a Windows 10 UEFI/GRUB Installation to VirtualBox](https://ollavarma-create.github.io/blog/en/posts/moving-a-windows-10-uefi-grub-installation-to-virtualbox-on-linux-mint-wilma/). Nyt vuonna 2026 testasin virtuaalilevyjen tiedostojen lukemista, en uudelleen käyttöjärjestelmien käynnistymistä. Vanha järjestelmä kannattaa käynnistää vain työkopiosta ja verkosta eristettynä.

![Kokeiden aikajana](timeline.png)

## Mitä kokeet osoittavat?

| Aineisto | Menetelmä | Havainto |
|---|---|---|
| Pegasus | Uusi PMAIL.CFG | Viestejä ja testattuja liitteitä luettavissa |
| Pegasus ja Horde MBOX | Notepad | Tekstisisältö luettavissa |
| Salaamattomat NSF | Notes 9 | Tietokantoja avautui |
| Salattu NSF | Notes 9 ja rakennetutkimus | Sisältö ei avautunut |
| Outlook PST | Windowsin sovellusehdotukset | Sopivaa lukijaa ei ehdotettu |
| Outlook PST | Fedora / readpst | MBOX-vienti ja tekstin lukeminen onnistui |
| Vanhat virtuaalilevyt | Windows 11 | Testatut tiedostojärjestelmät luettavissa |

![Arkiston saavutettavuuden riippuvuudet](dependencies.png)

Kyseessä on omalla aineistollani tehty tapaustutkimus, ei edustava ohjelmistojen vertailutesti. Fyysinen säilyminen, rakenteen tulkinta, sisällön lukeminen ja alkuperäisen toiminnallisuuden palautuminen ovat eri asioita. Virtuaalilevy säilyttää enemmän kontekstia kuin pelkkä tekstivienti, mutta vaatii myös enemmän teknologiaa. Yksinkertainen formaatti vähentää riippuvuuksia, mutta ei korvaa salausta, eheystarkistuksia tai varmuuskopioita.

## Tiedon latentti arvo

Vuonna 2004 en voinut tietää, mikä sähköposti olisi kiinnostava vuonna 2026. Arkistoinnin arvo ei aina synny säilytyshetkellä. Aika voi muuttaa tavallisen asiakastiedotteen teknologiahistorian dokumentiksi tai vitsin kadonneen verkkokulttuurin jäljeksi. Kutsun tätä tiedon latentiksi arvoksi: mahdollisuudeksi, että aineisto saa myöhemmin merkityksen, jota emme vielä osaa ennakoida.

Internet ei ole täydellinen kollektiivinen muisti. Se, minkä verkko on unohtanut, saattaa yhä elää jonkun paikallisessa arkistossa. Toisaalta oikeus muistaa ei tarkoita oikeutta julkaista muiden yksityisiä viestejä. Kuvakaappaukset on anonymisoitu; itse arkistot eivät kuulu julkisuuteen.

## Käytännön arkistointiperiaatteet

- Säilytä alkuperäinen arkisto muuttamattomana ja tee kokeet kopioilla.
- Vie tärkeä aineisto myös dokumentoituun, riippumattomilla työkaluilla luettavaan muotoon, esimerkiksi MBOXiin tai EML:ään.
- Säilytä tarvittavat salausavaimet ja palautusmenetelmät turvallisesti erillään aineistosta.
- Tee useita varmuuskopioita eri tallennusmedioille ja tarkista niiden eheys esimerkiksi SHA-256-tarkistussummilla.
- Testaa palauttamista säännöllisesti, myös liitteiden, merkistöjen ja metatietojen osalta.
- Säilytä tarvittaessa koko käyttöympäristö, mutta älä kytke vanhentunutta järjestelmää tarpeettomasti verkkoon.

Vuonna 2048 saatamme yrittää avata tämän päivän tekoälykeskusteluja samalla tavalla kuin nyt vanhoja sähköposteja. Silloin ratkaisevaa ei ole se, kuinka hieno käyttöliittymä vuonna 2026 oli, vaan se, mitä tietoa saimme talteen ja pystymmekö vielä tulkitsemaan sitä.

**Ohjelmistotuotteen kaupallisen elinkaaren ei pitäisi määritellä ihmisen henkilökohtaisen muistin elinkaarta.** Oikeus muistaa on myös oikeutta päättää vasta tulevaisuudessa, mikä menneisyydessä oli merkityksellistä.

## Teknisiä lähteitä

- [RFC 4155: The application/mbox Media Type](https://www.rfc-editor.org/rfc/rfc4155)
- [Microsoft MS-PST specification](https://learn.microsoft.com/en-us/openspecs/office_file_formats/ms-pst/)
- [Fedora libpst](https://packages.fedoraproject.org/pkgs/libpst/libpst/)
- [Sherlock NSF Parser](https://github.com/Sherlock-Forensics/sherlock-nsf-parser)
- [Pegasus Mail](https://www.pmail.com/)
