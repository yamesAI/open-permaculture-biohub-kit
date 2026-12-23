// SPDX-License-Identifier: MIT
// Adjustable 10-20 W Solar Panel Post Bracket (ASA/PETG outdoor print)

post_w = 50;      // Wooden garden post width (mm)
tilt_deg = 30;    // Match local latitude
arm_len = 110;
thick = 6;
bolt_d = 6.4;     // M6 bolts

module bracket_arm() {
  difference() {
    union() {
      cube([post_w + 16, thick, 40]);
      translate([0, 0, 40]) rotate([tilt_deg, 0, 0])
        cube([post_w + 16, arm_len, thick]);
    }
    // Post mounting holes
    for (z = [12, 28]) {
      translate([(post_w + 16)/2, -1, z]) rotate([-90, 0, 0])
        cylinder(h=thick + 2, d=bolt_d, $fn=24);
    }
    // Panel frame mounting slots
    translate([(post_w + 16)/2, 0, 40]) rotate([tilt_deg, 0, 0]) {
      for (y = [30, 85]) {
        translate([0, y, -1]) cylinder(h=thick + 2, d=bolt_d, $fn=24);
      }
    }
  }
}

bracket_arm();
