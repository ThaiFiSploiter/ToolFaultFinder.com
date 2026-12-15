---
image: "./img/triton-mof001.png"
image_alt: "Line-art illustration of the Triton MOF001 plunge router from above, showing the Micro Winder dial, the Plunge Lock Lever, and the Depth Stop against the turret stops"
seo_title: "Triton MOF001 Micro Winder Clicking — Won't Adjust Depth"
meta_description: "Triton MOF001 router's Micro Winder clicks and won't change the cut depth? Triton's manual gives two causes — a locked lever or the end of its range."
brand: "Triton"
model: "MOF001"
category: "Mechanical & Motion"
symptom: "Turning the Micro Winder dial on the Triton MOF001 plunge router produces a clicking sound and the cut depth doesn't change"
likely_cause: "Triton's own troubleshooting table gives two causes for the Micro Winder clicking instead of adjusting depth: the Plunge Lock Lever is engaged, which the manual states will make the Micro Winder click without changing the cut, or the dial has simply reached the end of its adjustment range"
diagnostic_steps:
  - "Unplug the router before investigating — the collet and cutter stay accessible while adjusting the Micro Winder, so isolate the tool first"
  - "Check the Plunge Lock Lever. Triton's manual states directly that turning the Micro Winder with the Plunge Lock Lever engaged makes it click while the cut depth stays unchanged — this is the mechanism working as designed to protect itself, not a fault"
  - "Release the Plunge Lock Lever fully, then try the Micro Winder again — clockwise increases cut depth, anti-clockwise reduces it"
  - "If it still clicks with the lever released, Triton's manual names reaching the end of the Micro Winder's adjustment range as the other cause — reset the Micro Winder and set the cut depth using the Depth Stop and Turret Stops instead, which have a longer travel than the fine adjuster"
  - "Don't force the dial past a click — the Micro Winder is a fine adjustment only, intended to fine-tune a depth already roughly set with the Depth Stop, not to carry the router's full plunge range"
fix_or_verdict: "Not a fault — Triton's manual documents this clicking as the Micro Winder's own protection behaviour in both named situations, and the fix in each case is a lever or a reset, not a repair. Worth knowing before concluding the depth mechanism has failed, since the symptom alone sounds exactly like something has broken."
parts:
  - name: "Router bit set"
    kind: "consumable"
    note: "Match the shank to the collet you have. Triton's UK sheet lists 8mm and 1/4 inch collets."
    search: "router bit set 1/4 inch shank"
source_type: "researched"
sources:
  - "Triton MOF001 1400W Dual Mode Precision Plunge Router Operating & Safety Instructions (file 330085, tritontools.com, Version date 26.07.23) — Troubleshooting table: 'Micro Winder (11) \"clicks\" or not adjusting. / Plunge Lock Lever (18) engaged. / Release Plunge Lock Lever (18). / Reached end of adjustment range. / Reset Micro Winder (11) and set depth with the Depth Stop (4).' UK/EU market confirmed via the manual's own technical data (Voltage: 220-240V~ 50/60Hz)."
date_published: 2026-12-14
---

## The symptom pattern

The router's running fine and the plunge mechanism moves freely, but
turning the small Micro Winder dial to fine-tune the cut depth just
produces a clicking sound — the depth doesn't change no matter which way
it's turned. It sounds exactly like a stripped or broken adjuster, the
kind of thing that would normally mean a trip to a service centre.

## What's actually happening

Triton's own troubleshooting table gives two named causes, and neither
one is the Micro Winder failing. The first is the Plunge Lock Lever being
engaged: the manual states plainly that turning the Micro Winder with the
lever locked makes it click while the depth stays put — the mechanism is
built to slip rather than fight the lock, not to break trying to turn
against it. The second is simply reaching the end of the Micro Winder's
own adjustment range. It's a fine-adjustment dial layered on top of the
router's main depth-stop system, with a limited span of its own; run out
of that span and it clicks rather than carrying on turning.

## Working through it

Isolate the router from the mains before working around the plunge
mechanism. First check the Plunge Lock Lever and release it fully if it's
engaged, then try the Micro Winder again — clockwise for more depth,
anti-clockwise for less. That clears the first cause outright.

If it still clicks with the lever released, the dial has run out of its
own adjustment range rather than failed. Reset the Micro Winder and do the
bulk of the depth adjustment with the Depth Stop against the Turret Stops
instead, which is designed for the full range of cut depths; bring the
Micro Winder back in afterwards for the fine adjustment only, starting
from somewhere in the middle of its travel rather than already at one end
of it.

## Verdict

Nothing to fix. Triton's manual treats the click in both cases as the
mechanism behaving correctly — either respecting the plunge lock or
telling you its fine-adjustment range is used up — not as a sign of
damage. Work through the lever check and the reset before assuming
anything needs replacing or servicing.
