/* Visual timetable, picture cards and now and next board. Loaded after printables.js and visual-pictures.js.
   No tracking. Names and photos stay on the page: nothing is uploaded. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  var PICS = window.__SYC_PICTURES;
  if (!K || !PICS) return;

  var us = document.documentElement.lang === "en-US" || (document.documentElement.lang !== "en-GB" && /^en-(US|CA)/i.test(navigator.language || ""));
  var MAX = 10;
  var groups = [["morning", "Morning"], ["out", "Out and about"], ["home", "At home"], ["evening", "Evening"]];
  // Ready-made days, so nobody starts with a blank page.
  var starts = {
    morning: ["Morning", "wake toilet dress breakfast teeth hair shoes bag"],
    school: ["After school", "home snack homework outside dinner screen"],
    bedtime: ["Bedtime", "dinner bath pyjamas teeth toilet story bed"],
    day: ["Whole day", "wake breakfast dress teeth play lunch park dinner bath bed"],
    blank: ["Blank", ""],
  };
  var boards = {
    now: us ? [["First", "Then"], ["First", "Next", "Then"]] : [["Now", "Next"], ["Now", "Next", "Later"]],
    first: [["First", "Then"], ["First", "Next", "Then"]],
  };
  var nextId = 1;

  function label(key) { return (us && PICS[key][1]) || PICS[key][0]; }
  function step(key) { return { id: nextId++, pic: key, label: label(key), time: "" }; }
  function steps(keys) { return keys.split(" ").filter(Boolean).map(step); }
  function picture(item) {
    if (item.photo) return '<img class="vis-photo" src="' + item.photo + '" alt="" />';
    return '<svg class="vis-pic" viewBox="0 0 64 64" aria-hidden="true">' + PICS[item.pic][3] + "</svg>";
  }
  function vars(id) {
    var t = K.themes[id];
    return "--strong:" + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + t.page + ";--border:" + t.border;
  }
  // "07:30" as a family would write it: 7:30 am in the US, 7:30am in the UK.
  function clock(time) {
    var m = /^(\d\d):(\d\d)/.exec(time);
    if (!m) return "";
    return (m[1] % 12 || 12) + ":" + m[2] + (us ? " " : "") + (m[1] < 12 ? "am" : "pm");
  }
  function title(s) {
    var name = s.name.trim();
    var what = s.start === "school" ? "After-School Plan" : { morning: "Morning", bedtime: "Bedtime" }[s.start] || "Day";
    return (name ? K.esc(name) + (/s$/i.test(name) ? "’ " : "’s ") : "My ") + what;
  }

  function timetable(s) {
    var n = s.steps.length || 8;
    var row = Math.min(38, 228 / n - 2.6);
    var html =
      '<div class="sheet sheet-portrait sheet-visual" style="' + vars(s.theme) + ";--row:" + row.toFixed(1) + 'mm"><div class="sheet-head">' + K.buddySvg(s.buddy, "sheet-buddy") +
      '<div class="sheet-title"><h2>' + title(s) + "</h2><p>" + (us ? "Start at the top. Check each one when it’s done." : "Start at the top. Tick each one when it’s done.") + "</p></div></div>" +
      '<ol class="vis-steps">';
    s.steps.forEach(function (item, i) {
      html +=
        '<li><b class="vis-num">' + (i + 1) + '</b><span class="vis-tile">' + picture(item) + '</span><strong class="vis-label' + (item.label.length > 15 ? " is-long" : "") + '">' + K.esc(item.label) + "</strong>" +
        (s.times === "on" ? '<span class="vis-time">' + (clock(item.time) || "<i></i>") + "</span>" : "") + '<i class="vis-done"></i></li>';
    });
    // Nothing chosen yet: a blank one to draw on.
    if (!s.steps.length) for (var i = 1; i <= n; i += 1) html += '<li><b class="vis-num">' + i + '</b><span class="vis-tile is-blank"></span><i class="vis-line"></i><i class="vis-done"></i></li>';
    return html + '</ol><div class="sheet-foot">' + K.footer(K.themes[s.theme]) + "</div></div>";
  }

  function cardPage(items, last) {
    var html = '<div class="sheet sheet-portrait sheet-viscards" style="' + vars("grape") + '"><p class="coupon-cut">Cut along the dashed lines. Stick them up in order, or use them on a ' + (us ? "first then" : "now and next") + ' board.</p><div class="viscard-grid">';
    items.forEach(function (item) {
      html += '<div class="viscard">' + (item ? picture(item) + "<strong" + (item.label.length > 13 ? ' class="is-long"' : "") + ">" + K.esc(item.label) + "</strong>" : "<em>Draw your own</em><i></i>") + "</div>";
    });
    return html + '</div><div class="sheet-foot">' + (last ? K.footer(K.themes.grape) : "") + "</div></div>";
  }
  function cards(s) {
    var items = s.which === "all" ? Object.keys(PICS).map(step) : s.steps.slice();
    while (items.length % 12 || !items.length) items.push(null);
    var pages = "";
    for (var i = 0; i < items.length; i += 12) pages += cardPage(items.slice(i, i + 12), i + 12 >= items.length);
    return '<div class="sheet-set">' + pages + "</div>";
  }

  function board(s) {
    var words = boards[s.words][s.size === "3" ? 1 : 0];
    var html = '<div class="sheet sheet-landscape sheet-board" style="' + vars(s.theme) + '">';
    if (s.name.trim()) html += '<h2 class="board-name">' + K.esc(s.name.trim()) + (/s$/i.test(s.name.trim()) ? "’" : "’s") + " Board</h2>";
    html += '<div class="board-row' + (words.length === 3 ? " is-three" : "") + '">';
    words.forEach(function (word, i) {
      var item = s.blank === "blank" ? null : s.steps[i];
      html +=
        (i ? '<svg class="board-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h16M12 5l7 7-7 7" fill="none" stroke="' + K.themes[s.theme].strong + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' : "") +
        '<div class="board-box"><h3>' + word + '</h3><div class="board-space">' + (item ? picture(item) + "<strong>" + K.esc(item.label) + "</strong>" : "") + "</div></div>";
    });
    return html + '</div><div class="sheet-foot">' + K.footer(K.themes[s.theme]) + "</div></div>";
  }

  function mount(root) {
    var from = function (name, otherwise) { return root.getAttribute("data-" + name) || otherwise; };
    var state = {
      make: from("make", "timetable"),
      name: "",
      start: from("start", "morning"),
      steps: [],
      group: "morning",
      times: "off",
      which: "mine",
      words: from("words", "now"),
      size: "2",
      blank: "filled",
      theme: from("theme", "sky"),
      buddy: from("buddy", "pip"),
      paper: K.defaultPaper(),
    };
    var wanted = from("steps", "") || starts[state.start][1];
    state.steps = steps(wanted);

    var controls = document.createElement("div");
    controls.className = "maker-controls";
    var preview = document.createElement("div");
    preview.className = "maker-preview";
    var stage = document.createElement("div");
    stage.className = "maker-stage";
    preview.appendChild(stage);
    root.appendChild(controls);
    root.appendChild(preview);
    var say = document.createElement("p");
    say.className = "vis-say";
    say.setAttribute("role", "status");
    root.appendChild(say);

    function used() { return state.make === "board" ? Number(state.size) : MAX; }
    function stepList() {
      var html = '<ol class="vis-list">';
      state.steps.forEach(function (item, i) {
        var name = K.esc(item.label || "step " + (i + 1));
        html +=
          "<li" + (i >= used() ? ' class="is-spare"' : "") + ' data-id="' + item.id + '"><span class="vis-thumb">' + picture(item) + '</span><input type="text" maxlength="22" autocomplete="off" data-label="' + item.id + '" value="' + K.esc(item.label) + '" aria-label="Words for step ' + (i + 1) + '" />' +
          '<button type="button" data-up="' + item.id + '" aria-label="Move ' + name + ' up"' + (i ? "" : " disabled") + ">↑</button>" +
          '<button type="button" data-down="' + item.id + '" aria-label="Move ' + name + ' down"' + (i < state.steps.length - 1 ? "" : " disabled") + ">↓</button>" +
          '<button type="button" data-off="' + item.id + '" aria-label="Take ' + name + ' off">×</button>' +
          (state.make === "timetable" && state.times === "on" ? '<label class="vis-when">Time <input type="time" data-time="' + item.id + '" value="' + item.time + '" /></label>' : "") + "</li>";
      });
      return html + "</ol>";
    }
    function renderControls() {
      var html = K.field("What are you making?", K.radios("What are you making", "make", [["timetable", us ? "Schedule" : "Timetable"], ["cards", "Picture cards"], ["board", us ? "First then board" : "Now and next board"]], state.make));
      var mine = state.make !== "cards" || state.which === "mine";
      if (state.make === "cards") html += K.field("Which cards?", K.radios("Which cards", "which", [["mine", "My steps"], ["all", "All " + Object.keys(PICS).length + " pictures"]], state.which));
      if (state.make === "board") {
        html += K.field("Boxes", K.radios("Boxes on the board", "size", [["2", boards[state.words][0].join(", ")], ["3", boards[state.words][1].join(", ")]], state.size));
        if (!us) html += K.field("Words", K.radios("Words on the board", "words", [["now", "Now and next"], ["first", "First and then"]], state.words));
        html += K.field("Pictures", K.radios("Pictures on the board", "blank", [["filled", "Print them on"], ["blank", "Leave it blank for cards"]], state.blank));
        mine = state.blank === "filled";
      }
      if (state.make !== "cards") html += K.field("Child’s name (optional)", '<input type="text" maxlength="14" autocomplete="off" data-k="name" placeholder="e.g. Mia" value="' + K.esc(state.name) + '" />');
      if (mine) {
        if (state.make !== "board") html += K.field("Start with", K.radios("Start with", "start", Object.keys(starts).map(function (id) { return [id, starts[id][0]]; }), state.start));
        html += K.field(state.make === "board" ? "On the board" : "Your steps, in order (" + state.steps.length + " of " + MAX + ")", stepList());
        if (state.make === "board") html += '<p class="maker-hint">The board uses the first ' + (state.size === "3" ? "three" : "two") + ". Use the arrows to move the ones you want to the top.</p>";
        var full = state.steps.length >= MAX;
        html += K.field(
          "Add a picture",
          '<div class="seg" role="radiogroup" aria-label="Kind of picture">' +
            groups.map(function (g) { return '<button type="button" role="radio" aria-checked="' + (state.group === g[0]) + '" data-group="' + g[0] + '">' + g[1] + "</button>"; }).join("") +
            '</div><div class="vis-pick">' +
            Object.keys(PICS)
              .filter(function (key) { return PICS[key][2] === state.group; })
              .map(function (key) { return '<button type="button" data-add="' + key + '"' + (full ? " disabled" : "") + ">" + picture({ pic: key }) + "<span>" + label(key) + "</span></button>"; })
              .join("") +
            '</div><label class="vis-upload' + (full ? " is-off" : "") + '"><input type="file" accept="image/*" data-photo' + (full ? " disabled" : "") + " /><span>Use your own photo</span></label>" +
            '<p class="maker-hint">Photos stay on this device. They’re never uploaded.</p>'
        );
      }
      if (state.make === "timetable") html += K.field("Times", K.radios("Show times", "times", [["off", "No times"], ["on", "Show times"]], state.times));
      if (state.make !== "cards")
        html += K.field(
          K.colourWord,
          '<div class="theme-pick" role="radiogroup" aria-label="' + K.colourWord + '">' +
            Object.keys(K.themes).map(function (id) { return '<button type="button" role="radio" aria-checked="' + (state.theme === id) + '" aria-label="' + K.themes[id].name + '" data-theme="' + id + '" style="--sw:' + K.themes[id].main + '"></button>'; }).join("") +
            "</div>"
        );
      html += K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
      html += '<button type="button" class="button primary print-btn" data-print>Print or save as PDF</button>';
      html += '<p class="maker-note">Free, no sign-up. Choose “Save as PDF” in the print window to keep a copy.</p>';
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
      stage.innerHTML = state.make === "cards" ? cards(state) : state.make === "board" ? board(state) : timetable(state);
      fit();
    }
    // Redrawing the controls would drop keyboard focus, so it goes back to the same control, or the next best one.
    function all() {
      renderControls();
      renderSheet();
      for (var i = 0; i < arguments.length; i += 1) {
        var again = controls.querySelector(arguments[i]);
        if (again && !again.disabled) return again.focus();
      }
    }
    function at(id) { return state.steps.map(function (item) { return String(item.id); }).indexOf(String(id)); }
    function added(item) {
      state.steps.push(item);
      // On a full board a new picture would land out of sight, so it takes the last box.
      if (state.make === "board" && state.steps.length > used()) state.steps.splice(used() - 1, 0, state.steps.pop());
      say.textContent = (item.label || "Photo") + " added.";
    }

    controls.addEventListener("input", function (e) {
      var t = e.target;
      if (t.getAttribute("data-k")) state[t.getAttribute("data-k")] = t.value;
      else if (t.hasAttribute("data-label")) state.steps[at(t.getAttribute("data-label"))].label = t.value.trim();
      else if (t.hasAttribute("data-time")) state.steps[at(t.getAttribute("data-time"))].time = t.value;
      else return;
      renderSheet();
    });
    controls.addEventListener("change", function (e) {
      if (!e.target.hasAttribute("data-photo") || !e.target.files[0]) return;
      var url = URL.createObjectURL(e.target.files[0]);
      var img = new Image();
      img.onload = function () {
        // A square from the middle of the photo, small enough to print quickly.
        var side = Math.min(img.naturalWidth, img.naturalHeight);
        var canvas = document.createElement("canvas");
        canvas.width = canvas.height = Math.min(600, side);
        canvas.getContext("2d").drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        var item = { id: nextId++, photo: canvas.toDataURL("image/jpeg", 0.86), label: "", time: "" };
        if (state.steps.length >= MAX) return;
        added(item);
        all('[data-label="' + item.id + '"]');
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        say.textContent = "That photo couldn’t be opened. Try a JPG or PNG.";
      };
      img.src = url;
      e.target.value = "";
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      if (b.hasAttribute("data-add")) {
        if (state.steps.length < MAX) added(step(b.getAttribute("data-add")));
        return all('[data-add="' + b.getAttribute("data-add") + '"]', "[data-off]");
      }
      if (b.hasAttribute("data-off")) {
        var gone = at(b.getAttribute("data-off"));
        say.textContent = (state.steps[gone].label || "Photo") + " taken off.";
        state.steps.splice(gone, 1);
        var near = state.steps[Math.min(gone, state.steps.length - 1)];
        return all(near ? '[data-off="' + near.id + '"]' : "[data-add]", "[data-add]");
      }
      var up = b.hasAttribute("data-up");
      if (up || b.hasAttribute("data-down")) {
        var id = b.getAttribute(up ? "data-up" : "data-down");
        var i = at(id);
        var moved = state.steps.splice(i, 1)[0];
        state.steps.splice(i + (up ? -1 : 1), 0, moved);
        say.textContent = (moved.label || "Photo") + " is now number " + (at(id) + 1) + ".";
        return all("[data-" + (up ? "up" : "down") + '="' + id + '"]', "[data-" + (up ? "down" : "up") + '="' + id + '"]');
      }
      ["make", "start", "group", "times", "which", "words", "size", "blank", "theme", "paper"].some(function (name) {
        var value = b.getAttribute("data-" + name);
        if (value === null) return false;
        state[name] = value;
        if (name === "start") state.steps = steps(starts[value][1]);
        all("[data-" + name + '="' + value + '"]');
        return true;
      });
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-visual]"), mount);
})();
