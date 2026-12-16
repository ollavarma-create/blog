---
title: "The Right to Remember, the Right to Forget – The Paradox of Digital Self-Determination"
date: 2026-12-16T11:18:00+02:00
draft: false
featured: false
categories: ["society", "history"]
contentType: "essay"
status: "active"
translationKey: personal-data-retention
slug: right-to-remember-right-to-forget
description: "A personal data retention plan, LinkedIn exports, bank records and taxation: why digital autonomy requires both remembering and forgetting."
tags: ["archiving", "privacy", "digital-sovereignty", "LinkedIn", "data-retention", "legal-protection"]
---

*What should I keep, and what should I delete? This is a technical, financial, legal and philosophical question.*

## An annual review of personal data

Why am I examining old documents as the year draws to a close? My years in the corporate world left me with a habit known as a Document Retention Plan. Retention is more than backing up files. It means deliberately managing the information lifecycle: what to retain, why, for how long, and how to dispose of it.

In my previous essay, [When the bits survive but the information disappears](https://ollavarma-create.github.io/blog/fi/posts/kun-bitit-sailyvat-mutta-tieto-katoaa/), I examined the technical fragility of digital memory. This time the question is reversed. What if information survives when I want it to disappear, but becomes difficult to obtain when I need it?

Corporate retention policies respond to legal obligations, privacy and operational requirements. Evidence must not be destroyed to obstruct an investigation or legal proceeding. A *legal hold* suspends routine deletion when records are needed for a dispute or investigation. The underlying idea is useful for individuals too.

I have tried to clear out unnecessary information at least once a year. Experience has taught me, however, that a document's future value cannot always be inferred from its present usefulness.

## LinkedIn: almost eighteen years of digital history

I joined LinkedIn in June 2008. After leaving Facebook around 2020, I became more active on LinkedIn, believing a professional network would be more suitable for substantive discussion. My experience did not match that expectation.

From approximately 2023, I applied a personal Data Retention Plan to LinkedIn. I removed older posts when their visibility declined and tried to clear the previous year's posts and comments by the turn of the year. At the beginning of a new year, practically the only post on my profile was an announcement that I had completed this exercise. I wanted to start afresh. Social media was not intended to be my permanent personal archive.

In a personal document dated 28 November 2024, *LinkedIn comment deletion – what a frustrating experience!*, I recorded how difficult comment deletion was. I tried an older JavaScript solution and experimented with AutoKey and PyAutoGUI. Eventually I asked LinkedIn support to remove comments older than one month. The document records that no response had arrived by then. Deleting individual comments manually was time-consuming.

By 2025 I had decided to leave LinkedIn. On 20 February 2026, while browsing my comment history, I nevertheless found comments from years earlier visible again. I documented the situation with screenshots and a screen recording. One screenshot shows 14:02 and comments labelled approximately two years old.

I am not publishing the screenshots or recording because they contain other people's information. The original material is in my private archive. I submitted a complaint to the Finnish Data Protection Ombudsman. I am not presenting an adjudicated legal finding here.

My observation is that comments I understood to have deleted were visible again. The 2024 document records attempts at deletion, but does not establish that each comment visible in 2026 had previously been successfully deleted. Nor do we know whether the underlying mechanism was soft deletion, a synchronisation problem, caching, indexing or something else.

## What was in the LinkedIn export?

A basic export dated 20 February 2026 contained 42 original files, including ten HTML articles. The directory listing showed no separate file for ordinary feed posts, comments or support requests. Private messages were included, but I did not find the support request described above among them.

LinkedIn's [data download documentation](https://www.linkedin.com/help/linkedin/answer/a1339364/downloading-your-account-data?lang=en) describes data categories and export options. A basic export is not equivalent to a comprehensive GDPR access request. A missing file does not establish that its contents do not exist elsewhere in the service.

Rich_Media.csv is particularly interesting. It contains 130 distinct media URLs and dates referring to the original uploads, the oldest dating to 2018.

{{< figure src="/blog/images/personal-data-retention/media-en.svg" alt="Media records by upload year: 2018 25, 2019 20, 2020 45, 2021 0, 2022 1, 2023 0, 2024 0, 2025 33 and 2026 6" caption="Figure 1. The 130 entries in the Rich_Media.csv export dated 20 February 2026, by upload year. Not an inventory of all uploads or media currently stored on the servers." >}}

| Media type | Entries |
|---|---:|
| Photographs | 62 |
| Videos | 37 |
| Article cover images | 21 |
| Inline article images | 7 |
| Feed documents | 3 |
| Total | 130 |

Ninety entries are from 2018–2020. The URLs contain parameters that appear to indicate time-limited access. I have not tested them here. The existence of metadata does not establish that the underlying image or video is currently available. I also cannot establish the deletion date of every media resource.

In my experience, images were missing from the exported HTML articles. One article examined in detail, published on 19 February 2026, contained its text, CSS styles and original publication URL, but no images. An export alone therefore does not guarantee a complete publication archive. The presence of this article in the export is not evidence that a previously deleted article was recovered.

## The algorithmic self and residual memory

Ad_Targeting.csv contained one user record with 32 fields, 27 of them populated. There were 2,204 semicolon-separated skill labels and 147 interests. These are counts of list entries, not verified skills or independently measured interests.

| Example classification | Exported value |
|---|---|
| Age group | 25 to 34 |
| Seniority | Entry |
| Experience | 12+ years |

The age group was clearly incorrect. The seniority label did not match my understanding of my professional history. Inferences_about_you.csv contained five explicit inferences. Among other things, the service classified me as interested in technology media and as an active contributor influencing public opinion and public policy. The latter was an algorithmic classification, not a measurement of my social influence.

The files do not establish how each label originated or was derived. What happens to such classifications when their underlying posts or activity are deleted? I use *algorithmic residual memory* as a proposed term for the possibility of a computational memory persisting separately from the original activity. This is a conceptual proposal and a research question, not a demonstrated description of LinkedIn's internal deletion mechanisms.

A person's lived reality, the identity they choose to present online, and a system's computational representation need not coincide.

Another reason I wanted to leave LinkedIn was my experience that visibility did not favour substantive discussion. I have already explored this in [When an algorithm begins to regulate freedom of expression](https://ollavarma-create.github.io/blog/fi/posts/kun-algoritmi-saadella-sananvapautta-linkedin/) (Finnish), [Exploiting Human Psychology in Tech Design](https://ollavarma-create.github.io/blog/en/posts/exploiting-human-psychology-in-tech-design-past-lessons-and-the-ai-driven-future/) and [Going dark across the platform stack](https://ollavarma-create.github.io/blog/en/posts/going-dark-platform-stack/). Individual experiences of visibility do not establish the actual weights of a ranking algorithm.

## Medium and external dependencies

I also left Medium because I did not want readers to have to pay to read my writing. My archive includes an HTML article from 2024 associated with an export dated 26 January 2025. I observed that images associated with articles I had deleted were still visible through my exported material.

The original HTML image URLs and their present network availability have not been verified here. This observation does not establish that Medium retains all deleted images indefinitely. It raises a more general archival problem: a local HTML file may look like a complete document even though its images are retrieved from elsewhere. The user may not possess an independent copy of the complete material.

LinkedIn's [privacy policy](https://www.linkedin.com/legal/privacy-policy) states that closed-account information is generally deleted within 30 days, subject to exceptions. Account closure, deletion of a post, removal of media objects and deletion of inferred data are distinct operations. The current policy does not by itself establish how my historical deletion requests were handled.

## When information loses its context

My November 2024 document also discussed the exposure of professional networks and the risk that old comments might be used in a different context. I experienced interpretations of discussions intended to be scientific being communicated to former employers. I cannot establish the motives behind every contact.

Helen Nissenbaum's [Privacy as Contextual Integrity](https://digitalcommons.law.uw.edu/wlr/vol79/iss1/10/) (2004) offers a theoretical framework. Privacy is not merely secrecy: it concerns who receives information, in what context, and under which norms. The gradual expansion of the purposes for which information is used is often called *function creep*.

Article 5 of the GDPR addresses purpose limitation, minimisation, accuracy and storage limitation, among other principles. Articles 15, 16, 17 and 20 concern access, rectification, erasure and portability under specified conditions. Erasure is not unconditional: legal obligations or the need to establish, exercise or defend legal claims can justify retention. See the [General Data Protection Regulation](https://eur-lex.europa.eu/eli/reg/2016/679/oj).

{{< figure src="/blog/images/personal-data-retention/lifecycle-en.svg" alt="Conceptual comparison of the different lifecycles of user visibility, technical storage and evidential relevance" caption="Figure 2. Three information lifecycles. A conceptual illustration, not measured retention periods or a claim about a particular service's architecture." >}}

## Savings insurance: when the past must be proved

When my children were born, I took out savings insurance policies for them and contributed small amounts over the years. Later, their own employment income and inheritances from grandparents were also paid into these policies. Under their terms, the funds had to be withdrawn by age thirty.

When the policies were redeemed, my children paid capital income tax on their returns. The Finnish Tax Administration subsequently treated funds as gifts and imposed gift taxation as well. Our first appeal was unsuccessful. We had to request transaction receipts dating back more than ten years from the bank, at a cost. As I recall, each receipt older than two years attracted a separate service charge.

At a later stage, the children's income records were examined and our claim concerning their own money was accepted. Gift tax associated with contributions made during their childhood remained payable.

This is my account of a personal experience, not a legal precedent or a general rule about savings insurance taxation. I am not publishing the details of the contracts or decisions. The experience taught me that old receipts can be decisive in protecting one's rights.

## A bank is not a personal long-term archive

A bank's internal retention period, a customer's online access, the duration of free access and availability of individual payment receipts are separate matters.

| Finnish bank | Example of published statement policy |
|---|---|
| [Säästöpankki](https://www.saastopankki.fi/fi-fi/tilit-kortit-ja-maksaminen/tilit/kayttotili) | Current and previous calendar year free; retrieval and delivery of older statements charged. |
| [OP](https://www.op.fi/henkiloasiakkaat/paivittaiset/tilit/tilien-hoito) | Six previous years free; statements more than ten years old unavailable. |
| [Danske Bank](https://danskebank.fi/sinulle/asiakaspalvelu/tilit/tiliote?section=loytaminen) | Current and six previous years in the electronic archive. |

Policies differ between banks and can change. This comparison concerns bank statements, not the pricing or availability of every individual payment receipt. Säästöpankki's current guidance is consistent with my recollection of a two-year boundary, but does not establish the historical charges in my case.

Keep the original official bank PDF unchanged. Export transactions in CSV format as well where possible. CSV supports searching and analysis, but a transaction list may not substitute for an official statement. Retain significant individual receipts, contracts and decisions too.

## A tax reassessment deadline is not the maximum age of evidence

Under the Finnish Tax Administration's [guidance on receipts](https://www.vero.fi/henkiloasiakkaat/verokortti-ja-veroilmoitus/veroilmoitus_ja_verotuspaato/kuitit_ja_tosittee/), ordinary supporting receipts for an individual's tax return should generally be kept for three years after the end of the tax year. Records subject to record-keeping duties, including securities transactions, are subject to six-year retention ([securities reporting guidance](https://www.vero.fi/tietoa-verohallinnosta/yhteystiedot-ja-asiointi/lomakkeet/tayttoohjeet/9a-arvopapereiden-luovutusvoitot-ja--tappiot-t%C3%A4ytt%C3%B6ohje/)).

The usual deadline for an authority-initiated income tax reassessment is three years from the beginning of the year following the tax year. Special extended deadlines and a criminal-proceedings-related deadline also exist. See the [Tax Administration's reassessment guidance](https://www.vero.fi/syventavat-vero-ohjeet/ohje-hakusivu/49036/verotuksen-muuttaminen-viranomaisaloitteisesti4/). Different tax types and circumstances have different rules.

If a property acquired in 1996 is sold in a taxable transaction in 2026, the 1996 acquisition receipt may be necessary to establish the gain in 2026. There is no need to reopen the 1996 tax year. A renovation invoice from 2010 may likewise be relevant. It is prudent to retain acquisition and improvement records at least until disposal, the expiry of relevant tax deadlines and the resolution of any dispute.

### A share investor's acquisition cost

For ordinary Finnish book-entry securities accounts, the actual acquisition cost or deemed acquisition cost can significantly affect the taxable capital gain. Under [Tax Administration guidance](https://www.vero.fi/henkiloasiakkaat/omaisuus/sijoitukset/osakkeiden_myynt/), the deemed cost is 20% of the selling price for holdings of less than ten years and 40% for holdings of at least ten years. When using the deemed cost, the actual acquisition cost and transaction expenses are not separately deducted.

Example: an investor buys shares for €15,000 in 2004 and sells them for €20,000 in 2026.

| | Actual cost | Deemed cost |
|---|---:|---:|
| Selling price | €20,000 | €20,000 |
| Deduction | €15,000 | €8,000 |
| Taxable gain | €5,000 | €12,000 |
| Tax (30%) | €1,500 | €3,600 |

The difference is €2,100. The example assumes a 30% tax rate, no other capital income, deductions or transaction expenses, and an ordinary book-entry account rather than an equity savings account. In other cases the deemed cost can be more favourable. Keeping documentation preserves the ability to demonstrate actual cost, including when a sale produces a loss.

In addition to bank statements, I would retain trade confirmations, acquisition lot dates and expenses, securities transfer records, corporate actions and the tax values of inherited or gifted assets. A debit on a bank statement may not sufficiently identify the acquisition lot.

## A personal Data Retention Plan

I am not suggesting that all information should be kept forever. I propose a risk-based and event-based approach, with an explicit reason for keeping each category of information.

| Retention category | Practical recommendation |
|---|---|
| Long-term or permanent | Bank statements, significant receipts, insurance contracts, inheritance and gift tax decisions, ownership and education records. |
| Event-based | Acquisition lots, improvements and contracts: at least until the relevant later event and legal deadlines have passed. |
| Time-based | Ordinary tax receipts, purchase receipts and warranties according to actual need and applicable requirements. |
| Annual review | Email, personal projects, photographs, posts and cloud content. |
| Controlled deletion | Temporary files, unnecessary copies and obsolete information with no reason to retain it. |
| Hold | Ongoing disputes, administrative proceedings and legal claims. |

Permanent retention here is a personal risk-management recommendation rather than a general statutory requirement. Unnecessary records also increase security risk. Archives must be encrypted, backed up and tested for recoverability. Long-term access to encryption keys and instructions matters too.

## An annual personal data review

{{< figure src="/blog/images/personal-data-retention/review-en.svg" alt="Annual personal data review: inventory, export, classify, protect, test and delete selectively" caption="Figure 3. My proposed annual personal data review." >}}

- Download official bank statements, transaction records, investment and insurance documents.
- Collect tax decisions, significant receipts and acquisition records.
- Retrieve needed cloud data and make sure images and attachments open offline.
- Evaluate reasons to retain information, deadlines and any unresolved matters.
- Protect the records, maintain a separate backup and test restoration.
- Only then delete unnecessary data where no legal or other justified reason for retention exists.

Financial records occupy relatively little storage. At an illustrative 10 MB per year, an eighty-year archive would occupy about 800 MB, or 0.08% of a one-terabyte drive (decimal units). Actual sizes vary, and costs include maintenance, protection and backups.

## The right to remember and the right to forget

Deleting social media data and retaining financial evidence appear to be opposite goals. Yet they share the same foundation: I want to manage the lifecycle of my own information.

The privacy paradox is that I had to retain evidence of deletion attempts to demonstrate that, in my experience, deletion did not work as expected. My 2024 document, which I might have discarded as obsolete, acquired new evidential value in 2026.

Digital self-determination means to me the right and practical ability to remember, forget, know and prove. These are proposed conceptual dimensions, not a list of existing statutory rights.

A document's age does not tell us its value. Sometimes that value is realised decades after creation. At other times, unnecessary information outlives its original purpose.

We have outsourced part of our memory to institutions whose lifecycles and interests differ from ours. An annual personal data review is one way of reducing that dependency.

Next, I will examine old Pegasus Mail archives and Virtual PC disk images in practice. I make no claims yet about their recoverability.

## Evidence and limitations

- Personal archive: document on comment deletion dated 28 November 2024, LinkedIn screenshots and recording from 20 February 2026, and a basic export dated the same day. Media, advertising and inference records were analysed from local CSV files; counts describe that particular export.
- Visual evidence, identifiable CSV rows, signed URLs and family tax records are not published.
- The Medium observation and savings insurance case are personal accounts. Server-side state, fulfilment of every deletion request and any regulatory outcome have not been verified here.
- Linked service and tax guidance checked on 16 December 2026; practices may change. This essay is not individual tax or legal advice.
