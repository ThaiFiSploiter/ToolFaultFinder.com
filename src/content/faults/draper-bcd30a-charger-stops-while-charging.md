---
image: "./img/draper-bcd30a.png"
image_alt: "Line-art illustration of the Draper BCD30A 12/24V mains battery charger showing its carry handle, ventilation grilles on the side, the ammeter and 12/24V selection switch on the front panel, and the coiled red and black crocodile-clip leads"
seo_title: "Draper BCD30A Charger Stops Mid-Charge — Fix"
meta_description: "Draper 12/24V battery charger's power light goes out part-way through charging? The manual's cause: an internal thermal fuse that resets once it cools."
brand: "Draper"
model: "BCD30A"
category: "Batteries & Charging"
symptom: "The Draper 12/24V mains battery charger (BCD18A/BCD30A/BCD40A/BCD50A range) starts charging normally, but its power light goes out and charging stops part-way through, rather than at switch-on"
likely_cause: "Draper's own troubleshooting table gives this exact pattern — power light out while already switched on and in use — one cause: the charger's internal time-delay fuse has tripped from overheating. This is explicitly a self-resetting fuse, not one you replace, and the manual separately warns that covering the charger or blocking its airflow is what causes this overheating"
diagnostic_steps:
  - "Switch the charger off and disconnect it from the battery and the mains before touching anything, following the manual's own connection sequence in reverse"
  - "Check nothing is covering the charger's ventilation grilles on its side — the manual's own warning is explicit: 'Do not cover the charger. Allow air to the charger as it will overheat,' and names this exact internal time-lag fuse as the result of that overheating"
  - "Leave the charger to cool with its grilles clear. The manual states the fuse 'will re-set itself' once it has cooled sufficiently, but gives no specific cooling time — don't force it by reconnecting early"
  - "Reconnect and switch on again once cooled. If the power light comes back on and charging continues normally, that confirms the thermal trip was the whole fault"
  - "If the light goes out again quickly on a retry with clear ventilation, or doesn't come back on at all, that's past what this fault's troubleshooting row covers — the manual's own instruction for anything beyond this is that repairs and maintenance must be carried out by an authorised service agent, not a further home-user step"
fix_or_verdict: "This fault costs nothing to fix the large majority of the time — it's a protective thermal trip doing exactly what it's designed to do, not a failure. Clearing the vents and letting it cool is the whole repair. Worth distinguishing this from the charger's two other listed faults, which look similar but aren't the same thing: no power light at all from switch-on (a blown input or plug fuse, checked and replaced) is a different fault, and a power light that stays on throughout with no charge current showing on the ammeter (an over-current output fuse, or reversed/loose crocodile clips) is a third, separate one. Only the mid-charge shutdown covered here points to overheating."
parts:
  - name: "Spare glass fuses (matched to your charger's existing fuse rating)"
    kind: "consumable"
    note: "Not a fix for the fault on this page — the time-lag fuse that trips from overheating resets itself and isn't replaced. A spare fuse is for the charger's two other listed faults (no power light at all from switch-on, or a power light with no output current), which the manual does fix by fuse replacement. The manual gives no fuse rating, so match whatever is already fitted exactly rather than guessing a value."
    search: "glass fuse battery charger"
source_type: "researched"
sources:
  - "Draper 12/24V Battery Charger (Stock No. 52965/52985/53000/53007, Part No. BCD18A/BCD30A/BCD40A/BCD50A) User Manual, first published August 2020, confirmed genuine via its own Draper Tools Limited UK title page and address (Hursley Road, Chandler's Ford, Eastleigh, Hampshire SO53 1YF) — fetched via Toolstation's manual mirror (cdn.aws.toolstation.com/items/manual/manual-draper-batter-charger-28558.pdf) — Section 9.2 Troubleshooting Guide ('No power light whilst switched on (during use)' row), Section 5.2 Additional Safety Instructions for Battery Chargers (time-lag fuse warning), and Section 6.1 Identification"
date_published: 2026-12-29
---

## The symptom pattern

This is specifically about the charger stopping **after** it's already
been running for a while — the power light was on, charging was under
way, and then it goes out on its own partway through, rather than the
light never coming on in the first place. Draper's own troubleshooting
table treats this as its own named fault, separate from a dead-on-arrival
charger and separate from a charger that stays lit but never actually
delivers current.

## What's actually happening

The manual gives one cause for this exact pattern: the charger has an
internal time-lag (time-delay) fuse, and overheating has tripped it.
Crucially, this isn't a fuse you open the case and replace — the safety
section is explicit that it "will not reset until sufficiently cooled,"
and the troubleshooting table repeats the same point: switch off, let
it cool, and "the fuse will re-set itself."

The manual also explains what causes the overheating in the first
place, in its own safety instructions: covering the charger, or
anything that blocks air reaching it, is what overheats it. The
charger's ventilation grilles are there specifically to prevent this.

## Working through it

Switch off and disconnect the charger from both the battery and the
mains before touching it.

Check the ventilation grilles on the side of the unit aren't covered —
by a cloth, by being pushed up against something, or by dust buildup —
since the manual names exactly this as the overheating trigger.

Leave it to cool with the grilles clear. The manual doesn't give a
specific cooling time, only that the fuse resets once it's cool enough,
so don't rush this by reconnecting straight away.

Reconnect and switch back on. If the power light comes back and
charging resumes normally, the thermal trip was the whole story and
nothing is actually broken.

If it trips again quickly even with clear ventilation, or the light
doesn't return at all, that's beyond what this specific fault's
troubleshooting entry covers — the manual's instruction at that point is
that repairs and maintenance go to an authorised service agent, not a
further step to try at home.

## Verdict

Worth recognising this for what it is before assuming the charger has
failed: a protective thermal fuse tripping and resetting is the charger
working as designed, not breaking down, and clearing its ventilation
and giving it time to cool costs nothing. It's also worth not confusing
this fault with the charger's other two listed problems, which have
different causes and sit in different rows of the same table — no
power light at all from the moment you switch on points to a blown
fuse elsewhere in the unit or the mains plug, not overheating, and a
power light that stays on the whole time with no reading on the
ammeter points to the output fuse or the crocodile-clip connections,
not the thermal trip covered here. Only a light that goes out partway
through an otherwise normal charge matches this specific cause.
