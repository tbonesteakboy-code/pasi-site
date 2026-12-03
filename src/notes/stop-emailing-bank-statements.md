---
title: "Stop emailing bank statements: what a secure, logged alternative looks like"
dek: "An attachment is a copy you can't track or take back. A link can expire and keep a record."
description: "Bank statements, IDs and tax returns travel by plain email every day. Here is a safer pattern for law offices: expiring links, one-time codes, and a log of who opened the share and what they downloaded."
date: 2026-12-03
how: "DossierIQ's Clean Room does this: you pick the documents, set an expiry, and send; the recipient verifies with a one-time code; every access and download goes into the custody log. If you'd like to try it on a fictional matter, we're taking a small number of founding firms for a free pilot."
disclaimer: "General information, not legal advice or a statement that any method satisfies a professional obligation."
---
Bank statements, IDs and tax returns are among the most sensitive documents a law office handles. They also travel as plain email attachments every day.

## What's wrong with attachments

An attachment is a copy that can sit in several inboxes for years. It usually has no expiry and no reliable record of who opened it, and you can't take it back. If a family member forwards it, you won't know. If the wrong address was typed, you find out later.

## A safer pattern

A better pattern is simple: **send a link, not a file.**

- **The link expires.** After a set time it stops working, so a forgotten email isn't a standing copy.
- **The recipient proves who they are.** A one-time code goes to their email address, so a forwarded link alone isn't enough.
- **You control the copies.** You can limit how many times each file can be downloaded, and stamp each PDF with who it was provided to and when.
- **There's a record.** Every code check, file-list view and download is written to a log. Each entry is chained to the one before it, so the log is tamper-evident: an edit would show.

<figure class="post-figure">
  <div class="moment">
    <div class="card">
      <div class="acct"><b>Custody log</b><span>4 documents, expires Dec 9</span></div>
      <ol class="custody">
        <li><b>Share created</b><span>by J. Reyes (demo)</span><time>Dec 2, 9:02 AM</time></li>
        <li><b>Link emailed</b><span>by J. Reyes (demo)</span><time>Dec 2, 9:02 AM</time></li>
        <li><b>Code sent</b><span>from 203.0.113.24</span><time>Dec 2, 6:47 PM</time></li>
        <li><b>Recipient verified</b><span>from 203.0.113.24</span><time>Dec 2, 6:48 PM</time></li>
        <li><b>File list viewed</b><span>from 203.0.113.24</span><time>Dec 2, 6:48 PM</time></li>
        <li><b>Downloaded</b><span>from 203.0.113.24<br>2025 tax return, SHA-256 5f2c9a0e1b7d4c3a…, watermarked</span><time>Dec 2, 6:51 PM</time></li>
      </ol>
      <p class="card-note">Log intact: 6 events verified.</p>
    </div>
  </div>
  <figcaption>Illustration with fictional data: a Clean Room share's custody log in DossierIQ.</figcaption>
</figure>

None of this is magic. A recipient can still photograph a screen. A link is only as safe as the email address you send it to. What changes is that "we emailed it" becomes "we shared it, and here is who opened it and what they downloaded, and when."

## Habits, and your duty

Two habits matter as much as the tool:

1. **Never send login credentials through a share.** Passwords and security answers belong in a vault, not in a document package. (DossierIQ blocks documents marked as credentials from being shared at all.)
2. **Say what you're sending.** A short cover note that lists which document answers which request saves the recipient a phone call. DossierIQ drafts that note from the checklist and you edit it before it goes.

Pennsylvania lawyers must make reasonable efforts to prevent the inadvertent or unauthorized disclosure of, or unauthorized access to, information relating to a client's representation (Pa.R.P.C. 1.6(d)). The comment lists factors such as how sensitive the information is and the cost and difficulty of added safeguards. An expiring, logged link is an option that takes less effort than it sounds.

<p class="sources">Source: Pennsylvania Rules of Professional Conduct, Rule 1.6(d) and its comment (204 Pa. Code).</p>
