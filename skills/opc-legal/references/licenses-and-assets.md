# Licences and asset rights

Use when: before shipping or publishing, the founder wants to know what open-source licences ask of the product, or whether the company may use its fonts, images, icons, audio, video, datasets, model files and AI-generated assets the way it does. Not for: contractor agreements, which are [contract review](./contract-review.md); registering a trademark or software copyright is in the market files.

## Inputs

- Dependency manifests and lockfiles, and how each part reaches users: hosted service only, downloadable app or binary, library, or installed at the customer.
- The asset list: each font, image, icon, audio, video, dataset or model file, with its source and licence or receipt.
- The AI tools used to make assets, and their terms on the date each asset was made.
- Ask if missing: how the product is distributed; where licences and receipts are kept; which assets carry the brand (logo, name, mascot).

## Steps

1. Inventory each component with its exact version and licence identifier from package metadata. Where metadata is missing, says "UNKNOWN" or names a custom licence, read the licence file shipped in the package.
2. Screen each component against its own licence text, not a family label. Record the licence and version; whether you modified it; whether users receive a copy (app, binary, download, on-premise, library) or only interact with it over a network; whether it ships a NOTICE file; and any duty to offer source. What to read in the common texts:
   - MIT and similar: the copyright and permission notice kept in copies or substantial portions;
   - Apache-2.0, redistribution section: a copy of the licence, notices on modified files, retained notices, and the attribution notices from any NOTICE file;
   - GPLv3: what counts as conveying a copy and what source must accompany it; its definitions say that interaction over a network with no copy transferred is not conveying;
   - AGPLv3, remote network interaction section: a modified version that supports remote interaction must offer its remote users the corresponding source; ask counsel whether your changes and deployment meet that condition;
   - LGPLv3, combined works section: a combined work may use other terms if the listed conditions are met; record how the library is linked and shipped;
   - MPL-2.0: source for the covered files when you distribute an executable; a larger work may use other terms;
   - no licence, non-commercial, "source-available" or custom terms: stop and ask counsel before shipping.
3. Datasets and model weights: record the licence or terms of each, whether commercial use is allowed, restrictions on use or on user numbers, attribution, whether weights may be redistributed, and any terms on outputs. Unclear terms go to counsel before launch.
4. Produce third-party notices for every distributed build and check that the app, installer or download actually contains them.
5. For each asset record: source, licence, permitted uses (web, app embedding, logo, print, paid advertising), attribution, and proof (pointer to the licence file or receipt). For fonts, check that the licence names each actual use: installed on a computer, embedded in a website, embedded in an app.
6. People and brands inside assets: record a release for any recognisable person, and why another company's logo or product may appear; unclear cases go to counsel.
7. AI-generated assets raise four separate questions; record each with its evidence:
   - tool terms: ownership and commercial use as they stood when the asset was made, compared with the terms that cover the intended use now;
   - inputs: reference images, uploaded material and prompts naming others' works, and the right to use each;
   - human contribution: what the founder selected, arranged or modified, kept as dated drafts;
   - registration: US Copyright Office guidance asks applicants to disclose AI-generated content and to exclude AI-generated material that is more than de minimis, case by case. Ask counsel what to disclose or exclude in each country where you would register.
   Infringement risk and any indemnity from the tool's provider are further questions for counsel. No output certifies that the company owns or may use an asset.
8. Gaps: draft the notices and the possible fixes (replace, licence, attribute, remove), each with an owner, the evidence needed and a status. Buying, removing or replacing is the founder's decision.

## Output

```markdown
## Licence and asset check · <release or date>
Distribution: <hosted | app | binary | library | on-premise>

### Components needing attention
| component | version | licence (section read) | modified? | copy delivered or remote only | NOTICE / source offer | question or draft fix | owner |
|---|---|---|---|---|---|---|---|

### Datasets and models
| item | licence or terms (date read) | commercial use | restrictions | redistribution | question |
|---|---|---|---|---|---|

### Asset register
| asset | source | licence / terms | permitted uses | attribution | proof (pointer) | gap → draft fix |
|---|---|---|---|---|---|---|

### AI-generated assets
| asset | tool terms at creation / now | inputs checked | human contribution (pointer) | registration question | brand-critical? |
|---|---|---|---|---|---|

### Questions for counsel
- <…>
```

Give it in the reply. If `.opc/` exists, offer to save it as `.opc/docs/opc-legal-<yyyymmdd>-licences.md` with pointers to licence files and receipts, never the receipts themselves, under the `.opc/` write rule in this skill's stop points: free name first, exact preview, the founder's yes, re-read just before writing.

## Checks before you present it

- Every component has a licence identified from metadata or its licence file, with the section read.
- Delivered copies and network-only use are recorded per component, not assumed for the whole product.
- Every asset has proof of the right to use it, or is listed as a gap.
- AI tool terms show the date read; no line says the company owns or may use an asset.

## Stop and hand off

- Buying licences and approving replacements are the founder's decisions; removing or swapping assets in production goes through a release in `opc-ops`.
- Unknown or custom licences, modified AGPL code in a hosted product, unclear dataset or model terms, and brand assets made mainly by AI: a lawyer before launch.

Sources: [Open Source Initiative: GNU Affero General Public License v3](https://opensource.org/license/agpl-v3) · [Open Source Initiative: GNU Lesser General Public License v3](https://opensource.org/license/lgpl-3-0) · [U.S. Copyright Office: registration guidance for works containing AI-generated material](https://www.copyright.gov/ai/ai_policy_guidance.pdf)
