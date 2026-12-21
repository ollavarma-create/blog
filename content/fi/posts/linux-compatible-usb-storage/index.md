---
title: "Linux-yhteensopiva – ainakin tuoteselosteen mukaan"
date: 2026-12-21
draft: false
description: "Raspberry Pi:n jumittuminen johti kolmen eri USB–SSD-siltaratkaisun käytännön testeihin. Mitä UAS, firmware, tekoälyn tuotesuositukset ja myyntilupaukset kertovat järjestelmälevyn luotettavuudesta?"
tags:
- linux
- raspberry-pi
- fedora
- usb
- ssd
- uas
- tekoaly
categories:
- engineering
contentType: technical-documentation
featured: false
status: active
translationKey: linux-compatible-usb-storage
---

## Kun tekoälyn suosittelema USB-levykotelo osoittautui ongelmalliseksi

Olisi mukavaa, jos tietotekniikan yhteensopivuutta voisi arvioida lukemalla tuoteselosteen. Vielä mukavampaa olisi, jos tekoäly selvittäisi asian puolestani.

Ostin AliExpressistä ORICO- ja Lexar-merkkisiä USB-levykoteloita. DeepSeek oli suositellut juuri niitä Linux-käyttöön. Joulukuussa 2026 yhden Raspberry Pi -palvelimeni jumittuminen johti tutkimukseen, jossa nämä suositukset joutuivat käytännön testiin.

Ironiaa tilanteessa on se, että tutkimuksessa auttoi toinen tekoäly, ChatGPT. En kuitenkaan arvioinut laitteiden toimivuutta kummankaan tekoälyn mielipiteiden perusteella, vaan mittaamalla ja lukemalla järjestelmälokeja.

## Puoli vuotta aikaisemmin

Toukokuussa 2026 kirjoitin kaksi asiaan liittyvää opasta: [Vanhojen SSD- ja NVMe-levyjen käyttö Raspberry Pi:ssä](https://ollavarma-create.github.io/blog/fi/posts/raspberry-ssd-boot/) (22.5.) ja [Raspberry Pi 4 SD-kortilta SSD:lle – Täydellinen opas ja vianmääritys](https://ollavarma-create.github.io/blog/fi/posts/raspberry-pi-sd-kortilta-ssd-oppas/) (26.5.). Tavoitteena oli hyödyntää olemassa olevia levyjä ja parantaa palvelimien luotettavuutta.

Jälkimmäisessä kirjoituksessa nostin jo esiin JMicronin ja UAS-ajurin mahdolliset yhteensopivuusongelmat ja suosittelin ASMedia-pohjaista koteloa. Mainitsin ORICOn esimerkkinä. Nyt testattu ORICO tunnistautui sen sijaan JMicron-laitteeksi. Tuotemerkistä ei siis voi päätellä, mikä siltapiiri tietyn tuotteen sisällä on. SSD:kään ei itsessään takaa tietojen säilymistä sähkö- tai yhteyskatkossa.

## Mitä tuoteseloste luvasi?

ORICO-kotelon AliExpress-myyntiteksti kertoi 2,5 tuuman SATA-levyjen tuesta, USB 3.0 -liitännästä, UASP-protokollasta ja enintään 5 Gbit/s:n yhteysnopeudesta. Siinä luvattiin nimenomaisesti toimivuus Linuxissa ilman erillisen ajurin asentamista. Lisäksi ilmoitettiin automaattinen lepotila kymmenen minuutin käyttämättömyyden jälkeen.

Lexar E300:n myyntiteksti puolestaan kuvasi tuotetta alkuperäiseksi Lexar-koteloksi, lupasi NVMe-levyjen tuen ja enintään 10 Gbit/s:n USB 3.2 Gen 2 -yhteyden. Mukana toimitettavan USB-C-kaapelin kerrottiin tarjoavan vakaan, nopean yhteyden.

Tämä ei ole itsessään todiste virheellisestä markkinoinnista. *Enintään* on eri asia kuin takuu jatkuvasta nopeudesta, ja USB 3.2 -tuote voi yhteensopivuussyistä toimia hitaammallakin nopeudella. Toistuvat tahattomat yhteyskatkot ja niiden seurauksena syntyvät I/O-virheet ovat kuitenkin aivan toinen kysymys.

## Hankintahinnat ja myyjät

Tilaustietojen perusteella Lexarit ostettiin AliExpressin Storage Global Storesta (Choice) ja ORICOt Orico Official Storesta (Plus). Alla olevat hinnat sisältävät arvonlisäveron.

| Tuote | Määrä | Tuotteiden hinta |
|---|---:|---:|
| Lexar E300 | 2 | 23,46 € (11,73 €/kpl) |
| ORICO 2,5" SATA, USB-C -versio | 1 | 6,78 € |
| ORICO 2,5" SATA, Micro-B -versio | 2 | 9,05 € (noin 4,53 €/kpl) |
| Tuotteiden summa | 5 | 39,29 € |
| Tilausten ilmoitetut loppusummat yhteensä | | 41,29 € |

ORICO-tilauksen välisumma oli 15,83 € ja loppusumma 17,83 €. Mahdollisia muita postimaksuja en pysty varmistamaan. Tilaustiedoissa näkyvät arvioidut toimituspäivät olivat Lexarille 2.6.2026 ja ORICOlle 17.6.2026; ne eivät ole varmistettuja tilaus- tai toimituspäiviä.

Hankin siis viisi koteloa, mutta tässä vertailussa testasin kahta Lexar-yksilöä ja yhtä raidallista ORICO Micro-B -koteloa. Muita ORICO-yksilöitä tai USB-C-versiota ei tässä tutkimuksessa testattu. AXAGON oli erillinen vertailulaite.

## Tutkimus alkoi jumittuneesta Raspberry Pi:stä

Pi-lazydog on Raspberry Pi 4 Model B Rev 1.2, jossa on 2 GB RAM-muistia. Käyttöjärjestelmä sijaitsee Lexar E300 -kotelossa olevalla 256 GB:n NVMe-levyllä. Ulkoinen Seagate-levy toimii tiedostojen säilytyksessä.

Joulukuun 20. päivänä jouduin katkaisemaan Raspberryn virran, koska se oli lakannut vastaamasta. Järjestelmän oma loki ei tallentanut selvää kaatumissyytä. Toisen koneen keräämän SNMP-datan avulla toimintakatkon alku saatiin kuitenkin rajattua edellisen päivän kello 12.37.30:n ja 12.38.00:n välille.

Viimeinen edellisen käynnistysjakson journal-lokimerkintä liittyi zram-writeback-palveluun kello 12.35.13. Palvelu ilmoitti päättyneensä onnistuneesti, ja SNMP-dataa saatiin vielä runsaat kaksi minuuttia. Zram jäi mahdolliseksi osatekijäksi, mutta syy-yhteyttä ei voitu osoittaa.

Sen sijaan järjestelmälevyn USB-yhteydessä löytyi toistettava ongelma. Se näkyi USB-väylän puussa näin:

```text
Class=Mass Storage, Driver=uas, 480M
```

Lexar oli kytketty siniseen USB 3 -porttiin. Samassa Raspberryssä Seagaten levy neuvotteli 5 Gbit/s:n yhteyden. Kyse ei siis ollut siitä, ettei Raspberryssä olisi toimivaa USB 3 -väylää.

## Kolme siltaratkaisua ja neljä laiteyksilöä

Testasin erilaisia kaapeleita, molempia Raspberryn USB 3 -portteja sekä Lenovo-kannettavalla Fedora Linuxia. Raspberryn ydinversio oli 6.18.65+rpt-rpi-v8 ja Fedoran testissä 7.3.9-300.fc45.x86_64.

| Laite | USB VID:PID | USB-laiteversio | Sisäinen levy |
|---|---|---|---|
| Lexar E300, yksilö 1 | 21c4:b083 | 31.02 | 256 GB NVMe |
| Lexar E300, yksilö 2 | 21c4:b083 | 31.02 | 1 TB NVMe |
| ORICO 2,5" SATA-kotelo | 152d:0578 | 25.01 | Samsung 870 EVO 250 GB |
| AXAGON ADSA-D25 SATA-telakka | 174c:55aa | 1.00 | Sama Samsung 870 EVO |

USB-tunnisteet yhdistävät testatut Lexarit Realtekin, ORICO-kotelon JMicronin ja AXAGON-telakan ASMedian siltapiiriperheisiin. Tunniste ei kuitenkaan yksin takaa tarkkaa piiriversiota eikä samaa firmwarea. Testatun ORICO-kotelon tarkka kaupallinen mallinumero ei ole tiedossa; kyse oli raidallisesta Micro-B-versiosta.

### Lexar: 10 Gbit/s muuttui 5 Gbit/s:ksi tai 480 Mbit/s:ksi

![Lexar E300 -kotelo suojuksessaan](lexar-e300.webp)

*Lexar E300, ulkokuori ja suojus.*

![Avattu Lexar E300 ja M.2-levyn päällä oleva lämpötyyny](lexar-e300-open.webp)

*Avattu Lexar E300. Kuvassa näkyy M.2-levyn lämpötyyny, mutta siltapiirin tarkkaa mallia ei kuvasta voi varmistaa.*

Ensimmäinen Lexar neuvotteli Raspberryssä ja Fedoran USB-A-yhteydellä vain 480 Mbit/s. Heti laitteen tunnistamisen jälkeen yhteys katkesi ja laite tunnistettiin uudestaan. Lokissa näkyi esimerkiksi:

```text
USB disconnect
Synchronize Cache(10) failed: Result: hostbyte=DID_ERROR driverbyte=DRIVER_OK
```

Fedoran USB-C-portissa ensimmäinen kotelo neuvotteli aluksi 10 Gbit/s:n yhteyden, mutta yhteys katkesi ja nopeudeksi jäi 5 Gbit/s. Toinen Lexar yhdistyi USB-C:llä suoraan 5 Gbit/s:n nopeudella. USB-A-testissä myös toinen yksilö toisti ensimmäisen yhteyskatkoksen.

Linuxin USB-kehittäjille on raportoitu toukokuussa 2026 saman USB-tunnisteen ja laiteversion Lexar E300:n ongelmasta, jossa 10 Gbit/s putosi 5 Gbit/s:iin. Keskustelussa esitettyä tarkkaa syytä ei ole tässä tutkimuksessa vahvistettu.

Fedoran fwupd tunnisti molemmat Lexarit SCSI-laitteina, mutta ei tarjonnut niille firmwarepäivitystä. Valmistajalta on aihetta kysyä nimenomaan USB–NVMe-siltapiirin päivitystä, ei SSD:n omaa firmwarea.

### ORICO: USB 3 -nopeus toteutui, mutta yhteys ei pysynyt yllä

![Avattu ORICO SATA-kotelo](orico-enclosure.JPG)

*ORICO-kotelon liukukansi ja 2,5 tuuman SATA-liitäntä.*

![ORICO-kotelo ja PNY SSD](orico-with-pny.webp)

*Kotelon rakenne esitettynä PNY-levyn kanssa. Varsinaisen vertailutestin SSD oli Samsung 870 EVO.*

Seuraavaksi kokeilin ORICO-koteloa ja Samsung 870 EVO 250 GB -SSD:tä. Fedora tunnisti JMicron-siltapiirin ja neuvotteli 5 Gbit/s:n yhteyden. Silti levy irtosi ja palasi lähes välittömästi useita kertoja.

Otteessa lokista USB-yhteys katkesi kuusi kertaa noin kahdeksassa sekunnissa. Lisäksi näkyi lukemisen ja kirjoittamisen I/O-virheitä, ext4:n journaloinnin keskeytyminen ja epäonnistunut superblockin kirjoitus.

Nämä ovat palvelinkäytössä vakavampia havaintoja kuin puuttuva huippunopeus. Jos järjestelmälevy katoaa väylästä kesken kirjoituksen, käyttöjärjestelmä ei voi korjata tilannetta pelkällä uudelleenyrityksellä kaikissa tapauksissa.

ORICO-koteloa testattiin tässä tutkimuksessa Fedorassa, ei Raspberryssä.

## UAS:n poistaminen erotti nopeusongelman yhteyskatkoksista

UAS (USB Attached SCSI) ja perinteinen USB Mass Storage -protokolla ovat erilaisia tapoja siirtää tallennuslaitteen komentoja USB-yhteyden yli. UAS voi hyödyntää rinnakkaisia komentoja, mutta se edellyttää, että laite, siltapiirin firmware ja isäntä toimivat yhdessä oikein.

Linuxin `usb-storage.quirks`-parametrin `u`-lippu estää valittua laitetta käyttämästä UAS-ajuria. Tämä ei itsessään pakota USB-yhteyttä USB 2.0 -nopeudelle.

| Kokoonpano Fedorassa | UAS käytössä | UAS pois käytöstä |
|---|---|---|
| Lexar 1, USB-A | 480 Mbit/s, tahaton katkos | 480 Mbit/s, ei havaittua uutta katkoa lyhyessä testissä |
| Lexar 2, USB-A | 480 Mbit/s, tahaton katkos | 480 Mbit/s, ei havaittua uutta katkoa lyhyessä testissä |
| Lexar 1, USB-C | 10 → 5 Gbit/s | 10 → 5 Gbit/s |
| Lexar 2, USB-C | 5 Gbit/s, vakaa kytkentä | 5 Gbit/s, vakaa kytkentä |
| ORICO, USB-A | 5 Gbit/s, toistuvia katkoksia | 5 Gbit/s, ei havaittua tahatonta katkoa noin 30 min seurannassa |
| AXAGON, USB-A | 5 Gbit/s, puhdas kytkentäloki | Ei testattu, ei tarvetta vielä |

Nopeudet ovat neuvoteltuja USB-linkkinopeuksia, eivät mitattuja tiedonsiirtonopeuksia. Myös käytetyt kaapelit, virtalähteet ja USB-portit eroavat joissakin testeissä.

Raspberryyn jäi kokeiden jälkeen yksi pysyvä asetusmuutos: lisäsin tiedoston `/boot/firmware/cmdline.txt` olemassa olevan rivin loppuun parametrin:

```text
usb-storage.quirks=21c4:b083:u
```

Käynnistyksen jälkeen Lexar käytti `usb-storage`-ajuria ja Seagate edelleen UAS-ajuria. Tahaton Lexarin yhteyskatkos jäi pois käynnistyslokista. Zram-writeback jätettiin ennalleen, jotta yhden muutoksen vaikutusta voidaan seurata.

Tämä on kiertoratkaisu, ei todistus Raspberryn alkuperäisen jumittumisen syystä eikä ratkaisu Lexarin nopeusongelmaan.

## Onko Samsungin SSD viallinen?

ORICO-kotelon virheet näyttivät pahimmillaan siltä, että SSD olisi käyttökelvoton. SMART-tietojen lukeminen onnistui kuitenkin UAS:n poistamisen jälkeen.

| SMART-tieto | Tulos |
|---|---:|
| Käyttötunnit | 9 771 h |
| Kirjoitettu data | noin 8,66 TB |
| Käytetty kirjoituskestävyyden indikaattori | 1 % |
| Uudelleensijoitetut sektorit | 0 |
| Korjaamattomat virheet | 0 |
| SATA CRC -virheet | 0 |
| Resets Between Cmd Acceptance and Completion | 1 001 |

Lyhyt SMART-itsetesti onnistui. Pitkä testi keskeytyi, kun jäljellä oli 80 %, tilalla `Aborted by host`. Tämä ei ole sama asia kuin SSD:n lukutestissä havaittu mediavirhe. Keskeytyksen todellista aiheuttajaa ei vielä tiedetä; myös SMART-taustapalvelu oli käytössä.

Siirsin saman Samsungin AXAGON ADSA-D25 -telakkaan.

![Samsung SSD AXAGON ADSA-D25 -telakassa](axagon-samsung.JPG)

*Samsungin SSD ASMedia-pohjaisessa AXAGON-telakassa.*

SSD:n SMART-arvot olivat edelleen hyvät, mutta USB-yhteyden toiminnassa näkyi selvä ero:

```text
ID 174c:55aa ASMedia Technology Inc.
Class=Mass Storage, Driver=uas, 5000M
```

Kytkentälokissa ei näkynyt AXAGONin USB-virheitä. Myös AXAGONissa ensimmäinen pitkä SMART-testi keskeytyi samaan tilaan ja samaan edistymisvaiheeseen: 80 % jäljellä. Näin ollen keskeytymistä ei voinut enää selittää yksinomaan JMicron-siltapiirillä.

Sekä ORICOn myyntikuvauksessa että AXAGONin valmistajan dokumentaatiossa mainitaan automaattinen lepotilatoiminto. Smartmontoolsin postituslistalla on kuvattu tapauksia, joissa USB-sillan lepotilakomento keskeyttää levyn itsetestin. Se oli testattava hypoteesi, ei vielä johtopäätös.

AXAGONissa on erillisen 5 V:n virransyötön mahdollisuus. Myös USB-portti vaihtui tässä kokeessa. Siksi eroa ei voi osoittaa yksin siltapiirin valmistajan ansioksi.

### Koko levyn lukutesti

Ajoin seuraavaksi AXAGONissa olevan Samsungin koko loogisen levyalueen kattavan lukutestin UAS-ajurilla. Varmistin ensin, että /dev/sda oli oikea levy ja että sen osiota ei ollut liitetty. Testi ei kirjoita kohdelevylle:

```bash
lsblk -o NAME,MODEL,SIZE,MOUNTPOINTS
sudo dd if=/dev/sda of=/dev/null bs=4M iflag=direct status=progress
```

Lopputulos:

```text
59618+1 records in
59618+1 records out
250059350016 bytes (250 GB, 233 GiB) copied, 628,808 s, 398 MB/s
```

Koko 250 GB:n looginen levyalue luettiin ilman raportoituja lukuvirheitä. Testi kesti 10 minuuttia 29 sekuntia, ja keskimääräinen lukunopeus oli 398 MB/s. Kernelin seurannassa ei näkynyt uusia AXAGONin USB-katkoja tai levyvirheitä. Muuhun USB-laitteeseen ja näytönohjaimeen liittyvät lokimerkinnät eivät olleet AXAGONin virheitä.

Tulos osoittaa, että testattu SSD:n ja AXAGONin yhdistelmä pystyi ylläpitämään nopean lukusiirron koko levyn yli. Se ei ole kirjoituskestävyyden, kaikkien NAND-solujen terveydentilan tai ympärivuorokautisen vakauden takuu.

### Pitkä SMART-testi levyn pysyessä aktiivisena

Käynnistin uuden pitkän SMART-itsetestin AXAGONilla. Edellisistä kokeista poiketen pidin levyn aktiivisena lukemalla siitä 4 KiB:n lohkon minuutin välein. Kannettavan tuli myös pysyä hereillä testin ajan. Ensin tarkistin levyn laitenimen ja sen, ettei osiota ollut liitetty.

```bash
sudo smartctl -d sat -t long /dev/sda
```

Toisessa terminaalissa:

```bash
sudo bash -c 'while dd if=/dev/sda of=/dev/null bs=4096 count=1 iflag=direct status=none; do sleep 60; done'
```

Testin valmistuttua lukusilmukan voi pysäyttää Ctrl+C:llä. Valmistajan ilmoittama pitkän testin suositeltu odotusaika oli 85 minuuttia. Lopullisen tilan tarkistin levyn itsetestilokista:

```bash
sudo smartctl -d sat -l selftest /dev/sda
```

```text
Num  Test_Description    Status                  Remaining  LifeTime(hours)  LBA_of_first_error
# 1  Extended offline    Completed without error       00%      9774         -
# 2  Extended offline    Aborted by host               80%      9772         -
# 3  Extended offline    Aborted by host               80%      9771         -
# 4  Short offline       Completed without error       00%      9771         -
```

| Koe | Lopputulos |
|---|---|
| ORICO, lyhyt SMART-itsetesti | Valmistui ilman virheitä |
| ORICO, pitkä SMART-itsetesti | Keskeytyi, 80 % jäljellä |
| AXAGON, pitkä SMART-itsetesti | Keskeytyi, 80 % jäljellä |
| AXAGON, koko levyn lukutesti | 250 059 350 016 tavua, 398 MB/s, ei virheitä |
| AXAGON, pitkä SMART-itsetesti levyn pysyessä aktiivisena | Valmistui ilman virheitä |

Tämä on vahva tuki virransäästöön tai lepotilaan liittyvälle selitykselle. Tarkkaa keskeytyskomennon lähdettä ei ole osoitettu: USB-sillan, käyttöjärjestelmän virranhallinnan ja SSD:n firmwarekäyttäytymisen vaikutuksia ei erotettu toisistaan. ORICOssa ei toistettu pitkää testiä samalla aktiivisena pitämisen menetelmällä.

Samalla kokeilu osoitti, että pitkä SMART-testi onnistuu Fedorassa juuri tällä SSD:llä ja AXAGON-sovittimella. Samsungin levyn hylkäämiselle ei näiden testien perusteella ollut aihetta. Alkuperäiset ORICOn yhteyskatkot olivat kuitenkin erillinen ongelma.

### Mitä tapahtuu, kun tallennusmedia todella katoaa?

Tutkimuksen aikana irrotin myös liitetyn SD-kortin irrottamatta ensin tiedostojärjestelmää. Kernel ilmoitti FAT-hakemistolohkojen lukuvirheistä, esimerkiksi:

```text
FAT-fs (mmcblk0p1): Directory bread(block 16384) failed
```

Tämä havainto havainnollistaa, mitä tapahtuu, kun käyttöjärjestelmän käytössä oleva tallennusmedia katoaa. ORICOn tahattomat yhteyskatkot johtivat vastaavasti ext4:n I/O- ja journalointivirheisiin. Kyseessä ei ollut hallittu vertailutesti samalla tiedostojärjestelmällä, mutta mekanismi on ymmärrettävä: aktiivinen tallennuslaite ei enää vastaa. USB-järjestelmälevyllä tällainen vika voi pysäyttää koko palvelimen. SD-korttia tai muuta levyä ei pidä tarkoituksellisesti irrottaa liitettynä.

## Kellokin saattaa johtaa harhaan

Fedoran käynnistyslokissa näkyi myös kahden tunnin hyppy taaksepäin. Kannettavan RTC oli paikallisessa ajassa Windows-kaksoiskäynnistyksen vuoksi. Linux-ydin tulkitsi lukeman ensin UTC-ajaksi ja systemd korjasi sen myöhemmin 120 minuutin erotuksella – ennen chronyd-palvelun käynnistymistä.

Teknisessä vianrajauksessa käytin tämän vuoksi monotonista aikaa:

```bash
sudo journalctl -k -b -o short-monotonic --no-pager
```

Näin tapahtumajärjestys voidaan tulkita ilman seinäkellon aiheuttamaa epävarmuutta.

## Halvan laitteen todellinen hinta

Noin 40 euron hankinta kuulosti edulliselta. Kun käyttökatkokset, testit, kaapeleiden vaihto, lokien tutkiminen sekä mahdollinen uudelleenrakennus huomioidaan, ostohinta on vain pieni osa kokonaiskustannusta.

Havainnollistetaan laskennallisella esimerkillä: jos säästän ostohinnassa 20 euroa ja arvotan oman työaikani 30 euroon tunnilta, 40 minuuttia vianmääritystä syö koko hintaedun. Kahdeksan tuntia työtä maksaisi tällä laskutavalla jo 220 euroa enemmän kuin vaihtoehto, jolla vianmääritystyö vältettäisiin. Luku ei ole tämän tutkimuksen mitattu kustannus; se on esimerkki siitä, miten pieni säästö voi muuttua suureksi lisäkustannukseksi. Palvelukatkoksia ja mahdollista tietojen menetystä ei ole laskettu mukaan.

Siksi ennen tilausta kannattaa tutkia laitteen soveltuvuutta aiempaa syvällisemmin. Harrastuksessa selvittämisestä voi toki olla myös oppimishyötyä, mutta tarkoituksellisesti valittu tutkimusprojekti on eri asia kuin yllättäen syntynyt tuotantopalvelimen vianmääritys.

## Oppi tekoälystä, markkinoinnista ja luotettavuudesta

DeepSeekin suositus oli tässä tapauksessa liian optimistinen. Se ei ole yksin DeepSeekin ongelma: mikä tahansa suuri kielimalli voi nojata myyntiteksteihin, yleisiin kokemuksiin tai vanhentuneisiin tuotetietoihin. Lähtötiedot eivät yleensä yksilöi yhden tuotteen kaikkia siltapiiri- ja firmwareversioita.

Pelkkä valmistajan tuotekuvauksen toistaminen ei ole riittävä peruste suositukselle. Eikä yhden LLM:n suositus ole ainoa totuus. Olisi ollut hyödyllistä pyytää useampaa kielimallia vertailemaan tuotteita ja erityisesti etsimään vasta-argumentteja omille suosituksilleen. DeepSeek saattaa tuntea kiinalaisten verkkokauppojen valikoimaa tai painottaa niitä eri tavoin kuin muut mallit, mutta tästä yksittäisestä tapauksesta ei voi päätellä sen suosivan tarkoituksellisesti AliExpressiä. Sama lähdekriittisyys koskee ChatGPT:tä.

Jos kolme kielimallia perustaa suosituksensa samaan tuoteselosteeseen, se ei ole kolme riippumatonta vahvistusta. On etsittävä todellisia käyttäjähavaintoja samoista USB-tunnisteista, firmwareversioista ja käyttöjärjestelmistä sekä tarkistettava lähteet itse. Kielimallia ei kannata pyytää vain perustelemaan, miksi tuote kannattaa ostaa, vaan myös selvittämään, miksi sitä ei kannattaisi ostaa. Tämä on käytännön sovellus aiemmin käsittelemääni [toistettavuuden ja konfabulaation ongelmaan](https://ollavarma-create.github.io/blog/en/posts/tieteen-eroosio/).

Kun kysymys on palvelimen järjestelmälevystä, seuraavat ovat mielestäni parempia valintaperusteita kuin pakkauksen näyttävä nopeusluku:

- Valmistajan ilmoittama siltapiiri ja tarkka laiteversio.
- Dokumentoitu yhteensopivuus käytettävän Linux-ytimen kanssa.
- Toimiva UAS, SMART-läpivienti ja tarvittaessa TRIM sekä mieluiten firmwarepäivitysten saatavuus.
- Riippumattomat, laiteversion yksilöivät käyttökokemukset ja virransäästön toimivuus.
- Virheetön käynnistyminen, lukeminen ja kirjoittaminen sekä riittävä virransyöttö.
- Varmuuskopio ja toimivaksi testattu palautusmenetelmä.

Näiden kokeiden jälkeen saatan siirtyä käyttämään Samsungin SSD:tä ja ASMedia-pohjaista sovitinta pi-lazydogissa. Tällöin alkuperäinen Lexar jää mahdolliseksi palautuslevyksi. Koska kohdelevy on noin 6 GB pienempi, sektoritason levykuva pitää ensin pienentää turvallisesti erillisessä kopiossa.

Voi myös olla, että vanha yrityskannettava sisäisellä SSD:llä on tiettyihin palvelintehtäviin parempi valinta kuin ulkoisesta USB-järjestelmälevystä riippuva Raspberry Pi. Tämä ei vähennä Raspberryn arvoa elektroniikka-, GPIO- ja IoT-projekteissa, mutta eri työkalut sopivat eri tehtäviin.

*Linux-yhteensopivuus ei ole pelkkä tuoteselosteeseen kirjoitettu sana. Käyttövarmuus on osoitettava siinä kokoonpanossa, jossa laitetta on tarkoitus käyttää.*

**Tutkimuksen tila 21.12.2026:** AXAGON läpäisi Fedorassa koko levyn lukutestin ja pitkän SMART-itsetestin, kun levy pidettiin aktiivisena. Testatuissa Lexareissa ja ORICOssa todettiin USB-yhteysongelmia; UAS:n estäminen helpotti lyhyiden testijaksojen katkoja, mutta Lexarin nopeusongelma jäi. Alkuperäisen Raspberry-jumin syy, pitkäaikainen seuranta, AXAGONin toimivuus Raspberryn järjestelmälevynä, kirjoitustestit, tarkan lepotilasyyn selvitys sekä valmistajan firmwarekannanotto jäävät avoimiksi. Havaintojen perusteella ei voi tuomita kaikkia Realtekin, JMicronin tai ASMedian tuotteita, eikä testattujen laitteiden aitoutta ole erikseen tutkittu.

## Lähteet

- [Raspberry Pi – virallinen laitteistodokumentaatio, USB-käynnistyksen yhteensopivuus](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html)
- [Linux-ytimen käynnistysparametrit: usb-storage.quirks](https://docs.kernel.org/admin-guide/kernel-parameters.html)
- [Linux USB -postituslista: Lexar E300 21c4:b083, keskustelu toukokuussa 2026](https://lore-kernel.gnuweeb.org/linux-usb/2026050910-shopping-perceive-b23a@gregkh/T/)
- [Lexar E300 – valmistajan tuotesivu](https://www.lexar.com/global/products/Lexar-E300-M-2-SSD-Enclosure/)
- [AXAGON ADSA-D25 – valmistajan tuotesivu](https://www.axagon.eu/en/products/adsa-d25)
- [Smartmontools-keskustelu: USB-siltapiiri ja lepotilaan keskeytyvä itsetesti](https://sourceforge.net/p/smartmontools/mailman/smartmontools-support/thread/20090105020905.GA30840%40adsl-181.cshore.com/)
- [smartmontools – SMART-itsetestien tilakoodit](https://github.com/smartmontools/smartmontools/blob/main/src/ataprint.cpp)

Myyntilupaukset perustuvat ostamieni tuotteiden AliExpress-esittelyteksteihin. Hinnat perustuvat omiin AliExpress-tilaustietoihini. Mittaustulokset ovat omasta Linux-ympäristöstäni 20.–21.12.2026. Valokuvat ovat omiani ja esittävät omia laitteitani. Julkaisussa ei näytetä yksilöllisiä sarjanumeroita lokitulosteissa.
