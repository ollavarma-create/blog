---
title: Ripaus tassun taikaa – kun joulukortista tuli steganografian kenttäkoe
date: 2026-12-04
draft: false
translationkey: cryptoleaf-kerttu
description: Tekoälyllä luotu Kertun joulukortti, Cryptoleafilla piilotettu jouluruno ja yllättävä havainto steganografian kestävyydestä Facebookin ja WhatsAppin kuvankäsittelyssä.
tags:
- Cryptoleaf
- Steganografia
- DWT
- Tekoäly
- ChatGPT
- Joulu
- Facebook
- WhatsApp
- Projektit
- Teknologia
categories:
- engineering
- research
contentType: case-study
featured: false
status: active
---

## Kaikki alkoi joulukoristeesta

Tällä kertaa tarkoituksena ei ollut kehittää ohjelmistoa, tutkia algoritmeja tai suorittaa teknisiä testejä. Tarkoituksena oli yksinkertaisesti tehdä hieman erilainen joulukortti vuodelle 2026.

Meillä on punainen joulukynttelikkö, jonka lasikuvun sisällä on pieni jouluinen maailma. Joulupukki, kuuset, lahjapaketit ja valossa kimalteleva lumisade muodostavat yhdessä varsin tunnelmallisen kokonaisuuden.

Katsellessani koristetta sain ajatuksen: entä jos joulupukin tilalla olisikin Kerttu, 14-vuotias coton de Tuléar?

Otin joulukoristeesta muutaman valokuvan ja annoin ne ChatGPT:lle yhdessä Kertun valokuvan kanssa. Ajatuksena oli säilyttää alkuperäisen koristeen tunnelma ja muuttaa sen sisällä oleva maailma hieman satumaisemmaksi.

Ensimmäinen luonnos oli jo erittäin onnistunut. Kerttu istui joulupukin asussa kuusien ja lahjapakettien keskellä, lämpimän valaistuksen ja kimaltelevan lumen ympäröimänä.

## Ripaus tassun taikaa

Kuva tarvitsi vielä joulutervehdyksen. Perinteiset joulutervehdykset tuntuivat hieman liian tavanomaisilta, joten aloimme yhdessä tekoälyn kanssa riimitellä jotain persoonallisempaa.

Useiden vaihtoehtojen jälkeen päädyin seuraavaan:

*Ripaus tassun taikaa,  
rauhaa Joulun aikaan.*

Tervehdys lisättiin kuvaan kultaisella, juhlavalla kalligrafialla. Sen alle sijoitettiin pieni kultainen tassunjälki.

Lopputulos oli juuri sellainen kuin olin toivonut.

![Alkuperäinen PNG-kuva](alkuperainen.png)
*Suomenkielinen joulutervehdys ilman salattua viestiä. Koko 2,4 MiB.*

Myöhemmin teimme samasta aiheesta myös Kertun Facebook-sivulle leveän jouluisen kansikuvan sekä vaimoni pyynnöstä englanninkielisen version joulukortista.

![Englanninkielinen kuva](encrypted-english.png)
*Englanninkielinen kuva, joka sisältää salatun viestin. Koko 2.0 MiB.*

Mutta tarina ei päättynyt tähän.

## Joulukortin salaisuus

Olen kehittänyt Cryptoleaf-nimistä ohjelmistoa, jonka avulla kuviin voidaan piilottaa salattuja viestejä steganografian keinoin.

Steganografian ja salauksen välillä on olennainen ero. Salaus suojaa viestin sisältöä, kun taas steganografian tarkoituksena on kätkeä itse viestin olemassaolo.

Mieleeni tuli, että Kertun joulukortti voisi sisältää myös jotain sellaista, mitä paljaalla silmällä ei näe.

Miksi joulukortin tervehdyksen pitäisi rajoittua vain näkyvään tekstiin?

Kirjoitimme korttiin piilotettavaksi joulurunon, jonka yhtenä ajatuksena oli:

*Ei kaikki aarteet silmiin näy,  
ei rakkaus lahjapakettiin käy.*

Piilotin runon kuvaan Cryptoleafilla ja tallensin lopputuloksen JPEG-muodossa. Käytössä oli ilmeisesti ohjelmiston oletusarvoinen JPEG-laatuasetus 80.

![Kertun joulutervehdys JPEG-muodossa](kertun-joulutervehdys.jpg)
*Salattu joulutervehdys. Kuvan koko 413,1 KiB*

Kuvasta tuli huomattavasti alkuperäistä pienempi, mutta silmämääräisesti muutoksia oli vaikea havaita.

Salattu viesti oli luonnollisesti edelleen purettavissa Cryptoleafilla.

## Odottamaton kenttäkoe

Julkaisin joulukortin Kertun Facebook-sivulla, Kerttu Kiti.

Vaimoni latasi kuvan Facebookista puhelimeensa ja lähetti sen minulle WhatsAppilla.

![Facebookin ja WhatsApin kautta kulkenut kuva](kerttu-kiti-fb-whatsapp.jpg)

*Facebookin ja WhatsAppin kautta kulkenut, salatun viestin sisältävä kuva. Koko 172,8 KiB.*

Tämä tarkoitti sitä, että kuva oli kulkenut seuraavan käsittelyketjun läpi:

1. Tekoälyllä luotu alkuperäinen PNG-kuva.
2. Salatun joulurunon upottaminen Cryptoleafilla.
3. Tallentaminen JPEG-muodossa.
4. Julkaiseminen Facebookissa.
5. Kuvan lataaminen Facebookista puhelimeen.
6. Kuvan lähettäminen WhatsAppilla.
7. Vastaanotetun kuvan avaaminen Cryptoleafilla.

Kokeilin, voisiko salatun viestin edelleen purkaa.

Yllätyksekseni vastaus oli kyllä.

**Salattu jouluruno oli edelleen tallella.**

Tämä oli erityisen kiinnostavaa, koska yksi Cryptoleafin kehitystyön tavoitteista on ollut löytää menetelmiä, jotka kestävät sosiaalisen median suorittamaa kuvien uudelleenpakkaamista.

Tällä kertaa testi ei tapahtunut kontrolloidussa laboratorioympäristössä, vaan aivan tavallisessa sosiaalisen median käyttötilanteessa.

## Mitä kuvalle tapahtui?

Vertailimme kolmea kuvatiedostoa.

| Kuva | Resoluutio | Tiedostokoko |
|---|---|---:|
| Alkuperäinen PNG | 1122 × 1402 | 2 517 167 tavua |
| Cryptoleaf JPEG | 1024 × 1280 | 423 022 tavua |
| Facebook + WhatsApp | 1024 × 1280 | 176 926 tavua |

Cryptoleafilla käsitelty JPEG oli noin 83,2 prosenttia alkuperäistä PNG-tiedostoa pienempi.

Facebookin ja WhatsAppin kautta kulkemisen jälkeen tiedostokoko oli pienentynyt vielä 58,2 prosenttia Cryptoleafin tuottamasta JPEG-tiedostosta.

Lopullinen kuva oli tiedostokooltaan vain noin seitsemän prosenttia alkuperäisestä kuvasta.

Kokonaisuudessaan tiedostokoko pieneni lähes 93 prosenttia.

Tästä huolimatta salattu viesti säilyi purettavissa.

On kuitenkin huomattava, ettei PNG- ja JPEG-tiedostojen kokoero sellaisenaan kerro kuvainformaation häviämisestä. Tiedostomuodot käyttävät erilaisia pakkausmenetelmiä, ja myös kuvan resoluutio muuttui ensimmäisessä käsittelyvaiheessa.

## Kuvanlaadun mittaaminen

Pelkän silmämääräisen arvioinnin lisäksi vertailimme kuvia kahdella yleisesti käytetyllä kuvanlaadun mittarilla.

- **PSNR (Peak Signal-to-Noise Ratio)** kuvaa vertailtavien kuvien pikseliarvojen välisten virheiden suuruutta desibeleinä.
- **SSIM (Structural Similarity Index Measure)** arvioi kuvien rakenteellista samankaltaisuutta.

Mittauksia varten alkuperäinen PNG-kuva pienennettiin JPEG-kuvien resoluutioon Lanczos-algoritmilla.

Tulokset olivat seuraavat:

| Vertailu | PSNR | SSIM (RGB) |
|---|---:|---:|
| Alkuperäinen – Cryptoleaf | 33,57 dB | 0,89736 |
| Cryptoleaf – Facebook ja WhatsApp | 31,29 dB | 0,92091 |
| Alkuperäinen – lopullinen kuva | 30,31 dB | 0,86872 |


### Pikselierojen visualisointi

Vaikka alkuperäisen ja Cryptoleafilla käsitellyn kuvan välisiä eroja on vaikea havaita paljaalla silmällä, niitä voidaan havainnollistaa erotuskuvien avulla.

Alkuperäinen kuva skaalattiin ensin käsitellyn kuvan resoluutioon, minkä jälkeen kuvien RGB-värikanavien pikseliarvojen absoluuttiset erot laskettiin. Eroja vahvistettiin 10- ja 50-kertaisesti, jotta pienetkin muutokset saatiin näkyviin.

![Erotuskuva 10x](cryptoleaf_difference_10x.png)
*Alkuperäisen ja Cryptoleafilla käsitellyn kuvan pikselierot 10-kertaisesti vahvistettuina.*

![Erotuskuva 50x](cryptoleaf_difference_50x.png)
*Samojen kuvien pikselierot 50-kertaisesti vahvistettuina. Voimakas vahvistus tekee pienetkin pikselierot näkyviksi.*

Erotuskuvissa näkyy muutoksia eri puolilla kuvaa, niin tasaisilla väripinnoilla kuin yksityiskohtaisilla alueillakin.

On kuitenkin tärkeää huomata, etteivät erotuskuvat suoraan paljasta piilotetun viestin sijaintia. Niissä näkyvät yhdessä kuvan skaalaamisen, JPEG-pakkauksen ja steganografisen upotuksen aiheuttamat pikselimuutokset.

Steganografian aiheuttamien muutosten eristämiseksi tarvittaisiin lisäksi samoilla asetuksilla käsitelty vertailukuva, johon ei ole upotettu viestiä.

Tulokset osoittavat, että kuva muuttui käsittelyketjun aikana myös pikselitasolla. Kyseessä ei siis ollut pelkästään alkuperäisen tiedoston siirtäminen muuttumattomana palvelusta toiseen.

Tästä huolimatta piilotettu viesti säilyi.

Mittauksissa näkyvät yhdessä resoluution muuttamisen, JPEG-pakkauksen, steganografisen upotuksen ja sosiaalisen median kuvankäsittelyn vaikutukset.

Tuloksia ei siten voida sellaisenaan tulkita pelkästään Cryptoleafin upotusmenetelmän aiheuttamiksi kuvanlaadun muutoksiksi.

## Miksi tämä on kiinnostavaa?

Yksi digitaalisen steganografian haasteista on piilotetun informaation säilyminen silloin, kun kuvaa muokataan.

Erityisesti sosiaalisen median palvelut voivat muuttaa kuvien resoluutiota, pakata niitä uudelleen ja poistaa metatietoja.

Perinteiset yksinkertaiset pikselipohjaiset steganografiamenetelmät, kuten vähiten merkitsevien bittien eli LSB-bittien muokkaaminen, ovat usein herkkiä tällaiselle käsittelylle.

Cryptoleafin kehitystyössä olenkin tutkinut muun muassa diskreettiin aallokemuunnokseen eli DWT:hen perustuvia menetelmiä, joiden avulla pyritään parantamaan piilotetun informaation kestävyyttä.

Kertun joulukortin onnistunut matka Facebookin ja WhatsAppin kautta on lupaava käytännön havainto.

Yksittäinen onnistuminen ei tietenkään vielä todista menetelmän toimivuutta kaikilla kuvilla, pakkausasetuksilla tai sosiaalisen median alustoilla.

Se osoittaa kuitenkin, että ainakin tässä todellisessa käyttötilanteessa piilotettu ja salattu viesti kesti koko käsittelyketjun.

Tämä antaa hyvän lähtökohdan seuraaville järjestelmällisille testeille.

## Joulukortista tutkimusaineistoksi

Alun perin tarkoituksenani oli tehdä joulukortti.

Lopulta syntyi tekoälyn avulla toteutettu henkilökohtainen joulutervehdys, Cryptoleafin käytännön demonstraatio ja samalla uusi steganografian testikuva.

Jatkossa olisi kiinnostavaa tutkia esimerkiksi:

- JPEG-laatuasetusten 80–100 vaikutusta viestin kestävyyteen.
- Facebookin ja WhatsAppin erillisiä vaikutuksia kuvaan.
- Useiden peräkkäisten uudelleenpakkausten vaikutuksia.
- Piilotettavan viestin pituuden ja upotusvahvuuden merkitystä.
- Kuvan skaalaamisen ja rajaamisen vaikutuksia.

Joskus parhaat tekniset havainnot syntyvät silloin, kun niitä ei varsinaisesti edes etsitä.

Tässä tapauksessa tarvittiin vain joulukoriste, pieni koira, tekoäly, hieman ohjelmistokehitystä ja ripaus joulun taikaa.

---

*Kaikkea ei aina näe päällepäin. Joskus joulukorttikin kätkee sisälleen pienen salaisuuden.*

**Ripaus tassun taikaa,  
rauhaa Joulun aikaan.**

🐾 Kerttu, joulu 2026

### Löydätkö Kertun joulusalaisuuden?

Joulukortti sisältää muutakin kuin näkyvän joulutervehdyksen. Halutessasi voit kokeilla piilotetun viestin avaamista Cryptoleafilla.

**Vihje:** salasanana toimii etunimeni.

- [Cryptoleaf – epäilystä kokeelliseksi tutkimukseksi](https://ollavarma-create.github.io/blog/fi/posts/cryptoleaf-kehitys/)
- [Cryptoleaf – Windows- ja Linux-sovellus lähdekoodeineen](https://github.com/ollavarma-create/cryptoleaf)