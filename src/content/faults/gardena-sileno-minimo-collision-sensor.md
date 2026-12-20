---
image: "./img/gardena-sileno-minimo.png"
image_alt: "Line-art illustration of the Gardena SILENO minimo robotic lawnmower seen from the front, showing the front wheels and chassis skirt where the collision sensor sits"
seo_title: "Gardena SILENO minimo: Collision Sensor Problem Fix"
meta_description: "SILENO minimo showing 'Collision sensor problem'? Gardena's manual points at one cause — the front wheels jammed, not a broken sensor."
brand: "Gardena"
model: "SILENO minimo"
category: "Electronics & Firmware"
symptom: "The GARDENA app or the mower's own display shows a 'Collision sensor problem' fault message, and the SILENO minimo stops working in the lawn"
likely_cause: "Gardena's own fault-message table gives this message a single cause: the front wheels are physically blocked, not a failed sensor — the mower is reporting that its front wheels won't turn, which the manual's collision-detection system reads as a fault rather than a maintenance issue"
diagnostic_steps:
  - "Isolate the mower before touching it: push the STOP button, then hold the ON/OFF button for 3 seconds until the keypad's LED indicator goes out, per the manual's own maintenance warning"
  - "Lift the mower onto its side and look at both front wheels. The manual's cleaning section names grass wound around the wheels as the routine cause of them not turning freely on slopes — check for exactly that before assuming anything electronic has failed"
  - "If the wheels are clean and free but the fault message keeps returning, Gardena's manual gives no further home diagnostic for this message — that is the point to stop, not to start dismantling the chassis"
  - "Separately, don't confuse this with the mower bumping obstacles during normal mowing. Gardena's manual describes the SILENO minimo deliberately colliding with low obstacles like trees or bushes under 15cm and then changing direction — that bump-and-turn behaviour is by design and isn't what triggers this message"
fix_or_verdict: "This is Gardena's narrowest fault message on the SILENO minimo — one documented cause, and it's mechanical, not electronic. A soft brush and a check round both front wheels clears it in the overwhelming majority of cases, and costs nothing. The manual itself only escalates to 'speak to your GARDENA service' if the message keeps coming back once the wheels are confirmed clear — it doesn't give a sensor-replacement or recalibration procedure for an owner to follow, so don't go looking for one. Treat a repeat fault after a clean check as a service job, not a DIY electronics repair."
parts:
  - name: "Gardena SILENO minimo replacement blades (3 pivoted cutting blades)"
    kind: "consumable"
    note: "Not a fix for a collision-sensor fault — this is routine wear. Gardena's own manual gives blades a 4-7 week service life under normal mowing and requires genuine GARDENA blades with the embossed crowned H-mark for safety."
    search: "Gardena SILENO minimo replacement blades"
source_type: "researched"
sources:
  - "GARDENA SILENO minimo Operator's Manual (doc 1585-011, 05.05.2025), Section 6.2 Fault messages — 'Collision sensor problem' row, Section 5.2.2 To clean the wheels, Section 3.2 installation notes on collision behaviour with obstacles, and Section 10 Applicable to UK market"
date_published: 2026-12-21
---

## The symptom pattern

The GARDENA app, or the mower's own keypad, reports **"Collision sensor
problem"** and the SILENO minimo stops mowing. It reads like an electronics
fault — the name says "sensor" — but Gardena's own fault-message table gives
this message exactly one documented cause, and it has nothing to do with the
sensor itself failing.

## What's actually happening

Gardena's manual lists the cause for "Collision sensor problem" as: **"The
front wheels on the product are blocked."** The fix it gives is to free the
product and correct the cause of the problem, and only to contact GARDENA
service if the message keeps recurring after that.

Worth separating this from something the manual describes as entirely
normal. The SILENO minimo is designed to **deliberately collide** with small
obstacles in the lawn — Gardena's installation notes say trees or bushes over
15cm tall are "resistant to a collision," and the mower collides with them on
purpose and then selects a new direction. That bump-and-turn is the mower
working as intended. "Collision sensor problem" is a different, specific
condition: the front wheels themselves have stopped turning, which the
mower's own system reports as a fault rather than a bump.

The manual's separate maintenance section explains the ordinary cause of
blocked wheels directly: **"The product does not operate satisfactorily in
slopes if the wheels are blocked with grass,"** and its fix is to clean the
wheels with a soft brush. That's the most likely explanation for this
message in practice, even though the fault table itself just says "blocked"
without naming grass specifically.

## Working through it

Isolate the mower first. Push the STOP button, then hold the ON/OFF button
for 3 seconds until the keypad LED goes out — Gardena's own maintenance
warning requires the mower to be off before you handle it.

Lift the mower onto its side and look at both front wheels. Wound grass is
the only cause the manual's cleaning section actually names for wheels not
turning freely, especially after mowing on a slope — check for exactly that
rather than assuming anything more complicated.

Clean the wheels with a soft brush — Gardena's maintenance section gives no
more involved procedure than that.

If the wheels are confirmed clean and turn freely but the fault keeps coming
back, stop there. The manual doesn't give an owner-level sensor check,
recalibration step, or replacement procedure for this message — it routes
straight to GARDENA service once the obvious mechanical cause is ruled out.

## Verdict

This is about as narrow as a fault message gets on this mower: one
documented cause, and it's a blocked wheel, not a failed sensor. Clean both
front wheels before anything else — it costs nothing and resolves the
overwhelming majority of cases the manual is describing. A message that
survives a genuine clean-wheel check is a service call, not something to
chase further at home; Gardena's own documentation stops at that point for a
reason.
