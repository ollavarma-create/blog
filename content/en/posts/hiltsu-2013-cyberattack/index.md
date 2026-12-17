---
title: "Did a Distant Relative Hack My Website? – Anatomy of a 2013 Cyberattack"
date: 2026-12-17
draft: false
translationKey: hiltsu-2013-cyberattack
description: "Reconstructing a thirteen-year-old security incident from 1.5 million HTTP log lines, contemporaneous emails and historical BGP data."
summary: "Reconstructing a thirteen-year-old security incident from 1.5 million HTTP log lines, contemporaneous emails and historical BGP data."
tags: [cybersecurity, digital-preservation, digital-sovereignty, joomla, forensic-analysis, bgp, genealogy, python]
categories: [engineering, history]
contentType: case-study
featured: false
status: active
---

*Digital archaeology, part II – what can old logs tell us when we learn to ask new questions?*

In 2010, through the Hiltunen DNA project, I was investigating paternal lineages and discussing with Russian and Polish researchers what Y-chromosome markers might reveal about the history of northern and eastern Europe. The historical lineages of Rurik and Gediminas also featured in those discussions. In December 2013, my old website, hiltsu.fi, was compromised. I remembered seeing Russian IP addresses in the logs even then.

When I recovered my archive in December 2026, a slightly absurd idea crossed my mind: could Putin be a distant relative who disliked my research?

This is a joke, not a claim of kinship or an accusation. I have no verified information about Putin's Y-DNA and have found no evidence of his involvement or that of the Russian state. Historical Y-STR similarities and hypotheses do not establish kinship with a particular historical person. The joke introduces a much more interesting question: **what actually happened, and what can we infer from the traces that survived?**

This article follows [Digital Archaeology – Bringing Hiltsu.fi Back on a Raspberry Pi](../hiltsuarchive-digital-archaeology/). That project recovered documents and databases. This time, we use the surviving material to produce new knowledge.

## 1. Web hosting in 2005: availability is not security

In June 2005, I asked Suncomet about its web hosting services. A surviving sales email dated 27 June 2005 reported four minutes of downtime that month, 99.99% reported availability and a 99.9% uptime guarantee. One overnight hacking attempt was mentioned among the interruptions. These were the provider's figures at the time, not my own measurements.

In retrospect, there is some irony here. A server may be highly available while serving the wrong party. Availability, integrity and confidentiality are distinct properties. Optimising availability does not in itself secure the application layer.

## 2. The early warning signs

On 25 January 2011, three Joomla administrator login files had disappeared. Suncomet reported receiving three similar reports involving Joomla installations and suggested either application malfunction or a vulnerability. I upgraded to Joomla 1.5.22 and restored the missing files. That evening I wrote:

> A rather peculiar case, as if some script had destroyed the login* files.

The repair worked. The cause was not established. The newest surviving Plesk backup is dated the next morning, 26 January 2011. The timing is intriguing, but I cannot establish that the incident prompted the backup.

On 25 July 2012, the earliest BOT for JCE user-agent found in this analysis appeared in the log. On 29 September 2012, I wrote an email explaining that the Joomla system had previously been hacked, file links could not be created and repairing the database appeared difficult. I also considered Facebook as an alternative:

> Precisely because of those update and hacking problems, it would be good to get the information somewhere people actually visit, and I thought Facebook might be such a place.

These observations do not establish a common attacker or even a common breach. They do document accumulating maintenance debt. [Joomla's version history](https://docs.joomla.org/Joomla_1.5_version_history) records the end of life of the 1.5 series in 2012. Its [November 2013 release announcement](https://www.joomla.org/announcements/release-news/joomla-3-2-0-stable-released.html) also describes unofficial security support continuing only until the end of 2012.

![Timeline from 2005 to 2026](11-timeline.svg)

*Figure 1. A timeline of contemporary correspondence and retrospective analysis. The problems in 2011, 2012 and 2013 have not been established as one continuous attack.*

## 3. Evidence and methodology

The original main log, `access_log.processed`, was 376,988,072 bytes and contained 1,519,638 lines from 30 December 2011 to 15 December 2013. A duplicate had the same SHA-256:

```text
7e9a28833532119cf9091ae3a5b5b94bd5094292301590836064eaa2e83f8e43
```

The same data was therefore not counted twice. Compressed dumps of three Joomla databases also survived from December 2013. No website file backup from the attack period or original malicious code has been found in the available archive. Older Plesk backups date from 2008–2011.

The analysis was conducted locally on Linux using AWK, grep, Python and historical RIPEstat routing queries. AI assisted in formulating questions, interpreting statistics and creating visualisations. From the Apache Combined Log Format-style records, we used:

- Source IP, timestamp, HTTP method and file path.
- HTTP response status and logged response size.
- User-Agent and Referer where available.

The main log lacks a reliable Host field, so not every request can be assigned to a particular subdomain. Referer is supplied by the client, not a verified destination. HTTP 200 does not demonstrate successful PHP execution. The POST bodies, actual HTTP response contents, raw 2013 mail logs and malicious code are unavailable. The published statistics are results computed locally by the owner; the figures reconstruct these aggregates, rather than representing a fresh independent analysis of the entire log.

## 4. The December 2013 traffic spike

![Daily HTTP request counts](01-traffic.svg)

*Figure 2. All requests in the main log, 1–15 December 2013. Dates use the recorded UTC+1 timestamps. The final day is partial.*

During the first week of December, daily HTTP traffic ranged from about 950 to 1,900 requests. On 8 December, it reached 4,643, up from 1,872 the previous day, an increase of approximately 148%. The daily maximum was 5,676 on 10 December.

Across the entire observation period, 3,323 requests had the BOT for JCE user-agent. The identifier alone does not establish successful exploitation. File-upload vulnerabilities in the JCE component were documented at the time, including [CVE-2011-5134](https://nvd.nist.gov/vuln/detail/CVE-2011-5134) and [CVE-2012-2902](https://nvd.nist.gov/vuln/detail/CVE-2012-2902). The former describes a double-extension file. The exact JCE version and exploitation prerequisites in my case have not been verified.

On 7–8 December, requests targeting JCE were followed by requests to suspiciously named PHP and PHP/GIF files. This makes JCE a strong candidate for the entry vector, but it does not establish a particular CVE or the precise mechanism of successful compromise.

## 5. Two suspicious PHP endpoints

Two paths stood out particularly clearly in the statistics:

| Path | Requests | Distinct source IPs |
|---|---:|---:|
| /images/stories/newsINSo.php | 898 | 96 |
| /images/stories/sslgBF4.php | 12,799 | 1,672 |
| Total | 13,697 | 1,719 |

![Daily traffic to the two PHP paths](02-endpoints.svg)

*Figure 3. The first path was observed on 7 December and the second on 8 December 2013. Traffic to the latter grew substantially.*

![Daily HTTP response status](03-status.svg)

*Figure 4. HTTP 200, 403 and 404 responses for the two paths. A status code alone does not establish file contents.*

On 12 December, sslgBF4.php alone received 3,177 requests, approximately 59.8% of the entire main log's traffic that day. I do not interpret the traffic spike by itself as a denial-of-service attack: the traffic profile and the provider's subsequent account suggest automated abuse of the service.

![Source IP overlap](04-overlap.svg)

*Figure 5. There were 49 shared source IPs, 47 seen only at the first path and 1,623 only at the second. IP addresses are not a count of attackers or devices.*

Of the shared addresses, 45 received HTTP 200 responses at both paths. For 44, the gap between the last HTTP 200 at the first path and the first HTTP 200 at the second was positive. The median positive gap was 44.1 hours. One address used both paths concurrently, resulting in a negative gap.

![Distribution of positive transition gaps](07-transition-gaps.svg)

*Figure 6. Positive gaps, n = 44. The distribution is conditional on the selected sample.*

The pattern is consistent with a partial transition from one path to the other, but the first path was active earlier in any case. The timing does not establish a central controller or that the same people changed tools.

## 6. A digital fingerprint – 554 bytes

All 13,697 requests consisted of 13,619 POST requests and 78 GET requests. Of the POST requests, 13,617 (99.985%) lacked a User-Agent. Two exceptions reported a Firefox 16-style identifier and received a 220-byte HTTP 200 response.

| Method and response | Requests |
|---|---:|
| POST 200, 554 bytes | 12,560 |
| GET 200, 221 bytes | 54 |
| POST 200, 579 bytes | 19 |
| POST 200, 220 bytes | 2 |
| POST 403 | 1,035 |
| GET 403 | 24 |
| POST 404 | 3 |

![Fingerprint of HTTP methods and response sizes](06-fingerprint.svg)

*Figure 7. Response profiles. A logarithmic scale also shows rare observations. In total: 12,635 HTTP 200 responses, 1,059 HTTP 403 responses and three HTTP 404 responses.*

When we searched the entire 1.5-million-line log for the combination POST, HTTP 200 and 554 bytes, we found 12,562 matches. Of those, 12,560 (99.984%) belonged to precisely these two paths. The two remaining requests were to /index.php from the same address in January 2012. Equal response sizes do not prove equal code, but in combination with timing, HTTP methods and usage patterns, they form a highly distinctive behavioural fingerprint.

![579-byte variants from five source addresses](08-variants.svg)

*Figure 8. The five source IPs that received 579-byte responses are de-identified as A–E. All also received ordinary 554-byte responses.*

The 25-byte difference might represent a standard error message, for example. Without the actual response contents, its meaning remains unknown. HTTP 200 is not synonymous with a successful malware command.

## 7. The four-hour rhythm

All GET requests to the two paths originated from a single source IP. There were 78 of them. After the first two individual checks, both paths were checked in pairs 38 times, mostly at intervals of about four hours and usually within zero to two seconds of one another. The checks continued after the HTTP 403 responses began.

![Cadence of automatic GET checks](05-monitor.svg)

*Figure 9. Each dot is one GET request. Green = HTTP 200, red = HTTP 403. Missing points are missing observations, not interpolated zero traffic.*

This strongly supports an automated availability-checking hypothesis. We do not know whether the monitoring belonged to an attacker, an independent service or another party. Nor do we know whether this was a command-and-control server. The data nevertheless distinguishes two behavioural roles: distributed usage involving almost exclusively POST requests, and regular GET checks from one address.

## 8. What does historical BGP tell us about the Russian connection?

I had already analysed the logs in 2013. In an email dated 15 December 2013, I found my observation that attempts to access the administrator directory had originated from addresses I interpreted as Russian. Historical BGP data made it possible to revisit that observation.

A lookup based on today's IP or ASN registry is not sufficient for events thirteen years in the past. Routes, prefixes and registration holders change. Our initial RIPEstat Routing Status queries returned empty origin fields even though covering routes appeared. We did not treat them as definitive evidence. Instead, we used the [RIPE RIS Routing History API](https://stat.ripe.net/docs/data-api/api-endpoints/routing-history.html) for 1–17 December 2013 with min_peers=1.

| Historical route | Origin AS | Selected IPs | RIS full-feed peers |
|---|---|---:|---:|
| 81.163.128.0/19 | AS47694 | 3 | 105 |
| 62.76.40.0/21 | AS48172 | 1 | 106 |
| 95.163.64.0/18 | AS12695 | 1 | 106 |
| 173.255.224.0/20 | AS8001 | 1 | 106 |

![Historical BGP routes](09-bgp.svg)

*Figure 10. These routes were visible in RIPE RIS data from 00:00 UTC on 7 December to 07:59:59 UTC on 16 December 2013. Peers must not be confused with attackers.*

AS47694's current name is Level-MSK; a [history based on RIPE transfer records](https://rirtracker.com/asn/47694/) documents a transfer from Didan Group in 2017. AS48172 appears as Oversun, RU in a [November 2014 RIPE routing report](https://www.ripe.net/ripe/mail/archives/routing-wg/2014-November/002883.html). AS12695's [current registration data](https://bgp.he.net/AS12695) associates it with Digital Network in Russia. A [2015 BGP report](https://www.mail-archive.com/apops%40apops.net/msg00304.html) identifies AS8001 with Net Access Corporation in the United States. The latter was the historical origin AS for the address making regular GET requests. These sources have different dates; not all operators' exact 2013 registration details have been independently confirmed.

The connection with Russian networks is therefore supported, but a route origin does not establish physical location, a user's nationality or state involvement. The six IPs were selected for their behaviour; they are not a random sample of all 1,719 addresses. We did not calculate the historical ASN or country distribution of the whole population.

## 9. What did the hosting provider know in 2013?

The decisive evidence emerged only from an old Gmail Takeout archive containing 1,469 emails dated 2013, 207 of them in December. A local search of decoded MIME content recovered the original technical support correspondence.

At 13:08 Finnish time on 15 December 2013, Suncomet's support team reported that the account's Joomla installations had been compromised, that substantial spam had been sent through the account and that attempts had been made to break into other systems. They suspected that Joomla installations had subsequently been deleted and permissions altered, and said that the permissions had been repaired.

In a reply at 15:03, the provider specified that its mail logs associated spam with sukuseura.hiltsu.fi and mentioned, among other things, the path /images/index.php on that subdomain, which they suspected contained malicious code. In my main log, only one exact match to that path was found, an HTTP 403 as part of a series of 30 rapid POST requests on 13 December 2013. Log coverage or separate subdomain logs may explain the discrepancy. We cannot reliably associate that observation with the same virtual host.

Another crucial detail was that the Joomla installation on the jobsearch subdomain operated with the hosting account's main user permissions, according to the provider. I had thought I had deleted the test installation long before. In their assessment, it offered a possible route to files and permissions across the hosting account. The account's main user does not mean the physical server's root user.

![Possible structure of the incident](12-architecture.svg)

*Figure 11. Account-wide permissions reported by the provider and hypotheses derived from HTTP logs. The exact relationship between all PHP paths and spam has not been demonstrated.*

The data does not establish whether the same actor was responsible for all observations. There were also separate RFI-style requests and probes of Joomla directories, for which the observed responses were 403. Using a biological analogy, a vulnerable website can become an ecological niche for opportunistic actors. That does not mean their relationships have been established in this case.

## 10. Six seconds and a decision that could not be undone

In the main log on 13 December 2013, HTTP 200 was observed at 00:48:56 (+0100), and HTTP 403 at 00:49:02 for a suspicious PHP path. In Finnish time, this was 01:48:56–01:49:02. The observations are six seconds apart. That is not a verified duration of a permission change or an administrative shutdown.

My 15 December email described apparently empty subdomains and backups and a Plesk Permission denied error. The provider reported repairing permissions. Therefore, our earlier hypothesis of an automatic provider shutdown is no longer an adequate explanation. We do not know who changed the permissions or when, and files being invisible is not proof of deletion.

I discussed the matter with the police and reported on 16 December 2013 that I would not proceed with a criminal complaint. This was my decision based on what was known at the time, not a verified attribution finding by the police.

I still tried to rebuild the site with WordPress. In a message on 17 December, I reported renewed hacking attempts immediately after installation. I had analysed the logs, added .htaccess blocks and tried Wireshark to investigate FTP problems. An automated security scan on 19 December reported grade F and a score of 22.50 for the hosting environment.

![Reported security scan findings](10-audit.svg)

*Figure 12. The scan reported three high, four medium and seventeen low-risk findings. Scanner observations are not independent proof of the attack mechanism.*

Suncomet offered a free migration to another server, completed on 8 January 2014. According to my message at the time, pages still took 30 seconds to a minute to load. That morning I wrote:

> I no longer have the energy to fight this.

I cancelled the hosting service, and Suncomet confirmed that the agreement would end on 22 March 2014. I also contacted the Finnish Communications Regulatory Authority that day about cancelling the domain. The decision to shut down hiltsu.fi was not an emotional reaction to a single failed login. It followed prolonged maintenance demands and unsuccessful recovery attempts.

I was extremely busy at the time and could not devote my spare time to fighting continuous attacks. I remember how disappointed people at the Hiltunen family association were with my decision. I had maintained their website voluntarily. A technical incident therefore became a community loss: the digital service was part of many people's activities, but its maintenance had effectively rested on one person.

## 11. What do we know, and what remains unknown?

| Question | Status of the evidence |
|---|---|
| Was the hosting account compromised? | Contemporaneous provider report based on logs |
| Were spam and attempted intrusions against other systems involved? | Provider report; raw mail logs unavailable |
| Was JCE the entry vector? | Strong log-based hypothesis; precise version and mechanism unresolved |
| Were the two suspicious PHP paths technically related? | Strong behavioural evidence, no original code |
| Were four-hour checks automated? | Very strong timing evidence; identity of monitor unknown |
| Who caused access to be denied on 13 December? | Unknown |
| What did the 554-byte response represent? | Unknown |
| Was genealogy or DNA the target? | No evidence |
| Was this state-sponsored? | No evidence |

The absence of malicious code, POST contents, complete virtual-host logs and outbound traffic logs limits attribution. It does not rule out compromise of personal information; the available sources simply cannot establish it. Not every IP address is necessarily malicious, nor does it represent a unique human being.

## 12. What can we learn in 2026?

The first lesson is account and application isolation. An obsolete, forgotten test installation must not share production-wide permissions. The second is to account for the maintenance lifecycle: the end of security support is a design concern, not merely a technical detail. The third is recoverability. Database backups do not replace file-system backups, and a tested, offline copy may be the only way back.

In 2012, I considered Facebook because maintaining a dynamic site was burdensome. In 2026, I publish with Hugo and Git. A static site removes the need to execute public-facing PHP or maintain an always-online application database. It does not remove all risks: version control accounts, dependencies, CI/CD and backups must still be secured. Owning the content does not make its hosting immune to outages.

Security cannot depend on a volunteer administrator having unlimited time. If a service is important to a community, the community also needs to understand its maintenance responsibilities, backups and exit plan.

In genetic genealogy, the past is reconstructed from traces left by mutations. In digital forensics, it is reconstructed from traces left by systems. Both require comparison material, competing hypotheses and the ability to distinguish observation from inference.

**In 2013, I lost a functioning website. In 2026, I understood much more clearly what had happened to it.** This was possible because I had preserved information whose future purpose I did not yet know.

## Evidence, sources and reproducibility

- Owner's private HTTP log `access_log.processed`, 30 December 2011–15 December 2013; SHA-256 above. Aggregated results of local AWK and Python analysis on 17 December 2026.
- Private email archive: Suncomet, 27 June 2005, 25 January 2011, 15–20 December 2013 and 8 January 2014; my own messages of 25 January 2011, 29 September 2012, 15–20 December 2013 and 8 January 2014. Quotations are short excerpts translated from Finnish; credentials, identifiers and other people's personal details are not published.
- RIPE NCC [Routing History](https://stat.ripe.net/docs/data-api/api-endpoints/routing-history.html) and [Routing Status](https://stat.ripe.net/docs/data-api/api-endpoints/routing-status.html). Queries: 81.163.128.0/19, 62.76.40.0/21, 95.163.64.0/18 and 173.255.224.0/20; 1–17 December 2013 UTC; min_peers=1; retrieved 17 December 2026.
- [Joomla 1.5 version history](https://docs.joomla.org/Joomla_1.5_version_history), [JCE CVE-2011-5134](https://nvd.nist.gov/vuln/detail/CVE-2011-5134), [JCE CVE-2012-2902](https://nvd.nist.gov/vuln/detail/CVE-2012-2902).
- [Aggregated figure data and generation code](https://github.com/ollavarma-create/blog/tree/main/tools/hiltsu-2013). Figures use the owner's locally computed results. Raw logs and original emails are not published.

See also: [Digital archaeology – the right to remember](../digital-archaeology-right-to-remember/) and [Information security in 2005 and the age of AI](../tietoturva-vuonna-2005/).
