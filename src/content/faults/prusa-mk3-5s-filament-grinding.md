---
brand: "Prusa"
model: "MK3.5S"
seo_title: "Prusa MK3.5S Filament Grinding — Clicking Extruder Fix"
meta_description: "Prusa MK3.5S extruder clicks and grinds filament instead of feeding it. Why idler tension and Bondtech gear alignment cause most cases, checked before any part is replaced."
image: "./img/prusa-mk3-5s.png"
image_alt: "Line-art illustration of a Prusa i3 MK3.5S 3D printer extruder, idler door and Bondtech gears"
category: "Mechanical & Motion"
symptom: "The extruder clicks or squeaks during a print and stops feeding filament properly, with the filament itself showing chewed or flattened gouges where the gears have ground into it instead of pushing it through"
likely_cause: "The stepper motor is skipping steps because the extruder can't push filament through — almost always the idler screw tension, the Bondtech gear's alignment on the motor shaft, or built-up plastic debris in the gears or PTFE tube, with a clogged or misassembled hotend as the next most likely cause if those all check out"
diagnostic_steps:
  - "Stop the print and pull the filament back if the LCD menu will unload it; if it's ground through too far to unload, follow Prusa's manual-removal procedure rather than forcing it"
  - "Check the chewed section of filament itself — flattened or gouged plastic confirms the gears are skipping rather than an electronics or firmware fault"
  - "Open the idler door and check the idler screw tension: loosen or retighten the screw(s) so the gears grip firmly but aren't overtightened, which also stops filament feeding"
  - "With the door open, check the Bondtech gear on the motor shaft is still seated against the flat side of the shaft and aligned with the PTFE tube below — a gear that's slipped round the shaft looks like a clog but the motor spins freely with no filament movement"
  - "Clear any leftover plastic, rust or dust from both gears with a pin or the corner of pliers, and check the PTFE tube for debris while the door is open"
  - "If the gears, tension and alignment are all fine, suspect the hotend: check the nozzle and heater block aren't crooked, then try raising the hotend temperature by 5–15°C for the filament in use before assuming a clog"
fix_or_verdict: "Nearly always a free fix — idler tension, gear alignment or cleaning out debris, not a failed part. Only after all of that checks out clean is it worth stripping and cleaning the hotend itself, which still doesn't need a replacement part unless the strip-down finds actual damage."
parts:
  - name: "PTFE-based grease or Prusa Lubricant"
    kind: "consumable"
    note: "Only for the Bondtech gear teeth once cleaned — Prusa's own guide says roughly every 3–6 months of use. Apply to the toothed part only; greasing the whole gear stops it gripping filament."
    search: "PTFE based grease 3D printer extruder gear"
source_type: "researched"
sources:
  - "Prusa Knowledge Base — 'Extruder noises' (help.prusa3d.com/en/article/extruder-noises_2013), listed as relevant for the MK3.5 family including MK3.5S and MK3.5"
  - "Prusa Knowledge Base — 'Checking/re-aligning the Bondtech gear (MK3.5/S, MK3S+, MK2.5S)' (help.prusa3d.com/article/checking-re-aligning-the-bondtech-gear-mk3-5-s-mk3s-mk2-5s_133176)"
date_published: 2026-12-15
---

## The symptom pattern

A print that was running fine starts clicking — a sharp, regular click or
squeak from the extruder — and the model stops growing properly, or stops
extruding altogether. Pull the filament back out and it's often visibly
chewed: flattened on one side, or gouged right through where the gears have
been grinding into the same spot instead of feeding it forward.

## What's actually happening

The click is the extruder stepper motor skipping steps. It's built to push
filament with a certain amount of force; past that, rather than stalling
silently, it jumps back a step to relieve the pressure. Something downstream
is stopping the filament moving freely enough for the motor to keep up —
which is a mechanical problem on the feed path far more often than it's an
electrical or firmware one. Prusa's own troubleshooting guide for this exact
fault lists idler tension, gear and PTFE alignment, and debris as the first
things to check, with a clogged or badly assembled hotend further down the
list.

## Working through it

Start with the idler screw: too loose and the gears can't grip the
filament, too tight and they can't turn properly either — Prusa's guide is
explicit that the tension needs to sit in between, not maxed out. With the
idler door open, look at the Bondtech gear seated on the motor shaft. It
clamps onto a flat-milled section of the shaft with a grub screw, and if
that's worked loose the gear can spin round the shaft instead of turning
with it — the motor visibly rotates but nothing feeds, which Prusa's guide
calls a "false or ghost clog" because it looks exactly like a blockage
without one. Clear any built-up plastic shavings, rust or dust from both
gears while the door's open, and check the PTFE tube underneath isn't
holding debris of its own.

If all of that is clean and correctly tensioned, move to the hotend: a
crooked nozzle or heater block, or too little clearance between them, can
restrict flow enough to cause the same skipping. Raising the hotend
temperature 5–15°C for the specific filament in use is Prusa's own suggested
test before assuming a clog. The nozzle has to be heated to move the
extruder motor from the LCD menu at all on this printer, so treat it as hot
once it's above room temperature and keep fingers away from the block while
testing.

## Verdict

This is a maintenance fault, not a parts failure, in the large majority of
cases — tension, alignment and cleaning cost nothing and take a few minutes
each. Only once those are all ruled out is a full hotend strip-down and
clean worth doing, and even that doesn't call for a replacement part unless
the strip-down actually turns up damage.
