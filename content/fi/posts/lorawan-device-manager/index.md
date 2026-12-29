---
title: "Kaksi tavua riitti käynnistämään ESP32:n päivityksen"
date: 2026-12-29
draft: false
translationKey: lorawan-device-manager
summary: "Yli puoli vuotta ulkona toiminut sääanturi sai minut miettimään seuraavan laitteen käyttöönottoa. Rakensin LoRaWAN Device Managerin ja kokeilin, miten kahdella tavulla saa ESP32:n avaamaan Wi-Fi-yhteyden päivitystä varten."
description: "LoRaWAN Device Manager yhdistää ESP32:n, PlatformIO:n ja ChirpStackin asetukset. Testasin MCP9808-anturilla käyttöönoton ja Wi-Fi-päivityksen LoRaWAN-komennolla."
tags: [esp32, lorawan, chirpstack, iot, embedded, ulp, sensors, platformio, ota]
categories: [engineering]
contentType: case-study
featured: false
status: active
---

Kun vaihdoin ulkoanturin lähetysvälin kokeeksi 15 minuutista kymmeneen, mietin, mitä kaikkea olin tehnyt saadakseni ensimmäisen mittaustuloksen näkyviin. Nyt pitäisi tehdä toinen anturi. Muistaisinko vielä puolen vuoden kuluttua, mitä olin määritellyt mihinkin?

Tämä projekti sai alkunsa, kun rakensin [ESP32-sääasemaa ja sille 3D-tulostettua Stevenson-suojaa](https://ollavarma-create.github.io/blog/fi/posts/stevenson-shield-esp32-lorawan/). Anturi on ollut ulkona jo yli puoli vuotta. Kirjoitin [puolivuotiskatsauksessa englanniksi](https://ollavarma-create.github.io/blog/en/posts/lorawan-ulp-sensor-half-year/) muun muassa akun jännitteestä ja siitä, mitä lähetyslaskurista voi päätellä. Nyt halusin laajentaa ESP32:n ja LoRaWANin käyttöä.

Wi-Fi-antureideni hallintaan ESPHome soveltuu erinomaisesti. [Vähävirtaisen ulkoanturin](https://github.com/ollavarma-create/lorawan-environment-sensor) suunnittelussa taas olen nähnyt melkoisesti vaivaa sen eteen, että laite nukkuisi mahdollisimman suuren osan ajasta. Miten otan yhteyttä nukkuvaan laitteeseen, kun haluan päivittää sen?

## Johdot pöydälle

Olin jo aiemmin toteuttanut langattoman päivityksen eli OTA:n PlatformIO:lla. Työläintä oli pitää kirjaa siitä, mikä ohjelmisto, kytkentä ja ChirpStackin laiteprofiili kuuluivat yhteen. Päätin kokeilla, kuinka pitkälle pääsisin määrittelemällä ne kerran samassa sovelluksessa.

![Koekytkentälevyllä ESP32-kehityskortti, MCP9808-lämpötila-anturi ja RFM95W-radio kierreantenneineen](esp32-mcp9808-rfm95w.webp)

*Tuotekehityksen tämänhetkinen kotelointiratkaisu. Ulkona oleva sääasema sai jatkaa mittaamista rauhassa.*

Valitsin pöydälle ESP32-WROOM-32D-kehityskortin, I²C-väylään MCP9808-lämpötila-anturin ja radioksi 868 MHz:n RFM95W:n. Yksi mittaussuure riitti. Pöytämalli pysyy hereillä ja lähettää lämpötilan minuutin välein. Näin minun ei tarvinnut odottaa varttituntia nähdäkseni, mitä edellisestä kokeilusta seurasi.

## Mihin tarvitsin oman sovelluksen?

ChirpStackista löytyi kokeilun aikana neljä sovellusta ja 223 laiteprofiilia. Ensimmäisessä versiossa minun oli pakko valita pitkästä luettelosta jokin profiili. Yksikään niistä ei sopinut juuri rakentamalleni anturille. Olin onnistunut automatisoimaan itselleni uuden ongelman.

![LoRaWAN Device Managerin pääikkunassa näkyvät paikalliset suunnitelmat ja ChirpStackista haetut laitteet](devices.webp)

*TestMCP näkyy kahdessa paikassa. Ylhäällä on tietokoneelle tallennettu suunnitelma ja alempana ChirpStackista haettu laite.*

[LoRaWAN Device Managerissa](https://github.com/ollavarma-create/lorawan-device-manager) aloitan nyt paikallisesta laitesuunnitelmasta. Voin tehdä sen valmiiksi ilman yhteyttä palvelimeen. Valitsen kortin, anturin, pinnit ja lähetysvälin. Samalla määräytyy, missä muodossa mittaus lähetetään.

![TestMCP:n laitesuunnitelmassa näkyvät I²C-osoite 0x18, GPIO-kytkennät, 60 sekunnin väli ja kahden tavun mittaus](plan.webp)

Ensimmäisen ohjelmiston käännän ja siirrän USB:n kautta. Sarjamonitorista näen lämpötilan jo ennen kuin olen rekisteröinyt laitteen LoRaWAN-verkkoon. Voin siis selvittää anturin kytkentävirheet yksi asia kerrallaan.

![MCP9808-testinäkymän painikkeet ohjelmiston kääntämiseen, sarjamonitoriin, rekisteröintiin ja päivitykseen](usb.webp)

**Provision device** tarkistaa ensin, löytyykö laite jo palvelimelta. Voin valita olemassa olevan sovelluksen tai luoda uuden. Ohjelma etsii sopivan MCP9808-profiilin ja ehdottaa tarvittaessa uuden luomista. Vahvistuksen jälkeen se rekisteröi laitteen ja kirjoittaa liittymisessä tarvittavat tiedot kortille USB:n kautta.

![ChirpStackissa TestMCP on liitetty MCP9808 EU868 v1 (60s) -profiiliin](chirpstack.webp)

Profiilin merkityksen näkee kahdesta tavusta. Kun kortti lähetti porttiin 2 arvon `01 65`, sarjamonitorissa luki 22,3125 °C. Heksaluku `0x0165` on 357. Kun sen jakaa kuudellatoista, saa saman lämpötilan. Myös ChirpStackin dekooderin täytyy tietää tämä. Pelkästä anturin nimestä se ei selviä.

## Miten nukkuvalle laitteelle soitetaan?

Odotetaan, että se soittaa ensin.

LoRaWANin A-luokan laite kuuntelee hetken oman lähetyksensä jälkeen. Valitsen **Queue OTA via ChirpStack** ja jätän palvelimen jonoon porttiin 1 kaksi tavua, `02 05`. Tässä ohjelmistossa ensimmäinen tavu tarkoittaa Wi-Fi-päivitystä ja toinen viittä minuuttia. Jos komento menee perille, kortti ottaa yhteyden lähiverkkoon. Viiden minuutin päivitysaika alkaa vasta yhteyden muodostuttua.

![ChirpStackin tapahtumissa mittaus kello 13.56.28 ja txack sekuntia myöhemmin](events.webp)

*Kello 13.56.28 tuli mittaus. Sekuntia myöhemmin yhdyskäytävä kuittasi lähetyksen. Tästä ei vielä näe, saiko anturi komennon.*

Tätä varten lisäsin **Check OTA host** -painikkeen. Sillä voin kysyä lähiverkon kautta, vastaako päivitystä odottava kortti oikealla laitetunnuksella. Varsinainen ohjelmisto siirtyy Wi-Fi-yhteydellä. LoRaWANin kautta kulki koko operaatiosta vain kahden tavun pyyntö.

## Verkko löytyi kolme kertaa

Ensimmäisillä kerroilla ESP32 ilmoitti, ettei tukiasemaa löydy. Tukiasema oli vieressä. Ehdin epäillä Pi-holea, DHCP-palvelinta ja jopa Wi-Fi-salasanassa olevaa huutomerkkiä.

Laitoin ESP32:n tulostamaan kaikki sen löytämät verkot. Oma mesh-verkkoni näkyi kanavilla 2, 5 ja 10. Yksikään kolmesta ei kelvannut. Ratkaiseva vihje oli lokissa juuri ennen verkkoluetteloa.

```text
[WiFi] Looking for '
```

Olin kopioinut verkon nimen mukana sen alkuun rivinvaihdon. Asetuskentässä nimi näytti aivan oikealta. Viiden tavun mittaisessa nimessä oli kuusi tavua.

![Verkon nimen alla näkyvä laskuri näyttää viisi käytettyä UTF-8-tavua 32:sta](ssid.webp)

*Nyt näen tavumäärän jo asetuksissa. Sovellus poistaa nimen alusta ja lopusta rivinvaihdot. Salasanat se jättää rauhaan.*

## Milloin päivitys on valmis?

Kerran siirto pääsi sataan prosenttiin ja laite käynnistyi, mutta hallintasovellus jäi vaille käynnistyskuittausta. Löysin ohjelmasta kohdan, jossa ESP32 sammutti Wi-Fin 250 millisekuntia ensimmäisen vastauksensa jälkeen. Mahdolliselle uusintakyselylle jäi varsin vähän aikaa. Pidensin vastausaikaa ja kokeilin uudelleen.

![Vihreä OTA complete -kuittaus vahvistaa laitteen ja käynnissä olevan ohjelmiston tarkistuksen](ota.webp)

*Tätä vihreää riviä odotin. Käynnistyneen kortin laitetunnus ja ohjelmiston tarkistussumma täsmäsivät.*

Kokeessa sain nyt koko päivityksen tehtyä ilman USB-datayhteyttä. Mittausten ajaksi Wi-Fi sammui taas. Käytän päivitykseen luotettua lähiverkkoa, sillä ArduinoOTA-siirto on salaamaton. Tarkistussummalla tunnistan siirtämäni ohjelmistoversion. Se ei korvaa digitaalista allekirjoitusta.

## Jos haluat kokeilla

Käytän Linuxissa Pythonin virtuaaliympäristöä. Tarvitset Gitin sekä Pythonin version 3.10 tai uudemman. Ajan seuraavat komennot päätteessä.

```bash
git clone https://github.com/ollavarma-create/lorawan-device-manager.git
cd lorawan-device-manager
python3 -m venv .venv
.venv/bin/python -m pip install -e 'app[gui]'
.venv/bin/lorawan-manager-gui
```

Laitesuunnitelmaa voi kokeilla heti. [Suomenkielisessä ohjeessa](https://github.com/ollavarma-create/lorawan-device-manager/blob/main/README.fi.md) ovat kytkennät, ChirpStack v4:n asetukset ja ensimmäinen USB-asennus. Kytke 868 MHz:n antenni ennen kuin annat radiolle virtaa.

Kun tuettuja laiteprofiileja kertyy lisää, harkitsen Linuxille AppImage-pakettia ja Windowsille EXE-versiota.

Pöydällä minuutti on sopivan lyhyt aika odottaa. Ulkona varttitunnin välein heräävälle laitteelle viiden minuutin päivityspyyntö voi odottaa jonossa lähes varttitunnin. Se sopii minulle hyvin. Yksi kysymys jäi vielä auki. Kuinka paljon tällainen huoltokäynti kuluttaa akkua?
