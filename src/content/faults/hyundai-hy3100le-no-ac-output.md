---
brand: "Hyundai"
model: "HY3100LE"
seo_title: "Hyundai HY3100LE Generator Running, No Power Output"
meta_description: "Hyundai HY3100LE generator runs fine but no AC or DC output? The manual's own indicator-light branches tell you what's actually wrong, in order."
image: "./img/hyundai-hy3100le.png"
image_alt: "Line-art illustration of the Hyundai HY3100LE petrol generator showing its control panel with the AC/DC indicator lights, circuit breaker switch and output sockets, and the recoil starter handle"
category: "Electronics & Firmware"
symptom: "The generator's engine runs normally, but there's no power at the AC sockets or the 12V DC output, or the output is erratic under load"
likely_cause: "Hyundai's own troubleshooting table splits this by what the panel's indicator light is doing: with the light ON, the named causes are all things to check and repair yourself (breaker, wiring, socket); with the light OFF, the single named cause is a 'generator problem' routed straight to a dealer"
diagnostic_steps:
  - "Isolate and disconnect everything plugged into the generator before checking anything on the panel"
  - "Look at the AC indicator light first — Hyundai's manual branches its whole table on whether this light is on or off, so note its state before touching the breaker"
  - "If the light is ON but there's no AC output: check the circuit breaker first and reset it if it's tripped (its own listed fix). If that's not it, the manual groups three further causes under one 'check and repair' instruction — poor connections or a broken wire, a broken output socket, or a faulty circuit breaker itself — so work through all three rather than stopping at the first one checked"
  - "If the light is OFF and there's no AC output at all: the manual gives one cause for this combination, 'generator problem,' and one instruction — contact dealer. It doesn't offer a user-level check for this specific combination the way it does for the light staying on"
  - "For no 12V DC output, the manual's branch is different again: it only gives this fault with the light off, and lists a tripped breaker (reset it), poor connections or faulty DC wiring (check and repair), or a generator problem (contact dealer) — check the breaker and the DC wiring yourself before assuming it's the dealer-only cause"
  - "If there is output but the machine runs erratically under load, check the engine speed against Hyundai's own figures with no load connected: 3150 RPM for 50Hz, 3780 RPM for 60Hz, and otherwise contact dealer. Loose components are also named as a separate cause here and are worth locating and tightening before assuming the speed itself is wrong"
fix_or_verdict: "Whether this is free or not depends entirely on which branch of Hyundai's own table you're in. A tripped breaker, a loose connection or wire, a broken socket, or an engine speed that's drifted off 3150/3780 RPM are all things the manual itself routes to checking and repairing. The one combination it doesn't give a user-level answer for is the AC indicator light being off with no output at all — that's 'generator problem, contact dealer' on its own, with nothing to check first. Hyundai's manual is explicit that corrective action throughout this table should be carried out by a suitably qualified person, not worked around at home, since this is mains AC output on a machine with no plug to simply swap out."
parts:
  - name: "Spark plug (BPR-5ES or BPR-6ES)"
    kind: "consumable"
    note: "Not a fix for a no-output fault specifically, but the correct plug type for this engine family if a service is due anyway."
    search: "BPR5ES spark plug generator"
  - name: "SAE 15W-40 engine oil"
    kind: "consumable"
    search: "SAE 15W-40 engine oil 4-stroke petrol generator"
source_type: "researched"
sources:
  - "Hyundai Petrol Generator HY3100LE/HY7000LEk/HY9000LEk User Manual, Rev 3 (Genpower Limited, Isaac Way, Pembroke Dock, Pembrokeshire SA72 4RW, UK; hyundaipowerequipment.co.uk) — Section 10.2 Generator Troubleshooting"
  - "Same manual, Section 12 Specifications (220V/230V/240V 50/60Hz AC output, rated RPM figures)"
date_published: 2026-12-28
---

## The symptom pattern

The engine starts, runs, and sounds completely normal — but plug
anything into the sockets and nothing happens, or the output surges and
dips once there's a real load on it. It's tempting to assume the whole
generator head has failed, but Hyundai's own troubleshooting table for
the HY3100LE splits this fault into several distinct combinations, and
most of them aren't that.

## What Hyundai's own table says

Section 10.2 branches entirely on what the panel's indicator light is
doing. With the AC light **on** but no output, the table names a
tripped circuit breaker (reset it) and then groups three further causes
under a single "check and repair" instruction: poor connections or a
broken wire, a broken output socket, or a faulty circuit breaker itself
— all treated as checkable and repairable. With the light **off** and
no AC output at all, the table gives exactly one cause, "generator
problem," and one instruction, "contact dealer" — no intermediate check
offered for this specific combination. No DC output is handled
differently again: Hyundai only documents this fault with the light
off, and that row does give a tripped breaker and poor/faulty DC wiring
as checkable causes before "generator problem" as the dealer-only one.
A third, separate entry covers output that's present but erratic under
load: Hyundai gives exact engine speed figures to check against with no
load connected — 3150 RPM at 50Hz, 3780 RPM at 60Hz — alongside loose
components as a cause worth checking before assuming the speed itself
is wrong.

It's worth being plain about what this table actually hands back to the
owner. Both of the manual's troubleshooting sections carry the same
note at the top: "all corrective actions should be carried out by
suitably qualified person/s." Resetting a tripped breaker or checking a
plug connection is well within what most owners would do themselves,
but the manual doesn't frame any of this as a casual DIY job, and an
indicator light that's off alongside no output at all is named
explicitly as pointing at the generator itself, not at anything a
reader can fix with a screwdriver.

## Working through it

Disconnect every appliance first. Check the AC indicator light's state,
then work the matching branch of the table: light on means check the
breaker, then the wiring and the socket; light off with no AC output at
all means the manual offers nothing to check yourself — it names the
generator itself as the cause. For no DC output, check the breaker and
the DC wiring before assuming it's the dealer-only cause, since the
manual lists those as checkable here even though the fault only
appears with the light off. If the problem is erratic output rather
than no output at all, check the engine speed against the 3150/3780 RPM
figures with nothing connected, and look for anything loose on the
generator head before assuming it's a bigger fault.

## Verdict

A tripped breaker, a loose connection or socket, or an engine speed
that's drifted are all things Hyundai's own table treats as checkable
and repairable, and explain a good share of "no power" reports on a
generator that otherwise runs fine. The one combination the manual
doesn't give a user-level answer for is the AC indicator light being
off with no output at all — that's "generator problem, contact dealer"
with nothing offered to check first, not because the manual is being
cautious for the sake of it, but because that combination points at the
generator's own windings or control electronics rather than anything
between the panel and your appliance.
