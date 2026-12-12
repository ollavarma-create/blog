---
title: Tarina kuvien välissä – uudenvuodenkortista steganografiatutkimukseen
date: 2026-12-07
draft: false
translationkey: happy-cryptoleaf
tags:
- Cryptoleaf
- steganografia
- tekoäly
- Kdenlive
- tutkimus
categories:
- engineering
- research
contentType: case-study
featured: false
status: active
---

Aamulla tarkoitukseni oli tehdä uudenvuodenkortti. Olin kuvannut ilotulituksia Hangossa ja halusin hyödyntää niitä vuoden 2027 tervehdyksessä. Muutamaa tuntia myöhemmin minulla oli musiikkivideo, 26 salattua pienoistarinaa ja aineistoa videopakkauksen vaikutuksesta steganografiaan.

## Musiikki ja kaksi piilotettua kertomusta

Löysin 20.12.2024 tekemäni englanninkielisen *Happy Holidays* -kappaleen. Sen säkeiden alkukirjaimet muodostavat viestin MERRY CHRISTMAS. Ajatus toisesta, kuvien sisään piilotetusta kertomuksesta tuntui luontevalta jatkolta. Tekoälyn kanssa suunnittelimme 26 pystysuuntaista kuvaa ja niiden rinnalle yhtenäisen tarinan, *The Story Between the Frames*.

Rytmianalyysi antoi tempoksi noin 74,14 BPM. Kokosin kuvat Kdenlivessä 720 × 1280 -resoluutioon, 25 kuvaa sekunnissa, ja käytin alkuperäistä ääniraitaa. Jokaiseen kuvaan upotin Cryptoleafin Robust-tilassa oman enintään 199 UTF-8-tavun viestin. Kuvien järjestysnumero oli osa viestiä.

## Ensimmäinen yllätys

Renderöin 166,528 sekunnin H.264-videon ja poimin FFmpegillä yhden PNG-ruudun jokaisen kuvan keskivaiheilta. Kaikki 26 viestiä vaikuttivat palautuvan oikein. Myös kolme paikallista VP9-uudelleenpakkausta läpäisivät kaikki 26 palautustestiä.

![Viimeisen viestin onnistunut palautus videosta](decode.webp)

## Facebook ja kontrollikoe

Julkaisin [Cryptoleaf-videon Facebookissa](https://www.facebook.com/share/v/1HehKsgvRL/) ja tallensin jakeluversiot yt-dlp:llä. Tulokset olivat seuraavat:

| Käsittely | Palautui |
|---|---:|
| Paikallinen H.264 (alustava käsin tehty tarkistus) | 26/26 |
| Paikalliset VP9-uudelleenpakkaukset | 26/26 kussakin |
| Facebook VP9, 720 × 1280 | 12/26 |
| Facebook VP9, 540 × 960 | 0/26 |
| Facebook VP9, 360 × 640 | 0/26 |
| Paikallisen PNG-ruudun pienennys 540 × 960 ja takaisin | 26/26 |
| Paikallisen PNG-ruudun pienennys 360 × 640 ja takaisin | 13/26 |

Pienentäminen ja palautus tehtiin Lanczos-menetelmällä. Facebookin pienempien versioiden suurentaminen ei palauttanut viestejä.

Aluksi yt-dlp:n arvio antoi vaikutelman, että paikallinen ja Facebookin VP9 olivat samalla bittinopeudella. FFprobe kuitenkin osoitti Facebookin videovirran todelliseksi bittinopeudeksi 453 kbit/s, kun pienimmän paikallisen VP9-tiedoston kokonaisbittinopeus oli 1003 kbit/s. Aiempi oletuksemme piti korjata.

Tein [kontrollivideon](https://www.facebook.com/share/v/1LX8N6npMF/) vaihtamalla samassa Kdenlive-projektissa kuvat alkuperäisiin, ilman Cryptoleaf-upotusta. Muut asetukset pidin ennallaan.

| Mittari | Cryptoleaf | Kontrolli |
|---|---:|---:|
| H.264-videovirta, kbit/s | 3236 | 2821 |
| Facebook VP9 -videovirta, kbit/s | 453 | 338 |
| Facebook PSNR, dB | 39,009 | 40,283 |
| Facebook SSIM | 0,96870 | 0,97688 |
| Haar HH3 -residuaalienergia | 13,045 | 4,779 |

Kummankin Facebook-version vertailukohtana olivat sen omat paikalliset H.264-ruudut. Upotetun aineiston HH3-residuaalienergia oli 2,73-kertainen kontrolliin nähden. Tämä on kiinnostava kehityskohde, ei vielä yleispätevä ennustemalli.

![PSNR kontrollikokeessa](psnr-control.webp)

![SSIM kontrollikokeessa](ssim-control.webp)

![Haar HH3 -residuaalienergia](haar-control.webp)

## Mitä emme tiedä?

Facebookin sisäinen käsittelyketju on tuntematon. Pohdin myös mahdollisuutta, että palvelu lisää näkymättömiä tunnisteita. Kontrollikokeen spektrit osoittivat samankaltaista neljän pikselin jaksollisuutta sekä upotetussa että salaamattomassa materiaalissa. Tämä sopii tavalliseen lohkopohjaiseen kuvankäsittelyyn. Aineisto ei osoita vesileimausta eikä sulje sitä pois.

![Residuaalien spektrivertailu](spectrum.webp)

![Keskimääräiset residuaalit](residual.webp)

Tutkimus koskee yhtä videoparia ja yhtä ruutua kustakin kohtauksesta. Palautukset tarkistettiin käsin. Tuloksista ei voi päätellä yleistä pakkauskestävyyttä tai tilastollista huomaamattomuutta.

## Divergentti ajattelu käytännössä

Tekoälyn tärkein hyöty ei tässä ollut vain nopeus. Se oli uusien sivupolkujen tutkimisen kustannuksen madaltuminen. Minä valitsin suunnan, toteutin kokeet ja tarkistin palautukset. Tekoäly auttoi kuvissa, kertomuksessa, skripteissä ja tulosten tulkinnassa. Kun mittaukset kumosivat oletuksen, muutimme tutkimussuuntaa.

Tekoäly ei korvaa empiiristä todellisuutta. Se voi kuitenkin auttaa kysymään kysymyksiä, joita emme muuten ehtisi edes esittää.

## Kokeile itse

- [Tutkimusvideot GitHubissa](https://github.com/ollavarma-create/cryptoleaf/releases/tag/research-video-2026-12-07)
- [Cryptoleaf GitHubissa](https://github.com/ollavarma-create/cryptoleaf)
- [Tekninen tutkimusraportti](https://github.com/ollavarma-create/cryptoleaf/blob/main/docs/VIDEO_ROBUSTNESS_STUDY.md)
- [Tutkimusskriptit ja mittaukset](https://github.com/ollavarma-create/cryptoleaf/tree/main/benchmarks/video_2026-12-07)

Videon alkuperäinen, paikallisesti renderöity versio (`Happy-Holidays-Stego.mp4`) soveltuu parhaiten koko 26-osaisen kertomuksen palauttamiseen. Facebookin 720p-versiosta palautui tässä kokeessa vain 12 lukua.

Käytä Cryptoleafin **Robust-tilaa** ja salasanaa **`Hope2027`**. Videosta poimittavien kuvien aikaleimat löytyvät teknisestä tutkimusraportista. Ladattujen tutkimusvideoiden eheyden voi varmistaa mukana toimitettujen SHA256-tarkistussummien avulla.

Salasana on tarkoituksellisesti julkinen, jotta kuka tahansa voi toistaa kokeen ja arvioida tutkimustuloksia itsenäisesti.

Hyvää tutkimusmatkaa kuvien väliseen maailmaan!

