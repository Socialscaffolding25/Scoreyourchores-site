/* Printable sticker sheet maker: reward stickers and potty training stickers. Loaded after printables.js.
   No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  var face = '<circle cx="50" cy="CY" r="4.6" fill="#231B3D"/><circle cx="70" cy="CY" r="4.6" fill="#231B3D"/><circle cx="48.6" cy="CZ" r="1.6" fill="#fff"/><circle cx="68.6" cy="CZ" r="1.6" fill="#fff"/><path d="M53 CS Q60 CQ 67 CS" fill="none" stroke="#231B3D" stroke-width="3.4" stroke-linecap="round"/>';
  function smile(y) {
    return face.replace(/CY/g, y).replace(/CZ/g, y - 1.8).replace(/CS/g, y + 8).replace("CQ", y + 15);
  }
  var art = {
    potty: '<path d="M34 54 C32 20 88 20 86 54 Z" fill="#9BD6FF" stroke="#1E6FB8" stroke-width="5" stroke-linejoin="round"/><path d="M26 60 H94 C94 86 82 100 60 100 C38 100 26 86 26 60 Z" fill="#3AA7F5" stroke="#1E6FB8" stroke-width="5" stroke-linejoin="round"/><rect x="17" y="50" width="86" height="15" rx="7.5" fill="#DDF0FF" stroke="#1E6FB8" stroke-width="5"/><rect x="38" y="98" width="44" height="10" rx="5" fill="#DDF0FF" stroke="#1E6FB8" stroke-width="4"/>' + smile(76),
    roll: '<path d="M88 40 V96 L98 90 L108 96 V44 Z" fill="#F2EEFF" stroke="#5A3FD6" stroke-width="5" stroke-linejoin="round"/><path d="M14 36 V84 C14 98 94 98 94 84 V36 Z" fill="#fff" stroke="#5A3FD6" stroke-width="5" stroke-linejoin="round"/><ellipse cx="54" cy="36" rx="40" ry="16" fill="#ECE7FF" stroke="#5A3FD6" stroke-width="5"/><ellipse cx="54" cy="36" rx="14" ry="5.5" fill="#C9A27A" stroke="#5A3FD6" stroke-width="4"/><g transform="translate(-6 0)">' + smile(66) + "</g>",
    rainbow: '<path d="M18 84 A42 42 0 0 1 102 84" fill="none" stroke="#F4579E" stroke-width="11"/><path d="M29 84 A31 31 0 0 1 91 84" fill="none" stroke="#FFC31F" stroke-width="11"/><path d="M40 84 A20 20 0 0 1 80 84" fill="none" stroke="#58C23A" stroke-width="11"/><g fill="#fff" stroke="#1E6FB8" stroke-width="4" stroke-linejoin="round"><path d="M10 96 a10 10 0 0 1 3 -19 a13 13 0 0 1 24 -1 a10 10 0 0 1 4 20 Z"/><path d="M79 96 a10 10 0 0 1 3 -19 a13 13 0 0 1 24 -1 a10 10 0 0 1 4 20 Z"/></g>',
    trophy: '<path d="M34 28 H16 C16 52 26 60 40 60 M86 28 H104 C104 52 94 60 80 60" fill="none" stroke="#A86B00" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 16 H88 V44 C88 64 76 74 60 74 C44 74 32 64 32 44 Z" fill="#FFC31F" stroke="#A86B00" stroke-width="5" stroke-linejoin="round"/><path d="M53 74 H67 V88 H53 Z" fill="#FFDB73" stroke="#A86B00" stroke-width="5" stroke-linejoin="round"/><rect x="36" y="88" width="48" height="15" rx="5" fill="#8F7BFF" stroke="#5A3FD6" stroke-width="5"/>' + smile(38),
  };
  // id, label, group. Group p shows on the potty page only.
  var pictures = [
    ["potty", "Potty", "p"], ["roll", K.local("Lay the table") === "Lay the table" ? "Loo roll" : "Toilet roll", "p"], ["twinkle", "Gold star", ""], ["trophy", "Trophy", ""], ["rainbow", "Rainbow", ""], ["heart", "Heart", ""],
    ["dinosaur", "Dinosaur", ""], ["unicorn", "Unicorn", ""], ["digger", "Digger", ""], ["mermaid", "Mermaid", ""], ["superhero", "Superhero", ""], ["rocket", "Rocket", ""], ["football", K.local("Lay the table") === "Lay the table" ? "Football" : "Soccer ball", ""], ["bunny", "Bunny", ""],
    ["mochi", "Mochi", ""], ["pip", "Pip", ""], ["nimbus", "Nimbus", ""], ["bolt", "Bolt", ""], ["pebble", "Pebble", ""],
  ];
  var buddies = { mochi: 1, pip: 1, nimbus: 1, bolt: 1, pebble: 1, twinkle: 1 };
  var words = {
    reward: ["Well done!", "Superstar", "Great job!", "Kind hands", "I did it!", "Good listening", "Wow!", "Great helper", "Brilliant!", "Good try!"],
    potty: ["I did it!", "Potty star", "Good try!", "Dry all day", "Clean hands", "Wow!", "Big kid!", "All by myself", "High five!", "Hooray!"],
  };
  var sizes = { small: [18, "Small, 18 mm"], medium: [28, "Medium, 28 mm"], large: [45, "Large, 45 mm"] };
  var gap = 2.5;
  var colours = ["orange", "sky", "lime", "bubblegum", "grape", "sunshine"];

  var ruler = document.createElement("canvas").getContext("2d");
  // Letters are placed one by one around the ring, so the words print the same in every browser.
  function ring(text, colour) {
    ruler.font = "700 100px Fredoka, Figtree, sans-serif";
    var radius = 35;
    var widths = Array.from(text).map(function (c) { return ruler.measureText(c).width / 100 + 0.05; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0);
    var size = Math.min(12.2, 132 / total);
    var at = -(total * size) / 2;
    return Array.from(text).map(function (c, i) {
      var middle = at + (widths[i] * size) / 2;
      at += widths[i] * size;
      return '<text x="50" y="' + (50 - radius) + '" transform="rotate(' + ((middle / radius) * 180 / Math.PI).toFixed(2) + ' 50 50)" text-anchor="middle" font-size="' + size.toFixed(2) + '" fill="' + colour + '">' + K.esc(c) + "</text>";
    }).join("");
  }
  function picture(id, x, side) {
    var svg = art[id] ? '<svg class="" viewBox="0 0 120 120">' + art[id] + "</svg>" : buddies[id] ? K.buddySvg(id) : K.motifSvg(id);
    return svg.replace('class=""', 'x="' + x + '" y="' + x + '" width="' + side + '" height="' + side + '"');
  }
  function sticker(id, text, theme, mm) {
    var t = K.themes[theme];
    // White words don't show up on yellow, so the yellow sticker has dark ones.
    var edge = theme === "sunshine" ? t.main : t.strong, ink = theme === "sunshine" ? "#5C3B00" : "#fff";
    var html = '<svg class="sticker" viewBox="0 0 100 100" style="width:' + mm + "mm;height:" + mm + 'mm" aria-hidden="true"><circle cx="50" cy="50" r="49.5" fill="' + edge + '"/>';
    if (!text) return html + '<circle cx="50" cy="50" r="43" fill="' + t.soft + '"/>' + picture(id, 19, 62) + "</svg>";
    html += '<circle cx="50" cy="50" r="31.5" fill="' + t.soft + '"/>' + ring(text, ink);
    [-24, 0, 24].forEach(function (a) {
      html += '<path transform="rotate(' + a + ' 50 50) translate(50 90)" d="M0 -4 L1.2 -1.3 L4 -1 L1.9 1 L2.5 3.9 L0 2.4 L-2.5 3.9 L-1.9 1 L-4 -1 L-1.2 -1.3 Z" fill="' + ink + '"/>';
    });
    return html + picture(id, 27, 46) + "</svg>";
  }

  function mount(root) {
    var set = root.getAttribute("data-stickers");
    var choices = pictures.filter(function (p) { return set === "potty" || p[2] !== "p"; });
    var state = {
      pics: (root.getAttribute("data-pics") || "twinkle").split(" "), words: words[set].slice(0, 6), own: "", size: "medium", paper: K.defaultPaper(),
    };
    var controls = document.createElement("div");
    controls.className = "maker-controls";
    var preview = document.createElement("div");
    preview.className = "maker-preview";
    var stage = document.createElement("div");
    stage.className = "maker-stage";
    preview.appendChild(stage);
    root.appendChild(controls);
    root.appendChild(preview);

    function count() {
      var mm = sizes[state.size][0], letter = state.paper === "letter";
      var cols = Math.floor(((letter ? 195.9 : 190) + gap) / (mm + gap)), rows = Math.floor(((letter ? 279.4 : 297) - 36 + gap) / (mm + gap));
      return cols * rows;
    }
    function sheet() {
      var mm = sizes[state.size][0];
      var list = state.size === "small" ? [] : state.own.trim() ? [state.own.trim()] : state.words;
      var html = '<div class="sheet sheet-portrait sheet-stickers' + (state.paper === "letter" ? " is-letter-size" : "") + '"><div class="sticker-grid" style="gap:' + gap + 'mm">';
      for (var i = 0, n = count(); i < n; i += 1) {
        html += sticker(state.pics[i % state.pics.length], list.length ? list[(i + Math.floor(i / list.length)) % list.length] : "", colours[(i + Math.floor(i / 6)) % 6], mm);
      }
      return html + '</div><div class="sheet-foot">' + K.footer(K.themes.orange) + "</div></div>";
    }
    function chips(key, list, last) {
      return '<div class="chore-pick">' + list.map(function (o) {
        var on = state[key].indexOf(o[0]) >= 0;
        return '<button type="button" aria-pressed="' + on + '" data-' + key + '="' + K.esc(o[0]) + '"' + (last && on && state[key].length === 1 ? " disabled" : "") + "><span>" + K.esc(o[1]) + "</span></button>";
      }).join("") + "</div>";
    }
    function renderControls() {
      var html = K.field("Size", K.radios("Size", "size", Object.keys(sizes).map(function (id) { return [id, sizes[id][1]]; }), state.size));
      html += K.field("Pictures, pick as many as you like", chips("pics", choices.map(function (p) { return [p[0], p[1]]; }), true));
      if (state.size === "small") html += '<p class="maker-note">Small stickers have a picture and no words, so the picture stays clear.</p>';
      else {
        html += K.field("Words", chips("words", words[set].map(function (w) { return [w, w]; })));
        html += K.field("Or use your own words", '<input type="text" maxlength="18" autocomplete="off" data-k="own" placeholder="e.g. Go Mia!" value="' + K.esc(state.own) + '" />');
      }
      html += K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
      html += '<button type="button" class="button primary print-btn" data-print>Print ' + count() + " stickers</button>";
      html += '<p class="maker-note">Free, no sign-up. In the print window, leave the scale at 100% so the sizes come out right. Choose “Save as PDF” to keep a copy.</p>';
      controls.innerHTML = html;
    }
    function fit() {
      var page = stage.firstChild;
      if (!page) return;
      page.style.transform = "none";
      var scale = Math.min(1, preview.clientWidth / page.offsetWidth);
      page.style.transform = "scale(" + scale + ")";
      stage.style.height = page.offsetHeight * scale + "px";
    }
    function renderSheet() {
      stage.setAttribute("data-paper", state.paper);
      stage.innerHTML = sheet();
      fit();
    }
    // Redrawing the controls would drop keyboard focus, so it goes back to the same control.
    function all(attribute, value) {
      renderControls();
      renderSheet();
      var again = Array.prototype.filter.call(controls.querySelectorAll("button"), function (b) { return attribute && b.getAttribute(attribute) === value; })[0];
      if (again) again.focus({ preventScroll: true });
    }
    controls.addEventListener("input", function (e) {
      if (e.target.getAttribute("data-k") !== "own") return;
      state.own = e.target.value;
      renderSheet();
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      ["pics", "words"].forEach(function (key) {
        var value = b.getAttribute("data-" + key);
        if (value === null) return;
        var at = state[key].indexOf(value);
        if (at >= 0) state[key].splice(at, 1);
        else state[key].push(value);
        if (key === "words") state.own = "";
        all("data-" + key, value);
      });
      ["size", "paper"].forEach(function (key) {
        var value = b.getAttribute("data-" + key);
        if (value === null) return;
        state[key] = value;
        all("data-" + key, value);
      });
    });
    window.addEventListener("resize", fit);
    all();
    // The letters are measured, so draw again once the font has arrived.
    if (document.fonts && document.fonts.load) document.fonts.load("700 20px Fredoka").then(renderSheet, function () {});
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-stickers]"), mount);
})();
