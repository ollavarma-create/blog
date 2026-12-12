---
title: Ouman EH-203 – vanhasta lämmönsäätimestä osaksi älykotia
date: 2026-12-02
draft: false
translationKey: ouman-esphome-homeassistant
summary: Ouman EH-203:n integrointi Home Assistantiin avoimen lähdekoodin ESPHome-komponentilla ilman Modbus-korttia tai pilvipalvelua.
tags:
- Ouman
- EH-203
- ESPHome
- ESP32
- ESP8266
- Home Assistant
- RS-232
- Kaukolämpö
- Reverse engineering
- Ennakoiva kunnossapito
categories:
- engineering
contentType: technical-documentation
featured: true
status: active
---


# Ouman EH-203 – vanhasta lämmönsäätimestä osaksi älykotia

## TL;DR

Ouman EH-203 -lämmönsäädin voidaan liittää Home Assistantiin ilman erillistä Modbus-korttia, pilvipalvelua tai itse säätimen vaihtamista.

Olen kehittänyt avoimen lähdekoodin ESPHome-komponentin, joka hyödyntää Oumanin alkuperäistä RS-232-sarjaliitäntää. Komponentti tarjoaa yhteensä 23 valinnaista Home Assistant -entiteettiä, tunnistaa adaptiivisesti säätimen konfiguraatiota ja lukee myös kolmi- ja viisipisteiset lämmityskäyrät.

Matka tähän pisteeseen ei kuitenkaan ollut aivan suoraviivainen. Välillä Oumanin LCD-näyttö pimeni kokonaan, mittailin yllättäviä vaihtojännitteitä laitteiden väliltä ja pohdin, olinko onnistunut rikkomaan testilaitteeni.

Lopulta ratkaisu löytyi laitteiston ja ohjelmiston rajapinnasta.

## 1. Mistä kaikki alkoi?

Kirjoitin marraskuun alkupuolella artikkelin [Ouman EH-203 -säädin Home Assistantiin ilman Modbus-korttia](https://ollavarma-create.github.io/blog/fi/posts/ouman-trend-windows11/), jossa käsittelin Ouman Trend -sovelluksen käyttöönottoa Windows 11:ssä, sarjaliikenneprotokollan tutkimista ja alustavaa ESPHome-toteutusta. Ouman Trend -sovellus osoittautui aika turhaksi tavoitteeni kannalta eikä edes vanha USB-RS-232 adapteri suostunut toimimaan Windows 11:ssa laiteajurin puutteen vuoksi, vaikka Linuxissa se toimi erinomaisesti.

Tämän jälkeen projekti alkoi laajentua hieman odottamattomaan suuntaan.

Ensin jouduin perehtymään [Ouman EH-203:n LCD-näytön korjaamiseen](https://ollavarma-create.github.io/blog/fi/posts/ouman-eh203-n%C3%A4yt%C3%B6n-korjaus/). Sen jälkeen syntyi erillinen työpöytäsovellus, Ouman EH-203 Manager, jonka avulla säädintä voi tutkia, valvoa, varmuuskopioida ja konfiguroida Linux- ja Windows-ympäristöissä.

Managerin kehittämisen yhteydessä tuli kerättyä huomattava määrä tietoa Oumanin sisäisestä sarjaliikenneprotokollasta, parametrien merkityksistä ja eri firmwareversioiden eroista.

Nyt oli aika palata alkuperäiseen tavoitteeseen: Oumanin integroimiseen Home Assistantiin.

## 2. Miksi kokonaan uusi ESPHome-komponentti?

Aikaisemmassa blogikirjoituksessani julkaisemani ESPHome-koodi perustui pitkälti YAML-konfiguraatioon upotettuun C++-koodiin eli lambda-funktioihin.

Se toimi, mutta pidemmällä aikavälillä ratkaisussa oli mielestäni useita ongelmia:

- YAML-tiedostosta tuli tarpeettoman pitkä ja vaikeasti ylläpidettävä.
- Sarjaliikenteen odottaminen saattoi estää muiden toimintojen suorittamista.
- Eri mittausten yksilöllinen ajoittaminen oli hankalaa.
- Kaikkia mittauksia ei välttämättä ollut käytössä jokaisessa Oumanissa.
- Virhetilanteiden hallinta ja automaattinen palautuminen kaipasivat kehittämistä.

Päätin tehdä kokonaan erillisen ESPHome External Component -komponentin, jonka käyttäjä voi ottaa käyttöön suoraan GitHubista.

Tavoitteena oli pitää käyttäjän YAML-konfiguraatio mahdollisimman yksinkertaisena ja siirtää protokollan käsittely, virhetilanteet ja adaptiivinen toiminta varsinaiseen C++-komponenttiin.

Lisäksi halusin säilyttää yhteensopivuuden ESP8266:n kanssa, vaikka käytän itse kehitystyössä ESP32-WROOM-32D-kehityskorttia.

## 3. Kun Oumanin näyttö pimeni

Ensimmäiset ongelmat tulivat vastaan jo ennen varsinaisen ohjelmistokehityksen aloittamista.

Käytin ESP32:n ja Oumanin välissä HW-027/MAX3232-tasomuunninta, joka muuntaa ESP32:n 3,3 voltin UART-signaalit RS-232-liikenteeseen soveltuviksi signaaleiksi.

Kun kytkin ESP32:n USB-liitännän kautta jännitteet, Oumanin LCD-näyttö pimeni. Näytössä paloi enää taustavalo.

Tilanne oli kieltämättä hieman jännittävä, sillä olin juuri käyttänyt aikaa EH-203:n näyttöongelmien selvittämiseen. Nyt piti selvittää, oliko kyse sähköisestä ongelmasta, maadoituksesta, viallisesta tasomuuntimesta vai jostain aivan muusta.

![Testipenkki](test-bench.JPG)
*Testipenkki, ESP32, MAX3232 ja Ouman EH-203. Vihreä kutistussukka vielä kutistamatta.*

### Yllättäviä jännitemittauksia

Aloitin ongelman selvittämisen yleismittarilla.

Mittasin ennen signaalimaiden yhdistämistä vaihtojännite-eroja eri laitteiden välillä:

| Mittaustilanne | Mitattu vaihtojännite |
|---|---:|
| Kannettava tietokone telakan kautta | noin 23 V AC |
| Kannettava tietokone akkukäytössä | noin 18 V AC |
| Aikaisemmin toimivaksi todettu USB–RS-232-adapteri | noin 25 V AC |

Tasajännite-eroa ei alkuvaiheen mittauksessa käytännössä havaittu.

Tällaiset vaihtojännitelukemat saattavat liittyä esimerkiksi virtalähteiden kapasitiiviseen kytkeytymiseen ja kelluviin signaalimaihin. Pelkän yleismittarilla mitatun jännitteen perusteella ei kuitenkaan voida päätellä käytettävissä olevaa virtaa tai kytkennän turvallisuutta.

Erityisen kiinnostavaa oli se, että myös aikaisemmin Linuxissa toimivaksi todetulla USB–RS-232-adapterilla esiintyi vastaava jännite-ero.

Tämä oli tärkeä havainto. Jännite-ero ei sellaisenaan selittänyt uuden kytkennän aiheuttamaa näyttöongelmaa.

Tarkistin myös tasomuuntimen kytkennät ja mittasin sen tuottamia RS-232-jännitteitä. MAX3232 tuotti noin ±6 voltin jännitteet, kun aikaisemmin käyttämäni USB–RS-232-adapterin vastaavat jännitteet olivat noin ±9 volttia.

### Ongelma saattoikin olla ohjelmistossa

ESP32:ssa oli tässä vaiheessa vielä kokonaan toiseen käyttötarkoitukseen tehty firmware. Siinä ei ollut konfiguroitu GPIO16- ja GPIO17-pinnejä UART-liikenteeseen.

MAX3232:n lähettimen TTL-sisääntulo oli siis kytketty ESP32:n pinniin, jonka tilaa ei ollut määritelty sarjaliikenteen kannalta eikä pinnien ohjelmallisesta ylösvetovastuksesta ollut tietoa.

RS-232-liikenteessä lähettimen lepotila on negatiivinen jännite. TTL-puolella tätä vastaa looginen ykkönen.

Jos tasomuuntimen sisääntulo jää määrittelemättömään tilaan, sarjaporttiin voi syntyä virheellisiä signaaleja tai pitkäkestoinen BREAK-tila.

Kun sain ESP32:een asennettua uuden firmwaren, jossa GPIO17 oli määritelty UART-lähettimeksi ja GPIO16 vastaanottimeksi, ongelma poistui. RS-232-lähettimen lepotilan jännitteeksi mittasin noin −6 V.

Oumanin näyttö toimi jälleen normaalisti.

Todennäköisin selitys on siis UART-lähettimen aikaisempi määrittelemätön tila. En kuitenkaan tarkoituksellisesti toistanut näyttöongelmaa hypoteesin lopulliseksi todistamiseksi.

Yhtään elektroniikkakomponenttia ei tarvinnut vaihtaa.

**Huomautus:** MAX3232 on tasomuunnin, ei galvaaninen erotin. Pysyvässä asennuksessa on syytä arvioida erikseen galvaanisen erotuksen tarve ja laitteiden sähköinen yhteensopivuus.

## 4. Ensimmäiset onnistuneet sarjaliikennepaketit

Ennen varsinaisen komponentin kehittämistä halusin varmistaa, että koko tiedonsiirtoketju toimii.

ESP32 konfiguroitiin käyttämään seuraavia UART-asetuksia:

| Parametri | Arvo |
|---|---|
| TX | GPIO17 |
| RX | GPIO16 |
| Baudrate | 4800 |
| Data bits | 8 |
| Parity | None |
| Stop bits | 1 |

Testasin ensin tasomuuntimen toimintaa silmukkatestillä eli loopback-testillä.

Kun ESP32:n lähettämä data palautui muuttumattomana vastaanottimeen myös RS-232-tasomuunnoksen jälkeen, oli aika kytkeä Ouman mukaan.

Ensimmäinen varsinainen lukukysely kohdistui ulkolämpötilaan, jonka parametri-ID on 18 eli heksadesimaalina 0x12.

ESP32 lähetti:

```text
02 81 02 00 12 95
```

Ouman vastasi:

```text
02 0A 04 00 12 FE 66 84
```

Vastauksen lämpötila-arvo `FE 66` on etumerkillinen 16-bittinen kokonaisluku.

```text
0xFE66 = -410

-410 / 100 = -4.10 °C
```

Ensimmäinen onnistunut lämpötilalukema oli siis −4,10 °C.

Testasin myös virheellisellä tarkistussummalla varustetun lukukyselyn. Ouman ei vastannut siihen, mutta seuraava oikein muodostettu kysely toimi jälleen normaalisti. Tieto päivittyi myös Home Assistantiin.

![Ensimmäinen tieto HomeAssistantissa](first-test.png)

*Ensimmäinen onnistunut vastaus Oumanilta joka välittyi myös Home Assistantiin.*

Tästä eteenpäin kehitystyölle oli olemassa toimiva ja testattu perusta.

## 5. Testipenkki lämmitysjärjestelmän sijasta

Koska käytössä olevan kaukolämpökeskuksen asetusten jatkuva muuttaminen ei ole kovinkaan järkevää, käytän kehitystyössä erillistä Ouman EH-203 -säädintä.

Testipenkissä lämpötila-antureita simuloidaan vastuksilla.

Näin voin muuttaa yksittäisiä mittauksia, irrottaa antureita, vaihtaa säätimen konfiguraatiota ja testata erilaisia toimilaitetyyppejä vaikuttamatta taloni lämmitykseen.

![Vastukset keinosensoreina](resistors.JPG)

*Oumanin mittaustuloihin kytketyt vastukset.*

Tämä osoittautui erittäin hyödylliseksi myös sarjaliikenneprotokollan parametrien merkitysten varmistamisessa.

Kun esimerkiksi muutin vain mittauksen T10 vastusta ja seurasin sarjaliikennettä, pystyin varmistamaan, että kyseinen mittaus vastaa parametri-ID:tä 34. Vastaavasti T11:n parametri-ID:ksi varmistui 41.

Pelkkä parametrin nimen löytäminen vanhasta XML-tiedostosta ei vielä riitä. Halusin varmistaa, että luettu arvo todella vastaa kyseistä fyysistä mittausta.

## 6. Adaptiivinen toiminta – miksi lukea sellaista, mitä ei ole?

Ouman EH-203 on varsin monipuolinen säädin. Kaikissa asennuksissa ei kuitenkaan käytetä kaikkia sen toimintoja tai mittaustuloja.

Tästä syntyi ajatus adaptiivisesta komponentista.

Käynnistyessään komponentti pyrkii lukemaan säätimen tunnistetiedot, firmwareversion ja mittausten konfiguraatiotiedot.

Näiden perusteella se voi mukauttaa omaa toimintaansa.

Esimerkiksi mittaus T6 voi Oumanissa toimia useassa eri käyttötarkoituksessa. Siihen voidaan konfiguroida lämpötilamittauksen lisäksi esimerkiksi tuulimittaus tai painemittaus.

Olisi melkoinen suunnitteluvirhe tulkita kaikki T6:n sarjaportista saatavat arvot automaattisesti lämpötiloiksi.

Komponentti tarkistaa siksi T6:n käyttötarkoituksen ja julkaisee lämpötilan ainoastaan silloin, kun mittauksen rooli voidaan tunnistaa yksiselitteisesti lämpötilamittaukseksi.

Muutoin Home Assistant näyttää arvoksi Tuntematon (Unknown).

Samoin komponentti erottaa mahdollisuuksien mukaan toisistaan:

- Käytössä olevan mittauksen.
- Konfiguraatiossa käytöstä poistetun mittauksen.
- Viallisen tai irrotetun anturin.
- Säätimen hylkäämän lukukyselyn.
- Sarjaliikenteen virhetilanteen.

Tilapäisesti virheellisiä tai hylättyjä mittauksia voidaan kysellä harvemmin. Konfiguraatio tarkistetaan uudelleen määräajoin, joten muuttunut tilanne voidaan tunnistaa myös ilman ESP32:n uudelleenkäynnistystä.

![ESPHome Debuggia](probing-logs.png)

*ESPHome-debuggia, jossa näkyvät firmwareversion tunnistus ym.*

## 7. Yksilölliset mittausvälit ja automaattinen palautuminen

Kaikkia mittauksia ei ole järkevää lukea samalla aikavälillä.

Ulkolämpötilan muutokset ovat yleensä hitaita, käyttöveden lämpötila voi muuttua nopeasti ja lämmityskäyrää muutetaan ehkä vain muutaman kerran vuodessa.

Tämän vuoksi jokaiselle sensorille voidaan määritellä oma lukuvälinsä.

Komponentti huolehtii siitä, ettei Oumanille lähetetä useita samanaikaisia lukukyselyjä. Sarjaliikennettä käsitellään tilakoneen avulla ilman pitkiä, ohjelman suorittamisen estäviä odotussilmukoita.

Testasin myös tilanteen, jossa Oumanista katkaistiin virta ESP32:n jäädessä toimintaan.

Home Assistantin mittausarvot muuttuivat aikanaan tuntemattomiksi. Kun Ouman kytkettiin takaisin päälle, komponentti palautui automaattisesti normaaliin toimintaan ilman ESP32:n uudelleenkäynnistystä.

Lisäksi testasin yksittäisen lämpötila-anturin irrottamista. Muut mittaukset jatkoivat toimintaansa normaalisti.

Tällaiset ominaisuudet ovat mielestäni erityisen tärkeitä järjestelmässä, jonka tarkoitus on toimia kuukausia tai vuosia ilman jatkuvaa ylläpitoa.

## 8. Venttiilien ohjaustieto – mitä oikeastaan mitataan?

Venttiilien prosentuaalisen ohjaustiedon tutkiminen oli yksi projektin kiinnostavimmista vaiheista.

Ouman voi ohjata lämmityspiirien toimilaitteita eri tavoilla:

- Kolmitilaohjaus.
- 0–10 V:n jänniteohjaus.
- 2–10 V:n jänniteohjaus.

Jänniteohjauksessa sarjaportista saatava prosentuaalinen ohjausarvo vastasi tekemissäni testeissä Oumanin LCD-näytöllä näkyvää arvoa.

Kolmitilaohjauksessa tilanne oli toinen. Kun säädintä ohjattiin käsiajolla auki- tai kiinnisuuntaan, sarjaportin prosenttiarvo ei välttämättä muuttunut lainkaan.

Tämä on myös teknisesti ymmärrettävää. Kolmitilaohjauksessa toimilaitteelle annetaan avaus- tai sulkemiskäsky, eikä käytettävissä välttämättä ole tietoa venttiilin absoluuttisesta asennosta.

Olisi siis harhaanjohtavaa näyttää Home Assistantissa esimerkiksi venttiilin olevan 100-prosenttisesti auki, jos kyseessä onkin aikaisemmasta toimintatilasta jäänyt arvo.

Komponentti tunnistaa L1- ja L2-toimilaitteiden ohjaustavan ja julkaisee prosentuaalisen arvon vain soveltuvassa konfiguraatiossa.

Lisäksi on tärkeää huomata, että jänniteohjauksessakin kyse on säätimen antamasta **ohjausarvosta, ei venttiilin mitatusta fyysisestä asennosta**.

Sama periaate koskee releiden tilatietoja. Ne kuvaavat säätimen ohjauskäskyjä, eivät relekoskettimien fyysistä takaisinkytkentää.

![Venttiilitietoa](valves.png)

*Home Assistantin venttiiliohjausarvot kun L1 ja L2 venttiilit ovat joko 2-10V tai 0-10V ohjauksessa.*

## 9. Lämmityskäyrät ja prosessin analysointi

Viimeisenä merkittävänä ominaisuutena lisäsin komponenttiin lämmityskäyrien lukemisen.

Ouman EH-203 tukee kolmi- ja viisipisteisiä lämmityskäyriä, joiden perusteella määritellään lämmityspiirin menoveden lämpötila suhteessa ulkolämpötilaan.

Komponentti lukee käyrät ja julkaisee ne Home Assistantiin JSON-muodossa.

Esimerkiksi testipenkkini L1-kolmipistekäyrä näyttää tältä:

```json
{
  "mode": 3,
  "provisional": false,
  "points": [
    [-20, 58],
    [0, 41],
    [20, 18]
  ]
}
```

JSON-muotoinen tieto mahdollistaa käyrän hyödyntämisen myöhemmin esimerkiksi erilaisissa visualisoinneissa.

Komponentti laskee lisäksi lineaarisella interpoloinnilla arvion siitä, mikä menoveden lämpötilan pitäisi olla pelkän peruskäyrän perusteella vallitsevassa ulkolämpötilassa.

Tämän ansiosta Home Assistantissa voidaan seurata kolmea eri lämpötilaa:

1. Lämmityskäyrän perusteella laskettua peruslämpötilaa.
2. Oumanin laskemaa korjattua tavoitelämpötilaa.
3. Todellista mitattua menoveden lämpötilaa.

Nämä ovat kolme eri asiaa.

Ouman voi muuttaa tavoitelämpötilaa esimerkiksi huonekompensoinnin, suuntaissiirron ja muiden säätötoimintojen perusteella. ESPHomen laskema peruskäyrälämpötila puolestaan on yksinkertainen informatiivinen arvio, joka ei sisällä näitä korjauksia eikä välttämättä vastaa kaikissa tilanteissa Oumanin sisäistä laskentamenetelmää.

### Käytännön testi

Muutin testipenkissä molemmat lämmityspiirit kolmipistekäyristä viisipistekäyriksi.

Tämän jälkeen muutin L1:n yhden käyräpisteen ulkolämpötilan arvosta −10 °C arvoon −8 °C ja vastaavan menoveden lämpötilan arvosta 49 °C arvoon 45 °C.

Home Assistant tunnisti muutokset automaattisesti.

Ulkolämpötilan ollessa −4,10 °C saadut tulokset olivat seuraavat:

| Mittaus | L1 | L2 |
|---|---:|---:|
| Arvioitu peruskäyrälämpötila | 43,05 °C | 46,10 °C |
| Oumanin laskema tavoitelämpötila | 25,00 °C | 46,00 °C |
| Mitattu menoveden lämpötila | 41,30 °C | 41,50 °C |

Kun palautin kolmipistekäyrät, L1:n laskennallinen peruskäyrälämpötila muuttui arvoon 44,49 °C.

Kaikki muutokset tapahtuivat ilman ESP32:n uudelleenkäynnistystä.

![Käyrien muutos](3-to-5-curves.png)

*Home Assistantin aktiviteettihistoria, jossa näkyvät kolmi- ja viisipistekäyrien vaihtuminen.*

![Tavoitelämpötilat](estimated-temps.png)

*Peruskäyrälämpötilat, tavoitelämpötilat ja mitatut lämpötilat Home Assistantissa.*

Testipenkissä lämpötilojen väliset erot ovat luonnollisesti keinotekoisia, koska mittauksia simuloidaan vastuksilla.

Todellisessa lämmitysjärjestelmässä vastaava tieto tarjoaa kuitenkin varsin kiinnostavia mahdollisuuksia prosessin analysointiin esimerkiksi InfluxDB:n ja Grafanan avulla. Oma Home Assistant -asennukseni välittää yksityiskohtaiset mittaustiedot InfluxDB 2 -tietokantaan, jolloin voin analysoida prosessin käyttäytymistä myös pitkällä aikavälillä riippumatta Home Assistantin oman historiatietokannan säilytysajoista.

## 10. Mitä integraatio sisältää?

Komponentissa on tällä hetkellä yhteensä 23 valinnaista Home Assistant -entiteettiä.

| Ominaisuus | Entiteettejä |
|---|---:|
| Lämpötilamittaukset T1–T11 | 11 |
| L1- ja L2-tavoitelämpötilat | 2 |
| Käyttöveden lämpötilan asetusarvo | 1 |
| Venttiilien ohjaustiedot | 3 |
| Releiden ohjaustiedot | 2 |
| Lämmityskäyrät JSON-muodossa | 2 |
| Laskennalliset peruskäyrälämpötilat | 2 |
| **Yhteensä** | **23** |

Käyttäjän ei kuitenkaan tarvitse ottaa kaikkia näitä käyttöön. Integraatio voidaan konfiguroida sisältämään ainoastaan kyseisen lämmitysjärjestelmän kannalta tarpeelliset mittaukset.

## 11. Käyttöönotto ESPHomessa

Yksi projektin tavoitteista oli tehdä käyttöönotosta mahdollisimman yksinkertaista.

Käyttäjän ei tarvitse kopioida YAML-tiedostoonsa satoja rivejä C++-koodia tai perehtyä Oumanin sarjaliikenneprotokollaan.

Komponentti haetaan suoraan GitHubista:

```yaml
external_components:
  - source: github://ollavarma-create/ha-esphome-ouman-eh203@main
    components: [ouman_eh203]
```

UART konfiguroidaan esimerkiksi ESP32:lla seuraavasti:

```yaml
uart:
  id: ouman_uart
  tx_pin: GPIO17
  rx_pin: GPIO16
  baud_rate: 4800
  data_bits: 8
  parity: NONE
  stop_bits: 1
```

Jos halutaan seurata ainoastaan ulkolämpötilaa, L1-piirin menoveden lämpötilaa ja käyttöveden lämpötilaa, tarvitaan seuraavanlainen sensorikonfiguraatio:

```yaml
sensor:
  - platform: ouman_eh203
    uart_id: ouman_uart
    update_interval: 60s
    auto_probe: true

    outdoor_temperature:
      name: Ulkolämpötila

    l1_supply_temperature:
      name: L1 menovesi
      update_interval: 30s

    dhw_supply_temperature:
      name: Käyttöveden lämpötila
      update_interval: 15s
```

Edellä on vain komponentin käyttöönottoa kuvaava esimerkki. Täydellinen ESPHome-konfiguraatio sisältää lisäksi muun muassa kehityskortin määrittelyn, Wi-Fi-asetukset, API:n ja OTA-päivitysten asetukset.

Valmiit esimerkkikonfiguraatiot ja tarkemmat kytkentäohjeet löytyvät GitHub-repositoriosta.

## 12. Miksi vain lukeminen?

Oumanin sarjaliikenneprotokolla mahdollistaa myös asetusten kirjoittamisen. Tätä ominaisuutta hyödynnetään erillisessä Ouman EH-203 Manager -työpöytäsovelluksessa.

ESPHome-integraation kohdalla tein kuitenkin tietoisen suunnittelupäätöksen: ainakin ensimmäisessä versiossa integraatio on kokonaan vain lukeva eli read-only.

Ouman vastaa edelleen itsenäisesti lämmityksestä ja käyttöveden lämpötilan säätämisestä.

Home Assistant, Wi-Fi-verkko tai ESP32 eivät ole lämmityksen toiminnan edellytyksiä.

Mielestäni tämä on hyvä lähtökohta rakennusautomaatiossa. Valvontajärjestelmän ja varsinaisen säätöjärjestelmän ei tarvitse olla sama järjestelmä.

Jos Home Assistant ei ole käytettävissä, menetetään valvontatietoa, mutta lämmityksen on tarkoitus jatkua normaalisti. Sähköisen kytkennän asianmukaisuus on silti luonnollisesti varmistettava erikseen.

## 13. Ennakoiva kunnossapito

Minua kiinnostaa tässä projektissa erityisesti se, mitä kerätyllä tiedolla voidaan tehdä pidemmällä aikavälillä.

Yksittäinen lämpötilalukema ei välttämättä kerro kovinkaan paljon järjestelmän kunnosta. Kuukausien tai vuosien mittaushistoria sen sijaan voi paljastaa sellaisia muutoksia, joita ei tavallisessa päivittäisessä käytössä huomaa.

Mahdollisia jatkotutkimuksen kohteita ovat esimerkiksi:

- Menoveden tavoitelämpötilan ja toteutuneen lämpötilan poikkeamat.
- Venttiilin ohjausarvon ja lämpötilamuutosten välinen dynamiikka.
- Lämmönsiirtimien toiminnan muutokset.
- Kaukolämmön paluuveden lämpötila ja jäähtymä ja tietojen vertailu [Salon Kaukolämmön](https://github.com/ollavarma-create/ha-salon-district-heating) API:n kautta Home Assistantiin toimittamiin tietoihin.
- Käyttöveden lämpötilan käyttäytyminen.
- Lämmityksen säätöparametrien vaikutus prosessin vakauteen.

Voisiko esimerkiksi samanlaisissa ulkolämpötilaolosuhteissa asteittain kasvava venttiilin ohjaustarve olla merkki lämmönsiirtimen toiminnan heikkenemisestä?

Tai voisiko menoveden lämpötilan ja tavoitearvon välisen poikkeaman muuttuminen kertoa toimilaitteen tai venttiilin ongelmista?

Tällaiset muutokset eivät itsessään vielä todista laitevikaa, mutta ne voivat antaa aiheen tarkempaan tutkimiseen ennen varsinaista vikaantumista.

Juuri tässä näen tiedonkeruun ja ennakoivan kunnossapidon mahdollisuudet.

## 14. Yhteensopivuus ja ensimmäinen alfaversio

Kehitystyössä olen käyttänyt ESP32-WROOM-32D-kehityskorttia, ESPHome 2026.11.2 -ympäristöä ja Ouman EH-203:n firmwareversiota 2.15.

Komponentin automaattiset testit suoritetaan GitHub Actions -ympäristössä. Niiden lisäksi olen testannut toiminnallisuuksia käytännössä oikealla säätimellä.

ESP8266:n ja vanhempien Ouman-firmwareversioiden yhteensopivuus on seuraava testattava kokonaisuus.

Kaverillani on käytössään ESP8266 ja vanhempia EH-203-versioita. Hänelle on laadittu erilliset testausohjeet ja valmiit ESPHome-konfiguraatiot.

Ensimmäisen julkisen alfaversion tarkoituksena on saada käyttökokemuksia myös muista laite- ja firmwarekokoonpanoista.

Toimintojen kehittämisessä on hyödynnetty aikaisempaa Ouman EH-203 Manager -projektissa tehtyä protokollatutkimusta. Kaikkien firmwareversioiden yhteensopivuutta ei kuitenkaan ole vielä fyysisesti varmennettu.

## 15. Vanhan laitteen ei tarvitse olla vanhentunut

Ouman EH-203 ei ole moderni IoT-laite.

Siinä ei ole Wi-Fiä, REST API:a, MQTT:tä, pilvipalvelua tai mobiilisovellusta. Sen tietoliikenne perustuu vanhaan RS-232-sarjaliikenteeseen, joka toimii vaatimattomalla 4800 bitin sekuntinopeudella.

Silti laite tarjoaa yllättävän paljon hyödyllistä tietoa ja toimii edelleen siinä tehtävässä, johon se on alun perin suunniteltu.

Miksi siis vaihtaa toimiva lämmönsäädin vain siksi, ettei siinä ole modernia verkkoliitäntää?

Muutaman euron elektroniikalla, avoimella lähdekoodilla ja hieman sarjaliikenneprotokollan tutkimista hyödyntämällä vanha säädin voidaan liittää osaksi nykyaikaista kotiautomaatiojärjestelmää.

Samalla sen toimintaa voidaan ymmärtää aikaisempaa paremmin ja mahdollisesti pidentää sen käyttöikää.

Teknologinen kehitys ei aina tarkoita vanhan korvaamista uudella. Joskus se tarkoittaa sitä, että opimme hyödyntämään paremmin sitä, mikä meillä jo on.

## Linkit

- [Ouman EH-203 ESPHome – GitHub](https://github.com/ollavarma-create/ha-esphome-ouman-eh203)
- [Ouman EH-203 Manager – GitHub](https://github.com/ollavarma-create/ouman-eh203)
- [ESP8266:n suomenkielinen testausohje](https://github.com/ollavarma-create/ha-esphome-ouman-eh203/blob/main/docs/esp8266-test-fi.md)
- [Ouman EH-203 -säädin Home Assistantiin ilman Modbus-korttia](https://ollavarma-create.github.io/blog/fi/posts/ouman-trend-windows11/)
- [Ouman EH-203:n näytön korjaus](https://ollavarma-create.github.io/blog/fi/posts/ouman-eh203-n%C3%A4yt%C3%B6n-korjaus/)
- [ESPHome](https://esphome.io/)
- [Home Assistant](https://www.home-assistant.io/)

*Kyseessä on itsenäinen avoimen lähdekoodin projekti, joka ei ole Oumanin virallinen tuote tai integraatio.*
