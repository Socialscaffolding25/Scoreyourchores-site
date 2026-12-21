/* Behaviour chart maker: a week of goals, one goal with stickers, or a whole class. Loaded after printables.js.
   No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  var maxGoals = 5;
  var buddies = [["mochi", "Mochi"], ["twinkle", "Twinkle"], ["pip", "Pip"], ["nimbus", "Nimbus"], ["bolt", "Bolt"], ["pebble", "Pebble"]];
  var dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  // The page language decides the words. The kit already knows it, so ask it with a job it translates.
  var american = K.local("Lay the table") !== "Lay the table";
  function say(uk, us) {
    return american ? us : uk;
  }
  // The first three of each list are on the chart to begin with. All are written as what you want to see.
  var ages = {
    "3_4": ["3 to 4", [["Kind hands", "hand"], ["Stay in my own bed", "bed"], [say("Tidy up my toys", "Pick up my toys"), "toys"], ["Share and take turns", "family"], ["Sit at the table for meals", "table"], ["Brush my teeth, no fuss", "tooth"], ["Say please and thank you", "smile"], ["Hold hands near roads", "shoe"]]],
    "5_7": ["5 to 7", [["Listen the first time", "bell"], ["Kind words", "heart"], ["Get dressed by myself", "shirt"], ["Screens off when asked", "tablet"], ["Use a calm voice", "sound"], ["Stay in my own bed", "bed"], ["Read every day", "book"], ["Share and take turns", "family"]]],
    "8_10": ["8 to 10", [["Ready for school on time", "clock"], ["Homework before play", "book"], ["Kind to my family", "heart"], ["Screens off when asked", "tablet"], ["Keep trying when it’s hard", "mountain"], ["Use a calm voice", "sound"], ["Listen the first time", "bell"], [say("Tidy my bedroom", "Clean my room"), "bed"]]],
  };
  var classGoals = [["Listen the first time", "bell"], ["Kind hands and kind words", "heart"], [say("Put my hand up to speak", "Raise my hand to speak"), "hand"], ["Line up quietly", "shoe"], ["Try my best", "star"], [say("Tidy up after myself", "Clean up after myself"), "broom"]];

  function owner(name, word) {
    name = name.trim();
    return name ? name + (/s$/i.test(name) ? "’ " : "’s ") + word : "My " + word;
  }
  function open(s, shape, cls) {
    var t = K.themes[s.theme];
    return '<div class="sheet sheet-' + shape + " " + cls + '" style="--strong:' + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + t.page + ";--border:" + t.border + '">';
  }
  function head(s, title, line, week) {
    return (
      '<div class="sheet-head">' + K.buddySvg(s.buddy, "sheet-buddy") + '<div class="sheet-title"><h2' + (title.length > 28 ? ' style="font-size:23pt"' : "") + ">" + K.esc(title) + "</h2><p>" + line + "</p></div>" +
      (week ? '<div class="sheet-week"><span>Week of</span><i></i></div>' : "") + "</div>"
    );
  }
  function foot(s, label, value) {
    var t = K.themes[s.theme];
    return '<div class="sheet-foot">' + (label ? '<div class="sheet-goal">' + K.iconSvg("gift", t.strong) + "<span>" + label + "</span><i>" + K.esc(value) + "</i></div>" : "") + K.footer(t) + "</div></div>";
  }
  function strip(label, text) {
    return '<div class="reward-goal">' + K.iconSvg("star", "#fff") + "<div><span>" + label + "</span><strong>" + K.esc(text.trim() || "_______________") + "</strong></div></div>";
  }

  function weekSheet(s) {
    var t = K.themes[s.theme];
    var rows = s.goals.length ? s.goals : [["My first goal", "star"]];
    var days = dayNames.slice(0, s.days);
    var rowH = Math.min(34, 108 / rows.length - 1.8);
    var html = open(s, "landscape", "sheet-behave") + head(s, owner(s.name, s.word), "A star or a sticker each time you do it. Once you’ve earned it, it’s yours to keep.", true) +
      '<div class="sheet-grid" style="--rowh:' + rowH + "mm;grid-template-columns:78mm repeat(" + s.days + ',1fr)"><div class="grid-corner">My goals</div>';
    days.forEach(function (d) { html += '<div class="grid-day">' + d + "</div>"; });
    rows.forEach(function (g) {
      html += '<div class="grid-chore"><span class="chip">' + K.iconSvg(g[1], t.strong) + "</span><span>" + K.esc(g[0]) + "</span></div>";
      days.forEach(function () { html += '<div class="grid-box"><i></i></div>'; });
    });
    html += '</div><div class="behave-proud"><span>Something I’m proud of this week</span><i></i></div>';
    return html + foot(s, s.need + " stars =", s.reward);
  }

  function goalSheet(s) {
    var n = s.squares;
    var cols = n <= 10 ? 4 : n <= 20 ? 5 : 6;
    var dot = n <= 10 ? 38 : n <= 15 ? 32 : n <= 20 ? 30 : 25;
    var html = open(s, "portrait", "sheet-behave") + head(s, owner(s.name, s.word), "One sticker every time you do it. Fill them all to win!") + strip("My goal", s.goal) +
      '<div class="reward-grid" style="--cols:' + cols + ";--dot:" + dot + 'mm">';
    for (var i = 1; i <= n; i += 1) html += '<div class="reward-dot' + (i % 5 ? "" : " is-star") + '"><span>' + i + "</span></div>";
    html += '</div><div class="reward-prize">' + K.buddySvg(s.buddy, "prize-buddy") + "<div><strong>When every circle is full</strong><span>" + K.esc(s.reward.trim() || "_______________") + "</span></div></div>";
    return html + foot(s);
  }

  function classSheet(s) {
    var names = s.names.split(/\n/).map(function (n) { return n.trim().slice(0, 24); }).filter(Boolean).slice(0, 30);
    var count = Math.max(names.length, s.rows);
    var rowH = Math.min(14, 200 / count - 0.9);
    var html = open(s, "portrait", "sheet-behave is-class") + head(s, (s.room.trim() ? s.room.trim() + " " : "Our Class ") + s.word, "One star for each day you meet the goal. A new day is a new start.", true) + strip("Our goal", s.classGoal) +
      '<div class="class-grid" style="--rowh:' + rowH + 'mm"><b class="is-name">Name</b>';
    dayNames.slice(0, 5).forEach(function (d) { html += "<b>" + d + "</b>"; });
    html += "<b>Stars</b>";
    for (var i = 0; i < count; i += 1) {
      html += "<span>" + K.esc(names[i] || "") + "</span><i></i><i></i><i></i><i></i><i></i><i class=\"is-sum\"></i>";
    }
    return html + "</div>" + foot(s, "Our reward", s.classReward);
  }

  function mount(root) {
    var link = window.__SYC_LINK || {};
    var state = {
      kind: root.getAttribute("data-behaviour") || "week", name: (link.name || "").slice(0, 16), age: root.getAttribute("data-age") || "3_4",
      goals: [], goal: "", reward: (link.reward || root.getAttribute("data-reward") || "").slice(0, 30), days: 7, need: 15, squares: 10,
      room: "", names: "", rows: 24, classGoal: classGoals[0][0], classReward: say("Extra playtime", "Extra recess"), word: say("Behaviour Chart", "Behavior Chart"),
      buddy: buddies.some(function (b) { return b[0] === link.buddy; }) ? link.buddy : root.getAttribute("data-buddy") || "pip",
      theme: K.themes[link.theme] ? link.theme : root.getAttribute("data-theme") || "grape", paper: K.defaultPaper(),
    };
    function start() {
      state.goals = ages[state.age][1].slice(0, 3);
      state.goal = state.goals[0][0];
    }
    function targets() {
      var total = Math.max(1, state.goals.length) * state.days;
      return [5, 10, 15, 20, 25, 30].filter(function (n) { return n <= total; });
    }
    // Keeps the target reachable when goals or days are taken off.
    function settle() {
      var list = targets();
      if (list.indexOf(state.need) < 0) state.need = list[list.length - 1];
    }
    start();

    var controls = document.createElement("div");
    controls.className = "maker-controls";
    var preview = document.createElement("div");
    preview.className = "maker-preview";
    var stage = document.createElement("div");
    stage.className = "maker-stage";
    preview.appendChild(stage);
    root.appendChild(controls);
    root.appendChild(preview);

    function text(label, key, holder, max) {
      return K.field(label, '<input type="text" maxlength="' + max + '" autocomplete="off" data-k="' + key + '" placeholder="' + holder + '" value="' + K.esc(state[key]) + '" />');
    }
    function chips(list, on, full) {
      return '<div class="chore-pick">' + list.map(function (g) {
        var picked = on(g[0]);
        return '<button type="button" aria-pressed="' + picked + '" data-goal="' + K.esc(g[0]) + '" data-icon="' + g[1] + '"' + (full && !picked ? " disabled" : "") + ">" + K.iconSvg(g[1], "currentColor") + "<span>" + K.esc(g[0]) + "</span></button>";
      }).join("") + "</div>";
    }
    function agePick() {
      return K.field("Age", K.radios("Age", "age", Object.keys(ages).map(function (id) { return [id, ages[id][0]]; }), state.age));
    }
    function weekControls() {
      var full = state.goals.length >= maxGoals;
      var list = ages[state.age][1].concat(state.goals.filter(function (g) { return !ages[state.age][1].some(function (a) { return a[0] === g[0]; }); }));
      return agePick() +
        K.field("Goals (" + state.goals.length + " of " + maxGoals + ")", chips(list, function (title) { return state.goals.some(function (g) { return g[0] === title; }); }, full) +
          '<form class="add-chore"><input type="text" maxlength="32" placeholder="Add your own goal" aria-label="Add your own goal" /><button type="submit"' + (full ? " disabled" : "") + ">Add</button></form>") +
        K.field("Days", K.radios("Days", "days", [[7, "Mon to Sun"], [5, "Mon to Fri"]], state.days)) +
        K.field("Stars needed for the reward", K.radios("Stars needed for the reward", "need", targets().map(function (n) { return [n, n]; }), state.need)) +
        text("The reward", "reward", "e.g. Trip to the park", 30);
    }
    function goalControls() {
      return agePick() + K.field("The goal", chips(ages[state.age][1], function (title) { return state.goal === title; })) + text("Or write your own goal", "goal", "e.g. Kind hands", 32) +
        K.field("How many stickers?", K.radios("How many stickers", "squares", [[10, 10], [15, 15], [20, 20], [30, 30]], state.squares)) + text("The reward", "reward", "e.g. Trip to the park", 30);
    }
    function classControls() {
      return text("Class name (optional)", "room", say("e.g. Oak Class", "e.g. Room 12"), 18) + K.field("The goal", chips(classGoals, function (title) { return state.classGoal === title; })) + text("Or write your own goal", "classGoal", "e.g. Listen the first time", 32) +
        '<label class="field"><span class="field-label">Names, one on each line (optional)</span><textarea rows="5" data-k="names" placeholder="Leave empty to write them in by hand">' + K.esc(state.names) + "</textarea></label>" +
        K.field("Rows", K.radios("Rows", "rows", [[10, 10], [16, 16], [24, 24], [30, 30]], state.rows)) + text("Class reward", "classReward", say("e.g. Extra playtime", "e.g. Extra recess"), 30);
    }
    function renderControls() {
      var html = K.field("What kind of chart?", K.radios("What kind of chart", "kind", [["week", "Week chart"], ["goal", "One goal"], ["class", "Whole class"]], state.kind));
      if (state.kind !== "class") html += text("Child’s name", "name", "e.g. Mia", 16);
      html += { week: weekControls, goal: goalControls, "class": classControls }[state.kind]();
      html += K.field("Pick a Buddy", '<div class="buddy-pick" role="radiogroup" aria-label="Buddy">' + buddies.map(function (b) { return '<button type="button" role="radio" aria-checked="' + (state.buddy === b[0]) + '" data-buddy="' + b[0] + '">' + K.buddySvg(b[0]) + "<span>" + b[1] + "</span></button>"; }).join("") + "</div>");
      html += K.field(K.colourWord, '<div class="theme-pick" role="radiogroup" aria-label="' + K.colourWord + '">' + Object.keys(K.themes).map(function (id) { return '<button type="button" role="radio" aria-checked="' + (state.theme === id) + '" aria-label="' + K.themes[id].name + '" data-theme="' + id + '" style="--sw:' + K.themes[id].main + '"></button>'; }).join("") + "</div>");
      html += K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
      html += '<button type="button" class="button primary print-btn" data-print>Print or save as PDF</button>';
      html += '<p class="maker-note">Free, no sign-up. What you type stays on this page. Choose “Save as PDF” in the print window to keep a copy.</p>';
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
      stage.innerHTML = { week: weekSheet, goal: goalSheet, "class": classSheet }[state.kind](state);
      fit();
    }
    // Redrawing the controls would drop keyboard focus, so it goes back to the same control.
    function all(find) {
      settle();
      renderControls();
      renderSheet();
      var again = find && Array.prototype.filter.call(controls.querySelectorAll("button, input"), find)[0];
      if (again) again.focus({ preventScroll: true });
    }

    controls.addEventListener("input", function (e) {
      var key = e.target.getAttribute("data-k");
      if (!key) return;
      state[key] = e.target.value;
      if (key === "goal" || key === "classGoal") {
        Array.prototype.forEach.call(controls.querySelectorAll("[data-goal]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-goal") === state[key]); });
      }
      renderSheet();
    });
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = e.target.querySelector("input").value.trim();
      if (!title || state.goals.length >= maxGoals) return;
      if (!state.goals.some(function (g) { return g[0].toLowerCase() === title.toLowerCase(); })) state.goals.push([title, "star"]);
      all(function (el) { return el.matches(".add-chore input"); });
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      if (b.hasAttribute("data-goal")) {
        var title = b.getAttribute("data-goal");
        if (state.kind === "goal") state.goal = title;
        else if (state.kind === "class") state.classGoal = title;
        else {
          var at = state.goals.findIndex(function (g) { return g[0] === title; });
          if (at >= 0) state.goals.splice(at, 1);
          else if (state.goals.length < maxGoals) state.goals.push([title, b.getAttribute("data-icon")]);
        }
        return all(function (el) { return el.getAttribute("data-goal") === title; });
      }
      ["kind", "age", "days", "need", "squares", "rows", "buddy", "theme", "paper"].some(function (key) {
        var value = b.getAttribute("data-" + key);
        if (value === null) return false;
        state[key] = /^\d+$/.test(value) ? Number(value) : value;
        if (key === "age") start();
        all(function (el) { return el.getAttribute("data-" + key) === value; });
        return true;
      });
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-behaviour]"), mount);
})();
