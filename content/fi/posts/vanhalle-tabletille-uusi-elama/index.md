---
title: "Vanhalle tabletille uusi elämä – Androidin elinkaaren pidentäminen ADB:n avulla"
date: 2026-12-14
summary: "Android 8 -tabletti takaisin Grafana-näytöksi: WebView 138, ADB, tarpeettomien sovellusten deaktivointi ja paikallisverkon tietoturva. Käytännön tapaustutkimus digitaalisen kestävyyden puolesta."
translationKey: old-tablet-second-life
categories:
- engineering
tags:
- iot
- android
- adb
- grafana
- webview
- sustainability
- ewaste
- privacy
- digital-sovereignty
contentType: case-study
featured: false
status: active
draft: false
---

Vuonna 2024 kirjoitin [vanhojen tablettien hyödyntämisestä IoT-näyttöinä](https://ollavarma-create.github.io/blog/en/posts/from-hobby-chickens-to-the-iot-world-part-3/). Ajatus oli yksinkertainen: jos laitteella voi edelleen näyttää lämpötiloja, ilmanlaatua ja lämmitysjärjestelmän tietoja, miksi vaihtaisin sen uuteen? Joulukuussa 2026 tämä periaate joutui jälleen käytännön testiin.

Teclast-tablettini näyttö oli kunnossa, mutta Grafana ei enää käynnistynyt Fully Kiosk Browserissa. Sen sijaan, että olisin tilannut uuden laitteen, kytkin tabletin Linux-tietokoneeseen USB-kaapelilla ja tutkin, mitä oli tapahtunut.

![Grafanan sovellustiedostojen latausvirhe ennen korjausta](tablet-error.webp)

*Ennen korjausta: Grafanan HTML-sivu saapui selaimelle, mutta käyttöliittymä ei käynnistynyt.*

## Toimiva laite, vanhentunut selainmoottori

| Ominaisuus | Arvo |
|---|---|
| Valmistaja ja malli | Teclast TLA002 |
| Laitetunnus | m30_m5p4_g |
| Android | 8.0.0 (API 26) |
| Tietoturvapäivityksen taso | 2018-09-05 |
| RAM | 4 Gt -luokka; käyttöjärjestelmän ilmoittama MemTotal 3 802 680 kB |
| Näyttö | 2560 × 1600 |
| ABI | arm64-v8a, armeabi-v7a, armeabi |
| Fully Kiosk Browser | 1.60.1 |
| Grafana | 13.4.0 (e360c799ed) |

Fully Kiosk käyttää Androidin WebView-komponenttia verkkosisällön näyttämiseen. Sen oma päivitys ei siis automaattisesti päivitä selainmoottoria. Androidin raportti paljasti, että aktiivinen toteutus oli Chrome 109.0.5414.117. Erillinen Google WebView oli alkuperäistä versiota 64.0.3282.137 ja deaktivoitu. Käyttöliittymävirhe ei yksin todista tiettyä JavaScript-yhteensopivuusongelmaa, mutta selainmoottorin vaihtaminen korjasi sen muuttamatta Grafanaa.

## ADB: tutkiminen ennen muuttamista

Android Debug Bridge (ADB) ei tarvitse Google-tiliä tai Google Playta. Fedora Linuxissa sen saa komennolla:

```bash
sudo dnf install android-tools
```

Ota tabletin kehittäjäasetukset käyttöön napauttamalla koontiversiota seitsemän kertaa, aktivoi USB debugging ja hyväksy tietokoneen avain tabletin näytöllä. Käytä omaa luotettua tietokonetta. Varmista ensin yhteys komennolla `adb devices` (älä julkaise laitteen sarjanumeroa).

```bash
adb shell getprop ro.product.model
adb shell getprop ro.build.version.release
adb shell getprop ro.product.cpu.abilist
adb shell dumpsys webviewupdate
adb shell pm list packages -d --user 0
```

[Auditointiskripti](tablet-audit.sh) kerää myös pakettien tilat, muistimäärän, näytön, virransäästön ja akun tilan. Se ei muuta asetuksia. Suorita `bash tablet-audit.sh > tablet-audit.txt` ja tarkista tiedosto ennen jakamista.

## WebView'n päivittäminen ilman Google Playta

Chromium-projektin mukaan Android 8:n ja 9:n viimeinen tuettu pääversio on 138. Tämä ei tarkoita, että se olisi vuonna 2026 ajantasainen tai turvallinen yleisselain.

Tässä tapauksessa käytetty APK oli [Android System WebView 138.0.7204.181](https://www.apkmirror.com/apk/google-inc/android-system-webview/android-system-webview-138-0-7204-181-release/android-system-webview-138-0-7204-181-3-android-apk-download/), pakettitunnus `com.google.android.webview`, versionCode `720418101`, Android 8–9 (API 26–28), ARM64 + ARM32. APKMirror on kolmannen osapuolen jakelupalvelu; tarkista tiedoston alkuperä, allekirjoitus ja saatavilla oleva tarkistussumma. Älä kierrä Androidin allekirjoitustarkistusta. Tallenna oikea APK tietokoneelle nimellä `webview-138.apk`.

Ensimmäinen asennus ilmoitti onnistuneensa, mutta Android palautti WebView'n versioon 64. Android 7–9:n fallback-logiikka voi deaktivoida erillisen WebView'n ja poistaa sen päivityksen, jos Chrome on valittuna. Tämän dokumentoi myös [Chromiumin kehittäjäohje](https://chromium.googlesource.com/chromium/src/+/refs/tags/126.0.6438.0/android_webview/docs/build-instructions.md).

Alla on onnistuneesta vianmäärityksestä johdettu asennusjärjestys. Se koskee tämänkaltaista Android 7–9 -laitetta, jossa kyseiset paketit on hyväksytty WebView-toteutuksiksi. Muilla laitteilla pakettitunnukset, allekirjoitukset ja komennot voivat erota. Varmista varmuuskopiot ja toimiva USB-yhteys. Chrome poistetaan käytöstä, ei poisteta järjestelmästä.

```bash
adb shell pm disable-user --user 0 com.android.chrome
adb shell cmd webviewupdate enable-redundant-packages
adb install -r ./webview-138.apk
adb shell pm enable --user 0 com.google.android.webview
adb shell cmd webviewupdate set-webview-implementation com.google.android.webview
adb shell dumpsys webviewupdate
```

Älä jatka seuraavaan vaiheeseen, jos komento epäonnistuu. Jos WebView-versio ei vaihdu, tutki `dumpsys webviewupdate` ja palauta toimiva toteutus. Tämän tabletin auditoinnin olennaiset rivit olivat:

```text
Fallback logic enabled: false
Current WebView package (name, version): (com.google.android.webview, 138.0.7204.181)
Preferred WebView package (name, version): (com.google.android.webview, 138.0.7204.181)
```

Grafana toimi heti korjauksen jälkeen, myös tabletin uudelleenkäynnistyksen jälkeen. Tässä vaiheessa ei tarvittu root-oikeuksia, käyttöjärjestelmän vaihtamista eikä Google Playn aktivointia. WebView on kuitenkin edelleen Googlen allekirjoittama komponentti.

### Palautus

Jos uusi toteutus ei toimi, aktivoi alkuperäinen Chrome ja valitse se takaisin. Alla oleva palautusmenettely on suositus, ei tällä laitteella suoritettu testi. Tarkista tuloste ennen ADB-yhteyden katkaisua.

```bash
adb shell pm enable --user 0 com.android.chrome
adb shell cmd webviewupdate set-webview-implementation com.android.chrome
adb shell dumpsys webviewupdate
```

Jos haluat palauttaa myös alkuperäisen automaattisen fallback-logiikan, tarkista ensin `adb shell cmd webviewupdate help`. Androidin vanhoissa toteutuksissa vastakomento on `disable-redundant-packages`, jos se on saatavilla. Se saattaa poistaa WebView-päivityksen, joten käytä sitä vasta, kun Chrome on todistetusti toimiva. Chrome 109 ei kuitenkaan ratkaise tämän Grafana-version alkuperäistä näyttöongelmaa.

## Käyttötarkoitukseen rajattu Android

Tabletin ei tarvitse olla yleiskäyttöinen tietokone, jos sen ainoa tehtävä on näyttää mittausdataa. Aiemmin olin deaktivoinut suuren määrän esiasennettuja sovelluksia ja palveluita, koska taustatoiminnot häiritsivät käyttöä. Auditoinnin mukaan 24 pakettia on deaktivoitu, mukaan lukien Chrome, Play Store, Play Services ja Google Services Framework. Fully Kiosk on ainoa `pm list packages -3` -listalla näkyvä sovellus.

Paketteja ei ole tarkoituksenmukaista poistaa sokkona. Tämä on yhden toimivan laitteen havaittu lopputila, **ei yleinen poistamislista**. Pakettien aiempi muutoshistoria ja yksittäisten pakettien liikenne eivät käy ilmi auditoinnista. Google WebView, pakettiasennin ja eräät järjestelmäkomponentit ovat edelleen käytössä; myös valmistajan päivitys- ja diagnostiikkapaketteja on aktiivisina.

Tee muutokset yksitellen. Esimerkiksi tarpeettoman YouTuben voi yleensä deaktivoida ja palauttaa näin, jos paketti on laitteessa:

```bash
adb shell pm disable-user --user 0 com.google.android.youtube
adb shell pm enable --user 0 com.google.android.youtube
```

Älä deaktivoi WebView'ta, käyttöliittymää, asetuksia, pakettiasenninta tai muita välttämättömiä järjestelmäpalveluita. Play Servicesin ja muiden ydinkomponenttien deaktivointi voi rikkoa sovelluksia tai laitteen käyttöönoton; tee se vain harkitusti laitteessa, jonka tehtävä on rajattu. Testaa Wi-Fi, näyttö, kioskiselain ja käynnistyminen jokaisen muutoksen jälkeen.

<details>
<summary>Teclast TLA002: auditoinnissa deaktivoidut paketit (24)</summary>

```text
com.android.chrome
com.android.vending
com.google.android.apps.docs
com.google.android.apps.maps
com.google.android.apps.photos
com.google.android.apps.tachyon
com.google.android.backuptransport
com.google.android.calendar
com.google.android.configupdater
com.google.android.feedback
com.google.android.gm
com.google.android.gms
com.google.android.googlequicksearchbox
com.google.android.gsf
com.google.android.music
com.google.android.onetimeinitializer
com.google.android.partnersetup
com.google.android.printservice.recommendation
com.google.android.setupwizard
com.google.android.syncadapters.contacts
com.google.android.talk
com.google.android.tts
com.google.android.videos
com.google.android.youtube
```

</details>

## Fully Kiosk ja paikallinen tietoverkko

Fully Kioskin voi asentaa valmistajan [APK-lataussivulta](https://www.fully-kiosk.com/docs/en/getting-started/downloads). Määritä Start URL -osoitteeksi oma Grafana-dashboard, ota tarvittaessa käyttöön Grafanan kiosk-näkymä ja säädä näytön kirkkaus ja virkistysväli käyttötarkoitukseen sopiviksi. Testaa sovelluksen käynnistyminen käynnistyksen jälkeen, näytön sammuminen ja palautuminen verkkokatkosta. Älä julkaise hallintasalasanoja tai paikallisia osoitteita. Käytä vain lukuoikeudellista Grafana-käyttäjää; älä jaa pääkäyttäjän tunnuksia tabletille.

Olen aiemmin havainnut Pi-holen avulla tabletin taustaliikennettä, vaikka laitetta ei käytetty. Omassa ympäristössäni myös vaihtuvat MAC-osoitteet vaikeuttivat osoitteisiin perustuvia palomuurisääntöjä. MAC-satunnaistus suojaa yksityisyyttä julkisissa verkoissa, eikä se itsessään ole todiste telemetriasta tai tahallisesta palomuurin kiertämisestä. Android 8:n vakio-ominaisuus koski verkkojen etsintää; Android 10 laajensi satunnaistamisen oletusarvoiseksi myös verkkoyhteyksissä. Tämän yksittäisen tabletin osoitemuutosten syytä ei auditoinnilla varmistettu.

Suosisin erillistä IoT-VLANia tai SSID:tä, jossa oletussääntönä on estää liikenne internetiin ja muihin lähiverkon segmentteihin sekä IPv4:llä että IPv6:lla. Salli vain Grafana ja tarpeelliset paikalliset DNS- ja aikapalvelut. Pi-hole täydentää palomuuria, mutta ei korvaa sitä. Tarkista, ettei tabletti pääse verkkoon mobiilidatan tai muun yhteyden kautta. Käytä HTTPS:ää, jos laite pystyy varmentamaan palvelimen varmenteen; älä ohita varmennevirheitä.

```text
IoT-anturit / Ouman EH-203 / Home Assistant
                   |
          Mittausdata / InfluxDB
                   |
                 Grafana
                   |
      Rajattu paikallisverkon yhteys
                   |
     Teclast / Fully Kiosk / WebView
```

## Lopputulos ja turvallisuus

![Teclast-tabletti näyttää toimivaa Grafana-dashboardia korjauksen jälkeen](tablet-working.webp)

*Korjauksen jälkeen: ulkolämpötila, energiankulutus, huonelämpötilat, CO₂ ja kaukolämmön lämpötilat samassa näkymässä. Henkilökohtaiset huonenimet on peitetty julkaisukuvasta.*

Auditoinnissa akun lämpötila oli 25 °C ja varaustaso 92 %. Kyse on hetkellisestä mittauksesta eikä akun kuntotestistä. Vanhan laitteen akun kunto, turpoaminen, latauksen turvallisuus ja lämpeneminen on tarkistettava säännöllisesti. Käytä asianmukaista laturia ja vähennä näytön päälläoloa tarpeen mukaan. Lopeta käyttö, jos akku turpoaa tai kuumenee poikkeavasti. Poista USB-virheenkorjaus ja peruuta tarpeettomat ADB-valtuutukset työn päätyttyä.

Androidin tietoturvataso on vuodelta 2018 ja myös WebView 138 on vanhentunut. Rajattu paikallisverkkokäyttö pienentää riskiä, mutta ei poista sitä. En käyttäisi tällaista tablettia pankkiasiointiin, sähköpostiin, avoimen internetin selaamiseen tai kriittisten järjestelmien ohjaamiseen. Jos Grafanan myöhempi versio lakkaa toimimasta, palvelimella muodostetut kuvat tai kevyt HTML-näyttö voivat olla seuraava ratkaisu.

## Digitaalinen kestävyys on myös ohjelmistosuunnittelua

Laitteiston fyysinen käyttöikä ja ohjelmiston tukijakso ovat eri asioita. Kun toimiva näyttö muuttuu hyödyttömäksi käyttöliittymäkirjaston tai selainmoottorin vuoksi, kyse ei ole välttämättä laitteiston vanhenemisesta vaan ohjelmistojen aiheuttamasta käyttökelpoisuuden menetyksestä.

Yhteensopivuudesta ei voi vaatia ikuista: tietoturva ja ylläpidettävyys asettavat rajoja. Silti pelkän lämpötilan näyttämisen ei pitäisi edellyttää jatkuvaa laitteistojen uusimista. Kevyet, paikallisesti toimivat käyttöliittymät ja avoimet rajapinnat mahdollistavat laitteiden erikoistamisen alkuperäistä pidempään käyttöön.

Yhden tabletin uudelleenkäyttö ei ratkaise elektroniikkajäteongelmaa. Se kuitenkin lykkää uuden laitteen hankinnan tarvetta ja tekee olemassa olevasta laitteistosta hyödyllisen. Todellista ympäristövaikutusta ei tässä mitattu; myös sähkönkulutus ja akun kunto vaikuttavat kokonaisuuteen.

Kestävä kehitys ei ole aina uusien ratkaisujen hankkimista. Joskus se on sitä, että ymmärtää riittävästi jo olemassa olevasta teknologiasta, jotta sitä ei tarvitse vaihtaa.

## Lähteet ja lisätietoa

- [Android Debug Bridge](https://developer.android.com/tools/adb)
- [Chromium: WebView providers](https://chromium.googlesource.com/chromium/src/+/refs/tags/133.0.6907.0/android_webview/docs/webview-providers.md) ja [legacy fallback -logiikka](https://chromium.googlesource.com/chromium/src/+/refs/tags/126.0.6438.0/android_webview/docs/build-instructions.md)
- [Chromium: Android 8–9 -tuen päättyminen](https://groups.google.com/a/chromium.org/g/chromium-dev/c/vEZz0721rUY)
- [APKMirror: testatun WebView-variantin tiedot](https://www.apkmirror.com/apk/google-inc/android-system-webview/android-system-webview-138-0-7204-181-release/android-system-webview-138-0-7204-181-3-android-apk-download/)
- [Fully Kiosk: WebView-yhteensopivuus](https://www.fully-kiosk.com/docs/en/faq/badweb)
- [AOSP: MAC-osoitteiden satunnaistaminen](https://source.android.com/docs/core/connect/wifi-mac-randomization)
- [Grafanan dokumentaatio](https://grafana.com/docs/grafana/latest/)
- Oma ADB-auditointi ja valokuvat 14.12.2026.
