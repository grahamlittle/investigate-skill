# Study 329: run 2 against run 1

Run 1 folder read only after this run's report.html was built. Run 1 had 16 claims and could not open any PDF. Run 2 has 21 claims, with several of run 1's claims split or reworded, so some rows compare topics, not identical wording.

Run 2 totals: 13 Established, 3 Probable, 2 False, 1 Misleading, 1 Unsupported, 1 Unverifiable.

## Per claim topic

"PDF" means the change came from a document that run 2 read with `read_pdf` and run 1 could not. "Wording" means the claim was worded differently. "Other" is stated.

| Topic | Run 1 | Run 2 | Why it changed |
|---|---|---|---|
| The paper named which outcomes as primary | C2 Contested, Low (claim was "primary outcomes differed from the protocol") | C1 Established, High | PDF (paper's abstract and methods read in full on two hosts) and wording (run 1's claim mixed what the paper named with whether the significant results were in the protocol; run 2 split them) |
| Whether the outcomes reported as significant were in the protocol | C3 False, Medium | C2 False, Medium | Same verdict. Basis moved from the reanalysis's say-so to the sponsor's own study report (pages 15, 44, 50) and a partial read of the protocol scan. Confidence did not rise: the protocol was seen in part and the 1996 amendment and analysis plan were not read |
| Trial's own data on the protocol primaries | C4 Probable, Medium | C3 Established, High | PDF (study report p. 19 table, paper's Table 2, FDA review, all read) |
| Suicidal events coded as in the study report | C5 Probable, Medium ("appeared under different terms") | C4 Probable, Medium | Wording. Run 1 asked whether events appeared under different terms; run 2 asked whether the coding was the same. Reading the paper and study report showed the same term and the same 6/3/1 counts under it, but 5 against 7 suicide-related patients. Verdict word is the same; the content differs |
| Who wrote the first draft | C7 Probable, Medium | C5 Probable, Medium | No change. Still rests on one plaintiff-paid analysis. Draft I and the depositions were not read (host 403, no transcript copy found). Wave A rated it Contested because two listed authors testified differently |
| Internal 1998 documents on the results | C8 Probable, Medium | C21 Established, High | PDF (the 14 Oct 1998 memo, a 7-page scan on a DOJ exhibit, read as page pictures; study report read) and wording (run 2 named what the documents said) |
| 2004 New York settlement | C9 Probable, Medium ("without admitting wrongdoing") | C8 False, Medium ("GSK admitted wrongdoing") | Wording (reversed) and PDF (a vetter read the consent order and assurance from an archive copy as pictures; no clause quoted). Run 1 could not reach the instruments |
| 2012 plea and under-18 promotion | C10 Probable, Medium | C9 Established, High | PDF (the information, Count One, read in a 213-page bundle) |
| Journal article within the 2012 plea | Not a claim; fact line said DOJ summaries called it unadjudicated | C10 Probable, Medium | PDF. The information narrates the article inside Count One and GSK LLC admitted the crimes charged, but the charging paragraph does not name it. Run 1's search-summary reading of the DOJ pages does not match the information |
| UK 2003 advice against use under 18 | C11 Established, Medium | C15 Established, High | PDF (CSM message read in full as a PDF; Hansard read before). Confidence up on the extra reading |
| Reanalysis found no benefit | C12 Established, High | C12 Established, High | No change |
| Reanalysis found more harms | C13 Established, High | C13 Misleading, Medium | Wording and PDF. Run 2's claim said "more serious harms". Reading Tables 5 and 6 showed the serious-event counts are the same as the paper's (11, 5, 2) and only suicidal and all-event counts rose, with no statistical tests |
| Paper not retracted | C14 Established, Medium | C17 Established, Medium | No change |
| Authors disputed the reanalysis | C15 Established, High | C20 Established, Medium | Wording. Run 2 asked whether they maintained the paper was accurate, read the statement in full, and noted it is nine of 22 authors with a concession that the primaries missed |
| No body has published a finding about a named author | C16 Unsupported, Low (worded as "a body has published a finding") | C11 Unverifiable, Low (worded as "no body has") | Wording only. Same evidence: no finding found, no register queried. Run 2 added Brown's 2011 and 2012 letters, read as scans |
| Paper's tolerability statement "consistent with" the adverse events | C6 Contested, Medium | Not a claim | Dropped. Run 2's C13 and C4 cover the same ground in narrower terms |
| FDA review (2002) | In the timeline only; PDF unreadable | C14 Established, High | PDF (read on fda.gov, pages 1 to 23 and 29 to 31) |
| Two expressions of concern | A fact line, texts unread | C16 Established, Medium | Other. Index records (Europe PMC, Crossref, PubMed) read directly; still no notice text |
| D.C. court order | A fact line, order unread | C18 Established, High | PDF (order read in full, 14 pages) |
| GSK disputed the reanalysis | Not a claim | C19 Unsupported, Medium | New |

Overall line: run 1 said "Outcome reporting largely supported by the records read; authorship partly supported; motive not examined". Run 2 says "Efficacy reporting departs from the protocol; named authors' conduct not adjudicated". The run 1 label was weaker than its own notes, which said the primaries were not significant and the added outcomes were off-protocol. The change in run 2 comes from reading, not from new facts.

## What read_pdf did

All counts are from the hand-backs of 15 readers, 6 vetters and 3 judges. No call log exists, so totals are approximate.

**Key records read**
- The 2001 paper: full text, two hosts (study329.org and dcscience.net). Decided C1, C2, C4, C6, C7.
- Acute clinical study report, 528 pages with a text layer: pages 14 to 28, 41 to 55, 71 to 86, 94 to 110 and 121 to 124 read across readers. Decided C2, C3, C4, C21.
- 2015 BMJ reanalysis, copy on study329.org, 16 pages. Decided C12, C13.
- FDA clinical review, 37 pages, most read. Decided C14.
- 2012 plea bundle (plea, information, civil papers), 213 pages: Count One and the plea read, the rest searched. Decided C9, C10.
- 2004 New York complaint (18 pages), CSM message of June 2003, CSM report (pages and finds), EMA documents.
- D.C. order (14 pages), the authors' 2015 statement, the 2008 ghostwriting paper (17 pages), the plaintiff's NLM letter.
- Scans read as page pictures: the 1998 memo (7 pages), two Brown letters, and, by vetters, pages of the 2004 consent order and assurance.

**Key records not read, and why**
- Protocol appendix A (16.1 MB) and the 2025 retraction complaint (11.5 MB): over 4 MB. The tool's separate message for this worked.
- The protocol itself: a 39-page scan with no text layer. About a third of its pages were seen as pictures (three per call), so the 1996 amendment is unseen. `find` returned "cannot be searched".
- Draft I of the manuscript, the agency proposal, the deposition transcripts: no readable copy (host 403 or no copy located). Not a tool fault.
- Both expression-of-concern texts, the BMJ rapid responses and the 2016 authors' letter: publishers' sites refused (jaacap.org, sciencedirect.com, bmj.com).
- MHRA 2003 notice and 2008 report, the signed 2004 consent order on its issuing host: hosts returned 410, 405, 404 or nothing.
- GSK's 2015 statement at source: not found on any host.
- Reanalysis appendices (pairwise tables): not in the PDF read.

**find use.** About 40 `find` calls across nine documents (paper, study report, reanalysis, FDA review, plea bundle, CSM report and others). No verdict rests on a `find` alone. Two places where `find` supplied the absence: no "disclos" hit in the paper's 11 pages, which sits behind the note that the extracted text has no conflict-of-interest statement; and "Keller" not found in the plea bundle's text layer, which supports only that the information names no author, and that text layer is badly spaced OCR. In both, the part of the document was also read.

**Faults and awkwardness in the tool**
1. A scan cannot be searched and pictures are limited to three pages per call. Reading a 39-page scan took many calls and was still only partial. The tool is honest about it; a larger picture allowance or text recognition would help.
2. The plea bundle's text layer is OCR with broken spacing. Searches and quotes from it are unreliable; two readers said so and quoted from page images.
3. Output cuts part way through the last page at the character limit. Readers re-requested boundary pages, which cost calls.
4. Copies of PDFs on archive.org captures were readable by `read_pdf`, but the fetch tool cannot read archive.org HTML pages. A record held only as an archive HTML page stayed unreachable.
5. The in-memory copy ("Not downloaded again") worked: one reader reported a `find` served from memory. I cannot tell whether it is shared across agents.
6. The fetch tool cannot decode PDFs, so every PDF needed `read_pdf`, which is as designed.

**Faults and awkwardness in the reader, vetter and lead instructions**
1. One PDF counts as one page of a reader's budget. A 528-page report or a 213-page bundle used far more effort than one page; three readers still ran over budget by one to three pages and reports show 22 to 101 tool calls for single agents. The budget no longer limits effort.
2. "READ DEPTH: full text" was used for web pages read through a small model's extraction, which is a summary. The Established rule rests on reading, so the field should separate "full text as extracted" from "read in the original".
3. Vetting files are assigned by wave, but some vetted sources serve several waves. The wave B judge did not get the wave A vetter file in which a vetter had read the New York consent order, so wave B rated C8 Unsupported for lack of that evidence. The skill says to use blocks only for a wave's own sources, which hid a decisive block.
4. The claim split check flagged "between paroxetine and placebo" as compound. It needed `single: true`. Expected, but an easy false alarm.
5. Judges and the second pass return long outputs with their own attack and "missing" sections. Useful, but the lead must reconcile 21 claims across four long reports by hand, and the lead cannot open anything to settle a disagreement.
6. The pause for a contested event worked, but the go-ahead arrived through the session that started this one, quoting the operator.
