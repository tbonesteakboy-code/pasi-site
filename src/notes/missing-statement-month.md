---
title: "Why one missing statement month can sink a Medicaid application"
dek: "Folders of scanned files don't show you the gaps. A coverage view does."
description: "A Medicaid application asks you to account for five years of money. Here is how one missing statement month causes delays, and how offices can see gaps early."
date: 2026-12-03
how: "If your office handles Medicaid planning and would like to see this on a fictional family, we're taking a small number of founding firms for a free pilot."
disclaimer: "General information, not legal advice. Medicaid rules and county practice vary; check with the caseworker or an attorney for a specific case."
# Dec 2021 to Nov 2026, one letter a month: o on file, m missing, r to review, n not due (drawn, fictional data).
checking: "oooooooooooooommmoooooooooooooooooooooomooooooooooooorrooooo"
savings: "oooooooooooooooooooooooooooooooooooooooonnnnnnnnnnnnnnnnnnnn"
---
A Medicaid application for long-term care asks you to show where a client's money went. Pennsylvania reviews transfers made in the 60 months before the application, and the county office can ask for proof of assets over that period, so offices often gather up to five years of statements for every account. The caseworker decides what is needed for a given case.

## Why one month matters

Offices tell us the same story. The shoebox arrives. Someone scans it, renames the files, and makes a folder for each account. Weeks later a caseworker asks for a month that isn't there, and the family has to go looking again, now with a deadline running. If the county office asks for proof and it doesn't arrive, the application can be pended and, if the proof still isn't provided, denied. The notice says what is needed and by when, so read it for the date. Meanwhile everyone is chasing a single page.

The problem usually isn't scanning. It's that nobody can see, at a glance, which months of which account are still missing. A folder of files doesn't show gaps. You open them one by one, and statements rarely line up neatly. A printout can cover three months, a quarterly statement covers its quarter, and an account that was closed has no statements after its closing date, although you will usually still need the closing statement and a record of where the money went. How a caseworker counts them is the caseworker's decision, so ask.

## What a coverage view shows

Here is what a coverage view can do, and what DossierIQ's does. Picture sixty small boxes for each account, one per month. Each box is one of four things: on file, to review, missing, or not due. In DossierIQ, a statement that covers three months fills three boxes, and a closing statement means nothing is due after it for that account. That is how our view counts, not a rule from the county office. Now the paralegal sees the gaps on day one, grouped by account, instead of after the caseworker finds them.

<figure class="post-figure">
  <div class="moment" role="img" aria-label="Statement coverage for two fictional accounts over 60 months. Checking: 54 of 60 months on file, missing February to April 2023 and March 2025, two months to review. Savings: closed in March 2025, every month on file until then, nothing due after.">
    <div class="card" aria-hidden="true">
      <div class="acct"><b>Harrow Valley Bank checking …2281</b><span>54 of 60 months</span></div>
      <div class="strip strip-lg">{% for c in checking | months %}<i class="{{ c }}"></i>{% endfor %}</div>
      <div class="years years-dec"><span></span><span>2022</span><span>2023</span><span>2024</span><span>2025</span><span>2026</span></div>
      <p class="card-note">Missing Feb to Apr 2023 and Mar 2025. 2 months to review.</p>
      <div class="acct acct-gap"><b>Harrow Valley Bank savings …2290</b><span>40 of 40 months</span></div>
      <div class="strip strip-lg">{% for c in savings | months %}<i class="{{ c }}"></i>{% endfor %}</div>
      <p class="card-note">Closed Mar 2025. Nothing due after the closing statement.</p>
      <ul class="legend">
        <li><i></i>On file</li>
        <li><i class="r"></i>To review</li>
        <li><i class="m"></i>Missing</li>
        <li><i class="n"></i>Not due</li>
      </ul>
    </div>
  </div>
  <figcaption>Illustration with fictional data: two accounts as DossierIQ's statement coverage shows them.</figcaption>
</figure>

## Habits that help

A few habits help in any office, with or without software:

- **List the accounts first.** Banks, brokerages, retirement accounts, insurance. Get the account list before chasing statements, and note the last four digits so two accounts at one bank don't get mixed up.
- **Track months, not files.** The unit you owe the caseworker is a month per account. Track that, not a count of PDFs.
- **Work the oldest gaps first.** Older statements are the hardest to get, and banks may charge for them or take longer. Federal rules require banks to keep many deposit records for at least five years, so the oldest months of a five-year look-back are at the edge of what they must keep.
- **Ask the right person.** Who can request the records depends on whether the client has capacity and who holds authority: an agent under a power of attorney, a guardian of the estate, or, after death, the personal representative. Record that before you ask, and let the attorney decide which applies.
- **Check the matches.** An automatic match can be wrong. Have a person look before you rely on it, and set aside what doesn't fit.

That last point shaped how DossierIQ works. It reads each document and proposes where it fits. A clear match counts right away; a doubtful one, or a file the family sent in, waits as "to review" until your staff confirm it; and staff can set aside any match. Statement coverage is built from the documents in the matter, per account and per month, and it flags what's left. It doesn't decide eligibility and it isn't legal advice. It makes the gaps visible early.

<p class="sources">Sources: Pennsylvania DHS, "MA and payment of Long-Term Care" (the 60-month review); <a href="https://www.ecfr.gov/current/title-42/section-435.912">42 CFR 435.912</a> and <a href="https://www.ecfr.gov/current/title-42/section-435.952">42 CFR 435.952</a>; <a href="https://www.ecfr.gov/current/title-31/section-1010.430">31 CFR 1010.430</a> (bank record keeping).</p>
