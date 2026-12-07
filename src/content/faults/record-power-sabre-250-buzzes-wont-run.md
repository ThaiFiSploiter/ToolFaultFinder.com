---
image: "./img/record-power-sabre-250.png"
image_alt: "Line-art illustration of the Record Power SABRE-250 bandsaw, showing the motor housing at the rear of the base cabinet and the on/off switch"
seo_title: "Record Power SABRE-250 Buzzes But Won't Run — Fix"
meta_description: "Record Power SABRE-250 bandsaw buzzes but won't run? Record Power's own manual names a faulty motor capacitor as the cause — here's the fix."
brand: "Record Power"
model: "SABRE-250"
category: "Motor & Drive"
symptom: "The Record Power SABRE-250 bandsaw hums or buzzes when switched on but the blade doesn't turn and the motor doesn't run"
likely_cause: "Record Power's own troubleshooting table names a single cause for this exact symptom — a faulty motor capacitor — distinct from the separate fault table entry for a saw that does nothing at all when switched on"
diagnostic_steps:
  - "Switch off and isolate the saw from the mains before touching anything inside the motor housing — the capacitor sits in the motor circuit and can hold a charge"
  - "Confirm the symptom matches this fault specifically: a buzz or hum with no blade movement is listed separately in Record Power's manual from a saw that is completely silent and does nothing, which points to a different cause (no power, a blown fuse, or an interlock door not closed)"
  - "If the motor hums or buzzes without turning, Record Power's manual gives one cause for this exact symptom — 'motor capacitor is faulty' — with replacement as the only remedy named"
  - "Don't try to free the motor by force or repeated switching — a buzzing single-phase motor that won't start is a classic start-capacitor symptom, and repeated attempts to start it risk overheating the windings rather than fixing anything"
fix_or_verdict: "This is a single-cause fault in Record Power's own manual, not a diagnosis to puzzle out: a motor that buzzes but doesn't turn over means the start capacitor has failed, and the fix is to replace it. It's an inexpensive, commonly-stocked electrical component rather than a sign the motor itself is finished, so this is worth fixing rather than writing the saw off."
parts:
  - name: "Motor run/start capacitor (SABRE-250 motor)"
    note: "Record Power's manual names this as the only cause and fix for a motor that buzzes without turning over — no part number is given in the manual, so match the rating (µF and voltage) printed on the old capacitor rather than guessing."
    search: "Record Power SABRE-250 bandsaw motor capacitor"
source_type: "researched"
sources:
  - "Record Power SABRE-250 10\" Bandsaw Original Instruction Manual, Version 3.2 (May 2021) — Section 12, Troubleshooting table: 'Machine buzzes but will not run. / Motor capacitor is faulty. / Replace motor capacitor.' UK market confirmed via the manual's own Section 13 (230V, BS1363 plug, BS1362 fuse)."
date_published: 2026-12-07
---

## The symptom pattern

Flick the switch on the SABRE-250 and instead of the motor spinning up, you
get a hum or a buzz from the motor housing and the blade doesn't move at
all. It's a different symptom from the saw doing nothing whatsoever, and
Record Power's own manual treats it as a separate fault with a single named
cause.

## What's actually happening

A motor that buzzes under power but doesn't turn over is a well-known
symptom in single-phase motors generally, and Record Power's own
troubleshooting table for the SABRE-250 confirms it here specifically: the
cause given is a faulty motor capacitor, full stop. The capacitor is what
gives the motor the extra phase shift it needs to actually start turning —
without it working correctly, the motor energises and tries to start, which
is the buzz, but never gets past that point.

This is worth distinguishing from a saw that's completely silent when
switched on, which Record Power's manual treats as an entirely different
fault with different causes (no power reaching the machine, a blown fuse, a
faulty switch, or one of the safety interlock doors not being fully closed).
If there's no sound at all, that's a different section of the same manual,
not this fault.

## Working through it

Isolate the saw from the mains before opening the motor housing — a
capacitor can hold a charge after power is removed, so don't treat it as
safe to handle immediately. Confirm the symptom is actually the buzz-but-
no-turn pattern rather than silence, since the two point to different
causes in Record Power's own table. If it is, the manual's fix is
straightforward: replace the motor capacitor. Match the microfarad rating
and voltage printed on the old capacitor's casing rather than guessing,
since Record Power's manual doesn't give a part number for it.

Avoid repeatedly flicking the switch to try to force the motor to catch —
a stalled single-phase motor drawing current without turning builds heat in
the windings quickly, and that's a way to turn a cheap capacitor fault into
an expensive motor one.

## Verdict

Worth fixing. Record Power's manual treats this as a one-part, one-cause
fault, and a motor run/start capacitor is an inexpensive, commonly available
component — not a sign the motor itself needs replacing. Isolate the saw,
confirm the symptom matches (buzz, not silence), and replace the capacitor
rather than persisting with the switch.
