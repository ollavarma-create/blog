// Regenerate the bilingual SVGs from de-identified aggregate results. No dependencies.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
const here=dirname(fileURLToPath(import.meta.url));
function generate(d,lang){
 const fi=lang==="fi", L=(a,b)=>fi?a:b, C={ink:"#182a3a",muted:"#52677a",blue:"#286b9c",light:"#eaf2f8",teal:"#147d70",red:"#b14b3e",gold:"#ac721e",gray:"#a0aab4",grid:"#d9e3eb",white:"#ffffff"};
 const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const n=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,fi?" ":" ");
 const t=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.size||20}" fill="${o.color||C.ink}" text-anchor="${o.anchor||"start"}" font-weight="${o.bold?700:400}">${esc(s)}</text>`;
 const rect=(x,y,w,h,fill,rx=0,stroke="none",dash="")=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${rx}" fill="${fill}" stroke="${stroke}"${dash?` stroke-dasharray="${dash}"`:""}/>`;
 const line=(x1,y1,x2,y2,stroke=C.grid,w=1,dash="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:""}/>`;
 const circle=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
 const frame=(title,sub,body,h=420,foot=L("Lähde: omistajan lokianalyysi, 17.12.2026","Source: owner's log analysis, 17 Dec 2026"))=>`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${h}" viewBox="0 0 900 ${h}" role="img" aria-labelledby="title desc" font-family="system-ui, DejaVu Sans, sans-serif"><title id="title">${esc(title)}</title><desc id="desc">${esc(sub+"; "+foot)}</desc>${rect(0,0,900,h,C.white,12,C.grid)}${rect(0,0,900,8,C.blue,3)}${t(36,47,title,{size:29,bold:true})}${t(36,77,sub,{size:17,color:C.muted})}${body}${line(36,h-43,864,h-43)}${t(36,h-19,foot,{size:15,color:C.muted})}</svg>\n`;
 const legend=(items,y=104)=>items.map(([label,col],i)=>{const x=76+i*250;return rect(x,y-14,18,18,col,3)+t(x+27,y,label,{size:17});}).join("");
 const series=(rows,keys,cols,max,step,labels,opts={})=>{
   const left=79,right=866,top=opts.top||132,bottom=opts.bottom||335,dx=(right-left)/rows.length,bw=dx*.68,sy=v=>bottom-v/max*(bottom-top);
   let a="";
   for(let v=0;v<=max;v+=step){const y=sy(v);a+=line(left,y,right,y)+t(left-11,y+6,n(v),{size:15,anchor:"end",color:C.muted});}
   rows.forEach((r,i)=>{let cum=0;const x=left+i*dx+(dx-bw)/2;keys.forEach((k,j)=>{const v=r[k];if(v){a+=rect(x,sy(cum+v),bw,sy(cum)-sy(cum+v),typeof cols[j]==="function"?cols[j](r):cols[j],1);cum+=v;}});a+=t(left+(i+.5)*dx,bottom+24,labels[i],{size:15,anchor:"middle",color:C.muted});});
   return a;
 };
 const barRows=(rows,max,opts={})=>{
   let a="", y=opts.y||124, step=opts.step||52, x=opts.x||310, w=opts.w||450;
   rows.forEach(([label,val,color],i)=>{let yy=y+i*step;a+=t(x-15,yy+22,label,{size:19,anchor:"end"})+rect(x,yy,w,30,C.light,4)+rect(x,yy,w*val/max,30,color||C.blue,4)+t(x+w+14,yy+22,n(val),{size:20,bold:true});});
   return a;
 };
 const F={};let a;
 F["01-traffic.svg"]=frame(L("Joulukuun HTTP-liikenne","December HTTP traffic"),L("Kaikki päälokin pyynnöt päivittäin · 1.–15.12.2013","All requests in the main log by day · 1–15 Dec 2013"),series(d.daily,["total"],[r=>r.day>=7&&r.day<=12?C.gold:C.blue],6000,1500,d.daily.map(r=>String(r.day)),{top:110,bottom:342})+t(450,382,L("Joulukuun päivä · 15.12. vain osittainen vuorokausi","Day of December · 15 Dec is a partial day"),{size:16,anchor:"middle",color:C.muted}),438);
 let ep=d.daily.slice(6).map(r=>({...r,news:r.news200+r.news403,ssl:r.ssl200+r.ssl403+r.ssl404}));
 F["02-endpoints.svg"]=frame(L("Kahden epäillyn PHP-palvelun elinkaari","Lifecycle of two suspicious PHP endpoints"),L("Kaikki näihin tiedostopolkuihin kohdistuneet pyynnöt","All requests to the two file paths"),legend([["newsINSo.php",C.gold],["sslgBF4.php",C.blue]])+series(ep,["news","ssl"],[C.gold,C.blue],3500,1000,ep.map(r=>String(r.day)))+t(450,379,L("Joulukuun päivä · n = 13 697","Day of December · n = 13,697"),{size:17,anchor:"middle",color:C.muted}),435);
 const st=ep.map(r=>({...r,ok:r.news200+r.ssl200,blocked:r.news403+r.ssl403,missing:r.ssl404}));
 F["03-status.svg"]=frame(L("HTTP-vastauskoodien muutos","Change in HTTP response status"),L("Kaksi epäiltyä PHP-polkua · 7.–15.12.2013","Two suspicious PHP paths · 7–15 Dec 2013"),legend([["200",C.teal],["403",C.red],["404",C.gray]])+series(st,["ok","blocked","missing"],[C.teal,C.red,C.gray],3500,1000,st.map(r=>String(r.day)))+t(450,380,L("13.12. havaitaan muutos; 15.12. kolme 404-vastausta","A change is observed on 13 Dec; three 404 responses on 15 Dec"),{size:16,anchor:"middle",color:C.muted}),435);
 a=rect(100,135,700,54,C.light,6)+rect(100,135,700*d.overlap.newsOnly/1719,54,C.gold,3)+rect(100+700*47/1719,135,700*49/1719,54,C.teal)+rect(100+700*96/1719,135,700*1623/1719,54,C.blue,3)+t(450,119,L("Yhteensä 1 719 erillistä IP-osoitetta","1,719 distinct IP addresses in total"),{anchor:"middle",bold:true,size:23});
 const ol=[[L("Vain newsINSo", "newsINSo only"),47,C.gold],[L("Molemmat", "Both"),49,C.teal],[L("Vain sslgBF4","sslgBF4 only"),1623,C.blue]];
 ol.forEach(([s,v,c],i)=>{const x=70+i*280;a+=rect(x,220,18,18,c,3)+t(x+27,234,s,{size:17})+t(x,277,n(v),{size:34,bold:true});});
 a+=t(450,330,L("newsINSo: 96 IP:tä  |  sslgBF4: 1 672 IP:tä","newsINSo: 96 IPs  |  sslgBF4: 1,672 IPs"),{anchor:"middle",size:18,color:C.muted});
 F["04-overlap.svg"]=frame(L("Lähdeosoitteiden päällekkäisyys","Source address overlap"),L("IP-osoite ei tarkoita yksittäistä laitetta tai henkilöä","An IP address is not an individual device or person"),a,390);
 a=legend([[L("HTTP 200","HTTP 200"),C.teal],[L("HTTP 403","HTTP 403"),C.red]],108);
 const xx=h=>100+h/24*740;
 for(let h=0;h<=24;h+=4){a+=line(xx(h),128,xx(h),365)+t(xx(h),390,String(h).padStart(2,"0"),{size:16,anchor:"middle",color:C.muted});}
 for(let day=8;day<=14;day++){let y=148+(day-8)*34;a+=t(82,y+6,fi?`${day}.12.`:`Dec ${day}`,{size:16,anchor:"end",color:C.muted})+line(100,y,840,y);}
 d.monitor.forEach(r=>{const [h,m,s]=r.time.split(":").map(Number),x=xx(h+m/60+s/3600),y=148+(r.day-8)*34,col=r.status===200?C.teal:C.red;a+=circle(x,y-5,4.7,col);if(r.requests===2)a+=circle(x,y+5,4.7,col);});
 a+=t(450,420,L("Lokikellon tunti (UTC+1) · piste = yksi GET-pyyntö","Log hour (UTC+1) · one dot = one GET request"),{size:17,anchor:"middle",color:C.muted});
 F["05-monitor.svg"]=frame(L("Neljän tunnin tarkistusrytmi","Four-hour checking cadence"),L("Yhden lähde-IP:n 78 GET-pyyntöä · molemmat PHP-polut","78 GET requests from one IP · both PHP paths"),a,478);
 const fingerprints=[["POST 200 · 554 B",12560,C.blue],["POST 403",1035,C.red],["GET 200 · 221 B",54,C.teal],["GET 403",24,C.red],["POST 200 · 579 B",19,C.gold],["POST 404",3,C.gray],["POST 200 · 220 B",2,C.gold]];
 a=t(36,112,L("Pyyntöjä (logaritminen asteikko)","Requests (logarithmic scale)"),{size:17,color:C.muted});
 const x0=315,x1=764;[1,10,100,1000,10000].forEach(v=>{const x=x0+Math.log10(v)/Math.log10(15000)*(x1-x0);a+=line(x,128,x,443)+t(x,466,n(v),{size:15,anchor:"middle",color:C.muted});});
 fingerprints.forEach(([s,v,col],i)=>{const y=138+i*44;a+=t(x0-15,y+20,s,{size:18,anchor:"end"})+rect(x0,y,Math.log10(v)/Math.log10(15000)*(x1-x0),27,col,3)+t(785,y+21,n(v),{size:19,bold:true});});
 F["06-fingerprint.svg"]=frame(L("Vastausten digitaalinen sormenjälki","Digital fingerprint of responses"),L("HTTP-metodi, tila ja vastauskoko · n = 13 697","HTTP method, status and response size · n = 13,697"),a,530);
 const gaps=d.positiveGaps.map((v,i)=>({v}));
 F["07-transition-gaps.svg"]=frame(L("Kahden PHP-polun välinen siirtymä","Transition between the two PHP paths"),L("44 positiivista aikaväliä · viimeisestä news-200:sta ensimmäiseen ssl-200:aan","44 positive gaps · from last news 200 to first ssl 200"),series(gaps,["v"],[C.blue],16,4,["0–24","24–48","48–72","72–96","96–120","120–144"],{top:112,bottom:310})+t(450,357,L("Tuntia · mediaani 44,1 h · 1 negatiivinen tapaus erikseen","Hours · median 44.1 h · 1 negative case excluded"),{anchor:"middle",size:18,color:C.muted}),414,L("Positiivisten välien jakauma; ei näyttöä keskitetystä ohjauksesta","Distribution of positive gaps; not evidence of central control"));
 a="";
 d.variants.forEach(([id,b,v,f],i)=>{const y=140+i*47;let xx=130;a+=t(88,y+23,id,{bold:true});[[b,C.blue],[v,C.gold],[f,C.gray]].forEach(([n,c])=>{if(n){a+=rect(xx,y,n*22,29,c,2)+t(xx+n*11,y+21,n,{size:16,color:c===C.gray?C.ink:C.white,anchor:"middle",bold:true});xx+=n*22;}});a+=t(815,y+23,b+v+f,{size:18,bold:true,anchor:"end"});});
 F["08-variants.svg"]=frame(L("579 tavun poikkeamat","579-byte response variants"),L("Viisi anonymisoitua lähdeosoitetta · kaikki saivat myös 554 B vastauksia","Five de-identified source addresses · all also received 554 B responses"),legend([["554 B",C.blue],["579 B",C.gold],["403",C.gray]])+a,421);
 a="";
 d.routes.forEach(([asn,prefix,peers,count],i)=>{const y=116+i*61;a+=t(35,y+21,asn,{size:20,bold:true})+t(35,y+42,prefix,{size:16,color:C.muted})+rect(300,y,450,33,C.light,4)+rect(300,y,450*peers/110,33,C.blue,4)+t(765,y+23,n(peers),{size:20,bold:true})+t(855,y+23,`${count} IP`,{anchor:"end",size:16,color:C.muted});});
 F["09-bgp.svg"]=frame(L("Historialliset BGP-reitit","Historical BGP routes"),L("Kuuden valitun IP-osoitteen verkot · 7.–16.12.2013","Networks of six selected IP addresses · 7–16 Dec 2013"),a,405,L("RIPE RIS routing-history · full-feed-vertaisreitittimiä, ei hyökkääjiä","RIPE RIS routing-history · full-feed peers, not attackers"));
 F["10-audit.svg"]=frame(L("Joulukuun 2013 tietoturva-auditointi","December 2013 security scan"),L("19.12.2013 · automaattisen auditoinnin raportoima tulos","19 Dec 2013 · reported automated scan result"),barRows([[L("Korkea","High"),3,C.red],[L("Keskitaso","Medium"),4,C.gold],[L("Matala","Low"),17,C.blue]],17,{x:260,w:480,y:117,step:58})+rect(70,305,760,50,C.light,5)+t(450,337,L("Raportoitu pistemäärä 22,50 · arvosana F","Reported score 22.50 · grade F"),{size:22,bold:true,anchor:"middle"}),414,L("Lähde: 20.12.2013 lähetetty sähköposti; löydöksiä ei varmennettu","Source: email sent 20 Dec 2013; findings not independently verified"));
 const events=fi?[["2005","Webhotellin valinta; käytettävyys keskiössä"],["25.–26.1.2011","Kirjautumistiedostot palautetaan; viimeinen säilynyt Plesk-kopio"],["29.9.2012","Sähköposti aiemmasta hakkeroinnista ja ylläpitovelasta"],["7.–12.12.2013","Epäilty haitallinen liikenne kasvaa"],["13.–15.12.2013","403-vastaukset; palveluntarjoajan tietomurtoselvitys"],["16.–20.12.2013","Tietokantavienti, WordPress-kokeilu, auditointi"],["8.1.2014","Palvelinsiirto ei auta; palvelun irtisanominen"],["17.12.2026","Arkistojen ja lokien jälkianalyysi"]]:[["2005","Selecting a host; availability in focus"],["25–26 Jan 2011","Login files restored; last surviving Plesk backup"],["29 Sep 2012","Email about earlier compromise and maintenance debt"],["7–12 Dec 2013","Suspicious traffic increases"],["13–15 Dec 2013","403 responses; provider's breach report"],["16–20 Dec 2013","Database exports, WordPress trial, security scan"],["8 Jan 2014","Migration fails to help; hosting cancelled"],["17 Dec 2026","Retrospective analysis of archives and logs"]];
 a=line(250,123,250,123+(events.length-1)*53,C.gray,3);
 events.forEach(([dt,desc],i)=>{const y=123+i*53,col=i===7?C.teal:i>=3&&i<=5?C.red:C.blue;a+=circle(250,y,8,col)+t(225,y+6,dt,{size:18,bold:true,anchor:"end"})+t(274,y+6,desc,{size:17});});
 F["11-timeline.svg"]=frame(L("Digitaalisen historian aikajana","Timeline of digital history"),L("Aikalaisdokumentit ja lokihavainnot · 2005–2026","Contemporaneous documents and log observations · 2005–2026"),a,570,L("Lähde: sähköpostiarkisto, varmuuskopiot ja HTTP-lokit","Source: email archive, backups and HTTP logs"));
 a="";
 const box=(x,y,w,h,lines,fill=C.light,stroke=C.blue,dashed=false)=>{a+=rect(x,y,w,h,fill,8,stroke,dashed?"6 4":"");lines.forEach((s,i)=>a+=t(x+w/2,y+26+i*23,s,{size:i===0?19:16,bold:i===0,anchor:"middle",color:i===0?C.ink:C.muted}));};
 box(230,110,440,64,[L("Jobsearch-testiasennus","Jobsearch test installation"),L("Mahdollinen sisäänpääsyreitti","Possible entry point")],"#fff5e3",C.gold,true);
 a+=line(450,174,450,200,C.gold,2,"6 4");
 box(120,200,660,85,[L("Yhteinen webhotellitili","Shared hosting account"),L("Tilin laajuiset oikeudet (palveluntarjoajan mukaan)","Account-wide permissions (provider report)"),"hiltsu.fi · sukuseura · suku · jobsearch"]);
 a+=line(450,285,450,310,C.gray,2)+line(220,310,680,310,C.gray,2)+line(220,310,220,330,C.gray,2)+line(680,310,680,330,C.gray,2);
 box(35,330,370,87,[L("Haitallinen käyttö","Abusive use"),L("Roskaposti ja muut murtautumisyritykset","Spam and attempts against other systems"),L("Palveluntarjoajan raportti","Provider report")],"#fef1ee",C.red);
 box(495,330,370,87,[L("HTTP-lokien profiilit","HTTP log profiles"),"newsINSo.php · sslgBF4.php",L("Yhteys roskapostiin avoin","Link to spam remains unknown")],C.light,C.blue,true);
 a+=line(450,285,450,451,C.gray,1.5,"5 5");
 box(205,451,490,65,[L("Tiedostojen oikeusongelmat ja katoaminen","Permission problems and missing files"),L("Tekijää ja tarkkaa mekanismia ei tiedetä","Actor and precise mechanism unknown")],"#fef1ee",C.red,true);
 F["12-architecture.svg"]=frame(L("Mahdollinen tapahtumien kokonaisrakenne","Possible structure of the incident"),L("Kaaviokuva · ei varmennettu hyökkäysketju","Conceptual diagram · not a verified attack chain"),a,570,L("Yhtenäinen kehys = raportoitu; katkoviiva = hypoteesi tai epävarmuus","Solid outline = reported; dashed = hypothesis or uncertainty"));
 return F;
}
const data=JSON.parse(readFileSync(resolve(here,'aggregates.json'),'utf8'));
for(const lang of ['fi','en']){
 const dir=resolve(here,'../../content',lang,'posts','hiltsu-2013-cyberattack');
 mkdirSync(dir,{recursive:true});
 for(const [name,svg] of Object.entries(generate(data,lang)))writeFileSync(resolve(dir,name),svg,'utf8');
}
