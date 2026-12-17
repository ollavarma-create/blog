---
title: "Digital Archaeology – Bringing Hiltsu.fi Back on a Raspberry Pi"
date: 2026-12-17
draft: false
translationKey: hiltsuarchive-digital-archaeology
description: "Recovering old Plesk backups, Joomla articles and documents into a local SHA-256 and SQLite-based archive."
tags: [digital-sovereignty, raspberry-pi, linux, python, sqlite, backups, digital-preservation]
categories: [engineering]
contentType: case-study
featured: false
status: active
---

In 1985, I passed my general-class amateur radio examination. On my first attempt, I could not remember how to draw a transistor-based VFO circuit. More than four decades later, I found the certificate I had been looking for in a local web application – not in a government cloud service, but on my own Raspberry Pi.

The certificate had been digitised for my old Hiltsu.fi website and survived in its backups. Finding it was a concrete reminder that the value of digital information is not determined by the age of the software that once hosted it.

## When website maintenance ends

Hiltsu.fi was more than my personal website. It contained genealogy, material from the Hiltunen family association, genetic genealogy research and professional writings. The sites used Joomla, MySQL and a Plesk hosting environment.

A security breach in December 2013 was a central reason for shutting down the domain. As I recall, the hosting environment also struggled with the performance of a replacement WordPress website. I had no desire to spend my time continually fighting attacks. A WordPress database dump dated 17 December 2013 contains three published posts and nine pages, consistent with an unfinished experiment.

The attacker and motive have not been established in this project. Speculation about them is not a forensic finding.

## A backup is not the same as recovered information

An external drive contained ten Plesk backups from 2008–2011, totalling approximately 4.8 GiB. Most were extensionless nested MIME structures containing TAR archives, SQL dumps and Maildir messages, among other data.

Our initial Python MIME decoding attempt altered binary content. We replaced it with a byte-preserving extraction tool. Legacy filename encoding problems in TAR archives were addressed by retaining the original bytes in SQLite BLOB fields alongside readable paths.

Nine backups were indexed. One, created early on 31 March 2010, lacked the closing outer MIME boundary. A larger backup made later that morning could be processed. The incomplete backup was retained unchanged; any unique content it might contain remains unexamined.

## Databases without the legacy web server

The Joomla databases were restored into network-isolated MySQL containers. No legacy PHP code was executed. All article records from ten Joomla database snapshots were exported to JSON, including articles that had been moved to the trash.

| Site | Records | HTML contents | Normalised text contents |
|---|---:|---:|---:|
| Hiltsu.fi | 180 | 79 | 61 |
| Jobsearch | 86 | 43 | 43 |
| Genealogy | 36 | 14 | 13 |
| Family association | 96 | 60 | 48 |
| Total | 398 | 196 | 165 |

Only two article IDs had changes in normalised text across comparable snapshots. Both were welcome pages whose changes appeared consistent with routine maintenance. This does not rule out malicious changes to HTML, server files or user accounts.

## Content-addressable storage

The same file may appear in numerous backups. Instead of storing every copy again, we calculated SHA-256 digests. SQLite retains original paths and snapshot dates, while each unique byte sequence is stored only once.

![Content-addressable storage comparison](storage.svg)

| Metric | Result |
|---|---:|
| Historical file references | 218,603 |
| Unique content objects | 14,383 |
| Indexed file data before deduplication | 4.069 GiB |
| Content objects after deduplication | 1.357 GiB |
| Storage reduction | 66.66% |

All 14,383 objects passed SHA-256 verification on Fedora. We also successfully restored and verified 45 family association documents directly from the object store. The original backups were retained. The index does not fully preserve metadata such as ownership, permissions or symbolic links.

## HiltsuArchive 0.4

We built a local Python web interface using SQLite FTS5. Its search index contains 165 Joomla text contents, 57 email contents, 51 PDF documents and 41 text files. One email exceeding 16 MiB was excluded from full-text indexing, but its original content remains preserved.

The application supports file search, historical source references, article browsing, version comparison and original file retrieval. Legacy HTML is not executed as-is, and remote images are not loaded. Article contents from older SQL dumps have not all been normalised for search yet.

The application was deployed on a Raspberry Pi 4 as a systemd service. Both SQLite integrity checks returned `ok`, and the service was active and enabled at boot. It operates within a restricted local network without separate user authentication. This is a deliberate choice for my own environment, not a recommendation for public hosting: any local device able to reach the service can read the archive.

The unfinished WordPress experiment was retained as an SQL dump. The previously recovered WordPress blog and Pegasus Mail and Outlook archives remain in their separate working systems. Integration is not an end in itself.

## Information and technology are different things

Preserving a legacy publishing platform is not an end in itself. What matters is preserving information, provenance and historical context. Open formats, local processing, checksums and minimal dependencies help achieve that goal.

The website shut down in 2013 did not return to the internet in its original form. Instead, its contents gained a new, lighter life. And I got my amateur radio certificate back.
