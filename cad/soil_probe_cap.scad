// SPDX-License-Identifier: MIT
// Waterproof potting & strain-relief cap for capacitive soil moisture probe v1.2 / v2.0
// Fill cavity with neutral-cure silicone around top SMD components only.

pcb_w = 24.0;
pcb_t = 2.0;
cap_h = 34.0;
wall = 2.2;
cable_d = 5.5;

difference() {
  cube([pcb_w + 2*wall, 12 + 2*wall, cap_h], center=true);
  // Inner potting pocket (open at bottom for blade)
  translate([0, 0, -wall])
    cube([pcb_w + 0.6, 12, cap_h], center=true);
  // Top cable strain-relief exit hole
  translate([0, 0, cap_h/2 - 2])
    cylinder(h=10, d=cable_d, center=true, $fn=28);
}
