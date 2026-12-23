// SPDX-License-Identifier: MIT
// Parametric Stevenson Solar Radiation Shield for BME280 / SHT31 Air Sensor
// Print in WHITE ASA or PETG (do NOT use PLA outdoors).

plate_dia = 92;
inner_hole_dia = 36;
plate_thickness = 2.4;
num_plates = 6;
plate_spacing = 12;
rod_hole_dia = 4.4; // M4 threaded rod or zip-tie posts
rod_ring_r = 36;

module single_plate(is_top=false) {
  difference() {
    union() {
      cylinder(h=plate_thickness, d=plate_dia, $fn=64);
      // Slight bevel lip to shed rain outward
      translate([0, 0, -2])
        difference() {
          cylinder(h=2, d1=plate_dia+2, d2=plate_dia, $fn=64);
          cylinder(h=2.2, d=plate_dia-3, $fn=64);
        }
    }
    if (!is_top) {
      translate([0, 0, -3]) cylinder(h=plate_thickness+6, d=inner_hole_dia, $fn=48);
    }
    for (a = [0, 120, 240]) {
      rotate([0, 0, a]) translate([rod_ring_r, 0, -3])
        cylinder(h=plate_thickness+6, d=rod_hole_dia, $fn=24);
    }
  }
}

for (i = [0 : num_plates - 1]) {
  translate([0, 0, i * plate_spacing])
    single_plate(is_top = (i == num_plates - 1));
}
