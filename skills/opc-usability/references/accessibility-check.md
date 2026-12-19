# Accessibility check

Use when: the founder wants a practical first-pass accessibility review of core product screens (signup, checkout, main workspace) to catch high-impact barriers early. Not for: certifying legal or full WCAG conformance, which requires comprehensive manual and assistive-technology evaluation by a qualified specialist.

## Inputs

- Target URL(s), source code or screens, browser/OS environment, viewport size, and the core user journey to check.
- Ask only if missing, at most three questions: which critical screens or journeys matter most right now, can you test live in a browser (keyboard, zoom, reflow) or only inspect source code or screenshots, and do any customers or procurement questionnaires cite a specific standard (e.g., WCAG 2.2 AA). Then proceed on stated assumptions.

## Steps

1. **State the scope and honest limits upfront**: a first pass catches common high-impact barriers quickly, but passing it does not prove a site is accessible or WCAG-conformant; code inspection and automated scans alone also miss major barriers.
2. **Screen seizure-risk flashing before live exposure (WCAG 2.3.1 — separate from moving content WCAG 2.2.2)**:
   - Never offer a pause button as proof that flashing content is safe — a pause control can be too late to prevent a seizure.
   - If suspected rapid flashing is present, flag it before participant exposure, do not replay it repeatedly to inspect by eye, and refer for tool-based threshold evaluation (<=3 flashes per second or below general/red flash thresholds per [WCAG 2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)) or immediate removal. Mark `untested` until frequency and applicable general/red thresholds are checked.
   - Separately check moving, blinking, scrolling or auto-updating content lasting >5 seconds for pause, stop or hide controls (WCAG 2.2.2).
3. **Run live checks (or label source-only readings `code` and live-only items `untested`) and record evidence for every check**:
   - **Keyboard access & focus**: test `Tab` and `Shift+Tab` between controls/groups and arrow keys within composite widgets (menus, tabs, radio groups, listboxes — per [W3C ARIA APG Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)), plus keyboard activation (`Enter`/`Space`), modal/drawer `Esc` dismissal, visible focus indicator, no keyboard traps, and focus return after closing modals/drawers. Record exact key sequence, actual result and affected users per screen.
   - **Sign-in and sticky UI (WCAG 2.2)**: verify paste and password managers work in password and code fields with no cognitive-puzzle-only test unless an alternative exists (3.3.8). Confirm a focused control is never entirely hidden by sticky headers, footers or banners (2.4.11). Check small pointer targets meet the 24 × 24 CSS px size or spacing rule, noting exceptions (2.5.8).
   - **Forms, labels & errors**: verify visible programmatic labels (not placeholders alone), clear required markers, and field validation errors linked cleanly to focus/error summary.
   - **Color contrast & non-color cues**: measure foreground/background pairs against WCAG 2.2 thresholds (separating text 1.4.3 from non-text/UI controls 1.4.11), log exact color pair, measured ratio, criterion and result, and verify status/errors do not rely on color alone.
   - **Resize and reflow separately**: test text resize up to 200% (1.4.4) separately from reflow at 320 CSS px width for vertically scrolling content — for example, a 1280 CSS px viewport at 400% zoom per [WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) — noting 2D-content exceptions or `untested`.
   - **Structure, titles & media alternatives**: verify unique descriptive `<title>`, logical semantic heading nesting (no arbitrary heading-level ceiling), meaningful `alt` text on informative images (`alt=""` on decorative), and captions/transcripts for video/audio.
4. **Log all checks executed, defects and explicitly untested areas**: keep a verifiable record of checks that passed alongside defects and every untested area (e.g., screen readers, voice control, mobile assistive tech, third-party iframes).

## Output

```markdown
## First-pass accessibility review (redacted) — <product / screens> (<date>)
- Scope: <URLs/screens> · Environment: <browser/OS, viewport, or code-only>
- Honest status: preliminary first pass only — not a WCAG or legal conformance certification.

### Checks executed (verifiable evidence for `pass`, `fail`, `code` and `untested`)
| Screen / element | Check area (`keyboard` / `auth-sticky-target` / `flash 2.3.1` / `motion 2.2.2` / `labels` / `contrast` / `resize 200%` / `reflow 320px` / `structure`) | Method / key sequence / color pair & ratio | WCAG 2.2 ref | Result (`pass` / `fail` / `code` / `untested`) |
|---|---|---|---|---|
| <screen / control> | <area> | <e.g., Tab/Arrow/Esc sequence; `#1f2937` on `#ffffff` = 14.7:1> | <e.g., 2.1.1 / 2.4.11 / 3.3.8 / 1.4.3 / 1.4.10 / 2.3.1> | <result> |

### Defects to fix
| # | Screen & element | Observed failure & affected users | Impact (`blocker` / `major` / `minor`) | WCAG 2.2 ref | Concrete fix | Retest |
|---|---|---|---|---|---|---|
| 1 | <screen / control> | <reproducible behavior + affected users> | <severity> | <criterion> | <exact fix or remove flashing> | <open> |

### Explicitly untested (cannot claim pass)
- <e.g., VoiceOver/NVDA screen-reader walkthrough, mobile touch targets, third-party checkout iframe, flash threshold tooling>
```

With founder approval of the redacted review and path (re-read before writing; use a fresh slug if the path exists), save as `.opc/docs/opc-usability-<yyyymmdd>-accessibility-<slug>.md` if `.opc/` exists; otherwise put it in the reply.

## Checks before you present it

- Flashing content (WCAG 2.3.1) is separated from moving content (WCAG 2.2.2), never marked safe via a pause control or tested by eye, and flagged before participant exposure.
- Keyboard checks cover `Tab`/`Shift+Tab`, arrow keys in composite widgets, activation, dismissal and focus return; resize (200%) and reflow (320 CSS px) are logged separately; contrast logs color pairs, measured ratios and criteria.
- Passed checks have concrete recorded evidence alongside defects, and every unexecuted item is marked `untested`.
- Report explicitly states that a first pass cannot certify full accessibility or legal compliance.

## Stop and hand off

- Stop before claiming WCAG compliance on a website, procurement form or enterprise questionnaire, or exposing participants to suspected flashing hazards.
- Hand off code fixes to engineering and retest on the built release (`opc-ops`).
- Hand off enterprise accessibility questionnaires, regional accessibility-law obligations or full conformance audits to `opc-legal` and a qualified accessibility specialist.

Sources: [W3C WAI: Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) · [W3C: WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/) · [W3C ARIA APG: Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)
