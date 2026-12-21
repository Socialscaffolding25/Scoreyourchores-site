/* Pictures for the visual timetable, picture cards and now and next board. Drawn for Score Your Chores.
   Each entry: British words, American words when they differ, group, drawing on a 64 by 64 grid. */
(function () {
  "use strict";
  var K = "#231B3D", W = "#fff", R = "#F4579E", O = "#FF8A3D", B = "#3AA7F5", G = "#58C23A", Y = "#FFC31F", P = "#8F7BFF", N = "#B9794A", L = "#CDE9FF", S = "#D9D6E6", C = "#FFE2B0";
  function p(d, fill, more) { return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (more || "") + "/>"; }
  function c(x, y, r, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || "none") + '"/>'; }
  function r(x, y, w, h, rx, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + (fill || "none") + '"/>'; }
  function dot(x, y, size) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (size || 2) + '" fill="' + K + '" stroke="none"/>'; }
  function turn(angle, inside) { return '<g transform="rotate(' + angle + ' 32 32)">' + inside + "</g>"; }
  function smile(x, y, fill) { return c(x, y, 15, fill) + dot(x - 5, y - 3) + dot(x + 5, y - 3) + p("M" + (x - 6) + " " + (y + 4) + " q6 6 12 0"); }
  var wheel = function (x, y, size) { return c(x, y, size || 6, S) + dot(x, y, 1.6); };

  window.__SYC_PICTURES = {
    // Morning
    wake: ["Wake up", "", "morning", p("M10 22a9 9 0 0 1 13-11z", R) + p("M54 22a9 9 0 0 0-13-11z", R) + p("M19 52l-5 6M45 52l5 6") + c(32, 36, 20, Y) + c(32, 36, 14, W) + p("M32 28v8l6 4")],
    toilet: ["Toilet", "Bathroom", "morning", r(13, 7, 17, 24, 3, L) + p("M14 32h37c0 12-8 16-14 17v8H20V47c-4-3-6-9-6-15z", W) + r(12, 28, 41, 6, 3, B) + p("M18 14h5")],
    wash: ["Wash hands", "", "morning", p("M20 19v-8M13 11h14") + p("M8 19h28a10 10 0 0 1 10 10v5H36v-3a2 2 0 0 0-2-2H8z", S) + p("M41 40c4 5 5 7 5 9a5 5 0 0 1-10 0c0-2 1-4 5-9z", B) + c(20, 45, 8, L) + c(29, 55, 4, L) + c(54, 54, 5, L) + p("M16 43a4 4 0 0 1 3-3")],
    dress: ["Get dressed", "", "morning", p("M22 10L7 18l6 13 7-3v26h24V28l7 3 6-13-15-8c-2 6-18 6-20 0z", B) + p("M32 27l2.6 5.2 5.8.9-4.200 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800-4.200-4.100 5.800-.9z", Y)],
    breakfast: ["Breakfast", "", "morning", p("M44 26L56 8", "", ' stroke-width="4"') + p("M11 33c1-8 10-12 21-12s20 4 21 12z", W) + c(23, 28, 3, Y) + c(33, 26, 3, O) + c(42, 29, 3, Y) + p("M7 33h50c0 14-10 22-25 22S7 47 7 33z", O)],
    teeth: ["Brush teeth", "", "morning", turn(-32, p("M10 33V22h24v11z", W) + p("M16 24v9M22 24v9M28 24v9") + p("M10 22c1-8 8-3 11-7 3-3 13-1 13 7z", G) + r(5, 33, 54, 9, 4.500, B))],
    hair: ["Brush hair", "", "morning", turn(-38, p("M12 38v9M18 38v9M24 38v9M30 38v9M36 38v9") + r(35, 27, 27, 8, 4, R) + r(5, 23, 36, 16, 8, R))],
    shoes: ["Shoes on", "", "morning", p("M8 24c5 5 12 4 14-3l13 12c6 5 21 3 22 14v3H8z", R) + p("M24 31l6-4M30 37l6-4") + p("M7 49h51v7H7z", W)],
    coat: ["Coat on", "", "morning", p("M23 12L11 19 7 45h9l2-14v26h28V31l2 14h9l-4-26-12-7z", Y) + p("M21 14c-1-12 23-12 22 0-3 7-19 7-22 0z", O) + p("M32 20v37M23 44h4M37 44h4")],
    bag: ["Pack bag", "Pack backpack", "morning", p("M24 15v-4a8 8 0 0 1 16 0v4") + r(13, 15, 38, 42, 11, G) + r(20, 35, 24, 16, 4, Y) + p("M20 42h24M25 25h14")],

    // Out and about
    school: ["School", "", "out", p("M32 14V4l10 3-10 4", R) + r(5, 28, 54, 28, 1, O) + p("M19 27l13-13 13 13v29H19z", Y) + c(32, 28, 5, W) + p("M32 25v3h2") + p("M27 56V43h10v13z", B) + r(9, 36, 6, 8, 1, W) + r(49, 36, 6, 8, 1, W)],
    nursery: ["Nursery", "Preschool", "out", r(21, 8, 23, 23, 4, R) + r(7, 33, 23, 23, 4, B) + r(34, 33, 23, 23, 4, G) + c(18.500, 44.500, 5.500, W) + p("M45.500 38l6 11h-12z", W) + p("M32.500 26c-9-6-5-12-2-12 1 0 2 1 2 2 0-1 1-2 2-2 3 0 7 6-2 12z", W)],
    car: ["In the car", "", "out", p("M6 48v-7c0-6 3-9 10-10l6-12c1-2 3-3 5-3h12c2 0 4 1 5 3l6 12c6 1 8 4 8 10v7z", R) + p("M22 31l5-10h4v10zM35 21h4l5 10h-9z", L) + wheel(18, 48) + wheel(46, 48)],
    bus: ["Bus", "", "out", r(6, 11, 52, 38, 6, Y) + r(11, 17, 11, 12, 2, L) + r(26, 17, 11, 12, 2, L) + r(41, 17, 12, 12, 2, L) + p("M6 37h52") + wheel(18, 49) + wheel(46, 49)],
    shop: ["Shops", "Store", "out", p("M17 20h40l-6 21H22z", G) + p("M5 11h9l9 30h28M30 20l2 21M43 20l-1 21M19 30h35") + c(27, 51, 4, W) + c(46, 51, 4, W)],
    park: ["Park", "Playground", "out", p("M24 18c13 0 14 34 34 34", "", ' stroke-width="11"') + '<path d="M24 18c13 0 14 34 34 34" fill="none" stroke="' + R + '" stroke-width="6"/>' + p("M11 57V12M24 57V12M11 22h13M11 32h13M11 42h13") + p("M7 13l10.500-9L28 13z", Y)],
    swim: ["Swimming", "", "out", c(32, 29, 19, R) + p("M32 10v11M13 29h11M51 29H40") + c(32, 29, 8, W) + p("M4 43c4-6 10-6 14 0 4-6 10-6 14 0 4-6 10-6 14 0 4-6 10-6 14 0v15H4z", B)],
    sport: ["Sport", "Sports", "out", c(32, 32, 23, W) + p("M32 22l10 7-4 11H26l-4-11z", K) + p("M32 22V9M42 29l12-4M38 40l7 10M26 40l-7 10M22 29l-12-4")],
    friends: ["See friends", "", "out", smile(21, 26, Y) + smile(43, 39, O)],
    family: ["Visit family", "", "out", p("M13 31h38v26H13z", C) + p("M5 32L32 8l27 24z", O) + p("M32 52c-14-9-8-18-3-18 1.500 0 3 1 3 3 0-2 1.500-3 3-3 5 0 11 9-3 18z", R)],
    doctor: ["Doctor", "", "out", p("M24 18v-7h16v7") + r(7, 18, 50, 37, 7, W) + p("M28 25h8v7h7v8h-7v7h-8v-7h-7v-8h7z", B)],
    dentist: ["Dentist", "", "out", p("M20 9c-9 0-12 9-9 19 2 8 3 27 9 27s4-16 12-16 6 16 12 16 7-19 9-27c3-10 0-19-9-19-6 0-8 3-12 3s-6-3-12-3z", W) + p("M18 17c-2 2-2 5-1 8", "", ' stroke="' + B + '"')],

    // At home
    home: ["Home", "", "home", r(43, 11, 7, 12, 1, N) + p("M13 31h38v26H13z", C) + p("M5 32L32 8l27 24z", R) + p("M27 57V41h10v16z", B) + r(17, 37, 6, 7, 1, L) + r(41, 37, 6, 7, 1, L)],
    snack: ["Snack", "", "home", p("M32 20c0-6 2-9 5-12") + p("M37 14c4-6 11-6 14-4-2 6-8 8-14 4z", G) + p("M32 20c-8-6-22-2-22 14 0 12 9 22 15 22 3 0 4-2 7-2s4 2 7 2c6 0 15-10 15-22 0-16-14-20-22-14z", "#F0534A") + p("M17 30c0-3 2-5 4-6", "", ' stroke="' + W + '"')],
    lunch: ["Lunch", "", "home", p("M6 40L32 12l26 28z", C) + p("M7 40c4 6 8 0 12.500 3s8-3 12.500 0 8-3 12.500 0 8.500 3 12.500-3z", G) + r(8, 44, 48, 5, 2, R) + r(6, 48, 52, 8, 3, C)],
    homework: ["Homework", "", "home", r(9, 8, 34, 48, 4, W) + p("M17 18h18M17 26h18M17 34h9M17 42h7") + turn(38, r(39, 15, 10, 33, 1, Y) + r(39, 9, 10, 7, 2, R) + p("M39 48h10l-5 10z", C))],
    read: ["Reading", "", "home", p("M5 17v37c10-2 19-1 27 3 8-4 17-5 27-3V17", B) + p("M32 18c-6-6-15-7-24-5v36c9-2 18-1 24 4 6-5 15-6 24-4V13c-9-2-18-1-24 5z", W) + p("M32 18v35M14 22c4-1 8 0 11 2M14 30c4-1 8 0 11 2M50 22c-4-1-8 0-11 2M50 30c-4-1-8 0-11 2")],
    play: ["Play time", "", "home", c(16, 17, 9, N) + c(48, 17, 9, N) + c(32, 34, 23, N) + '<ellipse cx="32" cy="42" rx="11" ry="9" fill="' + C + '"/>' + dot(23, 30, 2.600) + dot(41, 30, 2.600) + '<ellipse cx="32" cy="38" rx="3.500" ry="2.400" fill="' + K + '" stroke="none"/>' + p("M32 40v3M27 44q5 4 10 0")],
    outside: ["Play outside", "", "home", c(52, 12, 7, Y) + p("M25 40h9v17h-9z", N) + c(29, 27, 18, G) + p("M7 57h50") + p("M22 22a9 9 0 0 1 6-5", "", ' stroke="' + W + '"')],
    craft: ["Draw or make", "", "home", p("M32 9C16 9 5 19 5 33c0 13 10 22 23 22 6 0 6-6 4-10-1-4 2-6 6-6h10c7 0 11-4 11-10C59 17 46 9 32 9z", C) + c(20, 22, 4.500, R) + c(33, 17, 4.500, B) + c(46, 23, 4.500, G) + c(15, 35, 4.500, Y)],
    music: ["Music", "", "home", p("M24 47V15l27-6v31") + p("M24 15l27-6v9l-27 6z", P) + '<ellipse cx="17" cy="48" rx="8" ry="6" fill="' + P + '"/><ellipse cx="44" cy="41" rx="8" ry="6" fill="' + P + '"/>'],
    screen: ["Screen time", "", "home", p("M32 48v8M21 56h22") + r(6, 10, 52, 38, 6, P) + r(12, 16, 40, 26, 3, L) + p("M27 22l13 7-13 7z", O)],
    chores: ["Do a chore", "", "home", p("M49 6L33 32", "", ' stroke-width="8"') + '<path d="M49 6L33 32" fill="none" stroke="' + N + '" stroke-width="3.500"/>' + p("M22 32l19 11-7 16C24 59 12 54 7 46c7-2 12-7 15-14z", Y) + p("M20 45l-4 8M28 49l-3 8") + p("M23 27l21 12-3 6-21-12z", R)],
    pet: ["Feed the pet", "", "home", '<ellipse cx="13" cy="29" rx="6" ry="8" fill="' + N + '"/><ellipse cx="25" cy="16" rx="6" ry="8.500" fill="' + N + '"/><ellipse cx="40" cy="16" rx="6" ry="8.500" fill="' + N + '"/><ellipse cx="51" cy="29" rx="6" ry="8" fill="' + N + '"/>' + p("M32 30c8 0 17 10 17 18 0 9-9 8-17 8s-17 1-17-8c0-8 9-18 17-18z", N)],
    quiet: ["Quiet time", "", "home", p("M11 38v-5a21 21 0 0 1 42 0v5") + r(6, 34, 13, 21, 6, P) + r(45, 34, 13, 21, 6, P)],
    medicine: ["Medicine", "", "home", r(16, 20, 32, 37, 6, O) + r(21, 8, 22, 12, 3, W) + r(16, 31, 32, 16, 0, W) + p("M32 34v10M27 39h10")],

    // Evening
    dinner: ["Dinner", "", "evening", c(32, 33, 17, W) + c(32, 33, 10, L) + p("M4 10v12c0 5 8 5 8 0V10M8 10v46") + p("M55 56V9c6 5 6 19 4 27h-4", S)],
    bath: ["Bath time", "", "evening", p("M54 32V13h-9v6") + p("M15 52l-3 6M49 52l3 6") + c(18, 25, 6, L) + c(29, 20, 8, L) + c(38, 27, 5, L) + p("M5 32h54v4c0 11-7 16-14 16H19C12 52 5 47 5 36z", B)],
    pyjamas: ["Pyjamas on", "Pajamas on", "evening", p("M22 9L10 15 3 45l10 3 5-18v25h28V30l5 18 10-3-7-30-12-6c-2 6-18 6-20 0z", P) + p("M35 25a8.500 8.500 0 1 0 6 13 8 8 0 0 1-6-13z", Y)],
    story: ["Story", "", "evening", p("M14 13a5 5 0 0 1 5-5h32v41H19a5 5 0 0 0-5 5z", P) + p("M14 53a5 5 0 0 0 5 4h32v-8H19a4 4 0 0 0-5 4z", W) + p("M33 17l3 6 6.500 1-4.700 4.600 1.100 6.500-5.900-3.100-5.900 3.100 1.100-6.500-4.700-4.600 6.500-1z", Y)],
    bed: ["Bedtime", "", "evening", p("M50 6a10 10 0 1 0 9 14 9 9 0 0 1-9-14z", Y) + r(9, 27, 18, 11, 5, W) + p("M5 37h54v11H5z", B) + p("M5 17v40M5 48h54v9", "", ' stroke-width="4"')],
    change: ["Something new", "", "evening", c(32, 32, 25, Y) + p("M23 26a9 9 0 1 1 12 9c-3 1-3 3-3 6", "", ' stroke-width="5"') + dot(32, 48, 3)],
  };
})();
