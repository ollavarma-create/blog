---
title: Digital Archaeology – The Right to Remember, 22 Years Later
date: '2026-12-16'
summary: 'A practical case study of old email archives and virtual disks: Pegasus,
  MBOX, Lotus Notes, Outlook and digital self-determination.'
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

Today, 16 December 2026, I opened email from 2004. I did not log into an old mail service, restore a domain or ask a service provider for permission. I unpacked an old Pegasus Mail archive and launched the program.

This article continues my essay [The Right to Remember, the Right to Forget](https://ollavarma-create.github.io/blog/fi/posts/oikeus-muistaa-oikeus-unohtaa/) (in Finnish). That essay explored digital self-determination. This time I wanted to test what it means in practice: how much of my digital history can I still read after its original technological environment has changed?

## Pegasus Mail: 22 years of email history

My old Pegasus Mail 4.4 installation initially failed to find a user. The solution was surprisingly simple: I renamed `PMAIL.CFG` in the program directory to `old-PMAIL.CFG` and restarted the application. Pegasus generated a new configuration. The old file was 1,024 bytes and the new one 512 bytes; the size difference alone does not establish how their contents differ.

![Old configuration file](old-config.webp)

![Initial launch](first-start.webp)

![User not found](missing-user.webp)

![New settings](new-settings.webp)

![Restart](restart.webp)

The old user directories and messages became accessible again. I could read email from 2004 and open the attachments I tested. Always work on a copy of the original archive when experimenting like this.

![Pegasus Mail users](users.png)

![Email dating back to 2004](mail-2004.png)

![An attachment tested successfully](attachments.webp)

The messages contain fragments of technology history and potentially jokes that are no longer available online. This is one of the most amusing aspects of the experiment. Email jokes were a form of digital folklore: their circulation did not require a recommendation algorithm or a like counter.

## MBOX: when even a mail client is unnecessary

I also had an MBOX export from Pegasus. Windows Notepad opened it. The screenshot shows a message sent using Lotus Notes in 2005, preserved in another mail client's archive. A `Sent.mbox` export from Horde also opened in Notepad; the screenshot contains a message sent using SquirrelMail in 2009.

![Pegasus MBOX export in a text editor](pegasus-mbox.png)

![Horde MBOX export in a text editor](horde-mbox.png)

MBOX is a text-based container for email messages, with several variants. Headers and text may be readable directly. Quoted-printable encoding, character sets and MIME attachments still require proper interpretation. Notepad itself does not restore attachments, and an MBOX export may not preserve every application-specific metadata field.

## Lotus Notes: the file survives, but the key is inaccessible

Lotus Notes 9 opened unencrypted NSF databases from Lotus Notes 7.0.3, including an archive containing calendar data. My encrypted mail database, larger than one gigabyte, did not open: I could not remember the password for the original user ID.

I also approached the NSF format through reverse engineering. In my experimental OpenNSF project I studied physical records, field descriptors, LMBCS character encoding and timestamps. A physical scan of an ODS 43 archive identified 280 document candidates even though normal enumeration returned no user documents. In an A/B experiment, an experimental rule for handling `$SealData` descriptors increased recognised forms from 143 to 203. A separate quality report found plausible start timestamps for 192 of 199 calendar candidates. These findings do not establish that the records are unique, live or intact: some may be stale or deleted. Field alignment and timezone interpretation remained uncertain.

The reverse engineering had progressed quite far before I discovered that the wheel had already been invented: [Sherlock NSF Parser](https://github.com/Sherlock-Forensics/sherlock-nsf-parser), a Rust-based solution addressing the same problem. I used it in my research and will not continue developing a parallel reader. Understanding the structure is not the same as decrypting the content, however. The necessary keys remained inaccessible.

This is not an argument against encryption. Encryption also protects privacy and the right to forget. Long-term key management is part of preservation: a surviving encrypted file alone does not guarantee its owner's access to the contents.

## Outlook: when Windows suggests a 3D printer

Next I tried an Outlook PST archive of approximately 166 megabytes. Windows 11 did not suggest an application with which I could open it. Its suggestions included Firefox, Notepad and even Ultimaker Cura. Three-dimensional printing of email would certainly be a novel archival technique, but I merely wanted to read my messages.

![Windows application suggestions for PST](pst-open.webp)

![Unsuccessful Notepad test](pst-notepad.webp)

This does not establish that PST readers are unavailable for Windows. It describes the suggestions in my tested Windows environment. I switched to Fedora and used libpst's `readpst` tool:

```bash
sudo dnf install libpst
mkdir -p outlook-export
readpst -r -o outlook-export archive.pst
find outlook-export -type f -name mbox -exec grep -aHc '^From ' {} \;
```

The tool opened the indexes and recognised the original Finnish folder hierarchy. It produced two MBOX files whose message text could be read with ordinary tools.

| Folder | Size (`du -h`) | MBOX separator lines |
|---|---:|---:|
| Sent (Lähetetyt) | 142 MiB | 54 |
| Deleted (Poistetut) | 4.4 MiB | 99 |
| Total | approximately 147 MiB (entire export directory) | 153 |

`readpst` reported 55 processed items in the Sent folder, whereas the separator-line count was 54. The discrepancy was not resolved. Other items were skipped; the ratio of file sizes is not a recovery percentage. Complete message and attachment integrity was not verified.

The particularly ironic detail is that the first message in the Deleted folder was from Microsoft's Outlook team in August 2008. A message from Microsoft, stored in Microsoft's own format, became readable again on Linux with an open-source tool. Microsoft has published the [technical specification for PST](https://learn.microsoft.com/en-us/openspecs/office_file_formats/ms-pst/), which is valuable for long-term preservation.

![Three paths to MBOX](mbox-paths.png)

## Virtual disks: a whole computer as a time capsule

My archive also contained virtual disks from old PCs. Windows 11 could read the contents of a Windows 98 games disk and a Windows Vista disk image. The games material was dated 1 August 2009; Vista contained timestamps from 2006–2007. Many outer archive files were dated 2014, but the reason for those timestamps has not been verified.

![Windows 98 games material](win98.webp)

![Contents of the Vista virtual disk](vista.webp)

![Virtual disk in Windows Disk Management](disk.webp)

In 2024 I had already documented running old Windows 98 and XP environments in VirtualBox, alongside moving a Windows 10 UEFI/GRUB installation into a virtual machine: [Moving a Windows 10 UEFI/GRUB Installation to VirtualBox](https://ollavarma-create.github.io/blog/en/posts/moving-a-windows-10-uefi-grub-installation-to-virtualbox-on-linux-mint-wilma/). In 2026 I tested file access, not booting those operating systems again. Old systems should be booted only from working copies and isolated from the network.

![Timeline of the experiments](timeline.png)

## What do the experiments establish?

| Material | Method | Observation |
|---|---|---|
| Pegasus | Regenerate PMAIL.CFG | Messages and tested attachments readable |
| Pegasus and Horde MBOX | Notepad | Text readable |
| Unencrypted NSF | Notes 9 | Databases opened |
| Encrypted NSF | Notes 9 and structural research | Contents inaccessible |
| Outlook PST | Windows app suggestions | No suitable reader suggested |
| Outlook PST | Fedora / readpst | MBOX export and text reading succeeded |
| Old virtual disks | Windows 11 | Tested filesystems readable |

![Dependencies affecting archival accessibility](dependencies.png)

This is a case study using my own material, not a representative software benchmark. Physical preservation, structural interpretation, reading content and restoring original functionality are distinct achievements. A virtual disk preserves more context than a text export but also requires more technology. A simple format reduces dependencies but does not replace encryption, integrity checks or backups.

## The latent value of information

In 2004 I could not know which email would be interesting in 2026. The value of preservation does not always arise at the moment of archiving. Time can turn an ordinary customer notice into a document of technological history, or a joke into a trace of vanished online culture. I call this the latent value of information: the possibility that material acquires a significance we cannot yet anticipate.

The internet is not a complete collective memory. What the web has forgotten may still live in someone's local archive. Conversely, the right to remember does not imply a right to publish other people's private correspondence. The screenshots have been anonymised; the archives themselves remain private.

## Practical preservation principles

- Preserve the original archive unchanged and conduct experiments on copies.
- Also export important material into documented formats readable with independent tools, such as MBOX or EML.
- Preserve the necessary encryption keys and recovery methods securely, separately from the data.
- Keep multiple backups on different storage media and verify integrity using checksums such as SHA-256.
- Test recovery periodically, including attachments, character sets and metadata.
- Preserve whole environments where appropriate, but avoid unnecessarily connecting obsolete systems to networks.

In 2048 we may attempt to open today's AI conversations just as I now open old email. What matters then will not be how sophisticated the interface was in 2026, but what data we managed to preserve and whether we can still interpret it.

**The commercial lifespan of a software product should not determine the lifespan of a person's memory.** The right to remember is also the right to decide, in the future, what mattered in the past.

## Technical references

- [RFC 4155: The application/mbox Media Type](https://www.rfc-editor.org/rfc/rfc4155)
- [Microsoft MS-PST specification](https://learn.microsoft.com/en-us/openspecs/office_file_formats/ms-pst/)
- [Fedora libpst](https://packages.fedoraproject.org/pkgs/libpst/libpst/)
- [Sherlock NSF Parser](https://github.com/Sherlock-Forensics/sherlock-nsf-parser)
- [Pegasus Mail](https://www.pmail.com/)
