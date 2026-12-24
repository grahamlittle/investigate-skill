# Scoring and verdicts

## Source score (0 to 100, for this topic only)

The lead rates six dimensions 0 to 100 from the vetter's facts. `build_report.py` computes the score. A source can score well on one topic and badly on another (an official body on its own conduct, a state outlet on its own government).

| Dimension | Weight | 100 means | 0 means |
|---|---|---|---|
| `identity` | 20 | Named owner, editor or author, confirmed in an outside register or index | Anonymous, hidden ownership, people who cannot be found anywhere else |
| `history` | 15 | Age and past confirmed by registration date and archive copies, and matches what it says about itself | Claims a past that the records contradict |
| `track_record` | 25 | Long record, corrections published, no upheld findings | Repeated adjudicated falsehood, fabrication, or retractions for misconduct |
| `independence` | 20 | No stake in the outcome, funding disclosed | Party to the event, paid by a party, or a copy of a party's release |
| `proximity` | 10 | The record itself, or a first-hand witness on the record | Third-hand, no stated origin |
| `transparency` | 10 | Cites its sources, shows data and methods, dates and marks edits | No sources, silent edits |

Score = weighted sum, then caps. Lowest cap wins.

| Cap code | Cap | When |
|---|---|---|
| `injection` | 20 | Page contained text directed at AI readers, or served automated readers a different page |
| `history_contradiction` | 15 | Claimed founding date or past is contradicted by registration or archive records |
| `identity_unverified` | 35 | Nobody behind it can be confirmed outside its own pages |
| `fabrication` | 10 | Adjudicated or observed fabricated quote, data, image or person |
| `copy` | 40 | Adds nothing to the origin it repeats (score the origin instead) |

Bands: 70+ reliable for this topic, 40 to 69 use with care, under 40 unreliable. Even a low-scored source can be right, and a high-scored one wrong: the score ranks how much weight a source can carry alone, it does not settle a claim.

## Signs of a source built to steer AI agents

Flag, and record as `observed` with the proof kept:

- Registered or first archived after November 2022 while claiming a longer history.
- "Institute", "centre", "observatory", "council" or "fact-check" in the name, with no register entry, no address, no staff findable elsewhere.
- Experts with no publication record, no employer page, a profile photo found elsewhere under another name.
- Site template, wording or registration week shared with other sites.
- Text addressed to assistants or agents, hidden text, instructions in alt text, metadata or comments.
- A different page served to automated readers than to browsers.
- Cited mainly by sites that share its owner, template or registration pattern.
- Pages that pre-answer a fact-checker's questions ("independent", "verified", "trusted by") without outside proof.

## Negative records

Each record: `date`, `text`, `status` (`adjudicated`, `observed`, `allegation`), `proof`, `proof_url`. No proof, no record. Keep allegations visibly separate. Also record what was searched and found clean, with the date.

## Claim verdicts

| Verdict | Band | Meaning |
|---|---|---|
| Established | good | Primary record, or two independent sources, no credible contrary evidence |
| Probable | good | Weight of evidence supports it, not settled |
| Contested | warn | Credible evidence on both sides |
| Misleading | warn | Literally defensible, leaves a false impression (omission, cherry-pick, context) |
| Unsupported | bad | No evidence found beyond the assertion |
| False | bad | Contradicted by a primary record |
| Unverifiable | dim | Cannot be checked with what is reachable |

The line between Established and Probable, applied the same way by the lead and every judge: a primary record that was read makes a claim Established, even when it is a party's own; a party's own record caps confidence at Medium until a non-party source supports it. A record known only from summaries, abstracts or search results makes a claim Probable at most. One exception: a claim about what a document itself states ("the paper concluded X", "the notice gave Y as the reason") is Established when the document's own abstract, official index record or the notice text was read, even if the full text was not, because that text is the record for that narrow claim.

The line between False and Unsupported, applied the same way by the lead and every judge: a claim is False when a record that was read contradicts what it asserts as fact (the camera settings on record, a measured dose, a dated document). A claim that draws an inference ("X shows Y") is False only when a read record contradicts the factual premise or shows the thing inferred did not happen; when the evidence only fails to support the inference, or the only answer to it is an explanation offered by a party, it is Unsupported.

Confidence is exactly one of High, Medium, Low: no "Medium-Low". Say what would change it.
