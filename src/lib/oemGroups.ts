/**
 * Brands owned by the same parent group share engineering, and on this site
 * that overlap has twice produced the library's closest topical neighbours:
 * Gardena smart SILENO free and Flymo EasiLife GO's robotic-mower loop-signal
 * faults are mechanically identical (24 Nov 2026 journal), and Husqvarna's,
 * Gardena's, Flymo's and Qualcast's manuals are hosted on the same
 * content.tdr.dss.husqvarnagroup.net document host (17/23/24 Nov 2026).
 * None of that shows up in the `brand` field, and the category often differs
 * too (Gardena smart SILENO free files under "Electronics & Firmware", Flymo
 * EasiLife GO under "Mechanical & Motion") — so without this, the
 * related-entries picker never connects them.
 */
export const OEM_GROUPS: string[][] = [['Husqvarna', 'Gardena', 'Flymo', 'Qualcast', 'McCulloch']];

const groupOf = new Map<string, string[]>();
for (const group of OEM_GROUPS) {
  for (const brand of group) groupOf.set(brand, group);
}

/** Brands in the same OEM group as `brand`, excluding `brand` itself. */
export function siblingBrands(brand: string): string[] {
  return (groupOf.get(brand) ?? []).filter((b) => b !== brand);
}
