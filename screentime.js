/* Screen time contract and tokens. Loaded after printables.js. No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  var amounts = [["30", "30 min"], ["45", "45 min"], ["60", "1 hour"], ["90", "1½ hours"], ["120", "2 hours"], ["", "Write it in"]];
  var tokenSizes = [["10", "10 min"], ["15", "15 min"], ["30", "30 min"], ["mix", "A mix"]];
  var themeOrder = ["grape", "sky", "lime", "sunshine", "orange", "bubblegum"];
  var buddies = ["twinkle", "mochi", "bolt", "pip", "nimbus", "pebble"];

  // Each box on the contract: its heading, how many lines fit, and the lines to choose from. The first few start ticked.
  var boxes = {
    before: {
      title: "Before screens, I will",
      ask: "Before screens",
      max: 5,
      start: 4,
      add: "Add your own",
      lines: ["Do my homework", "Do my chores", "Pack my bag for tomorrow", "Play outside or get moving", "Read for 15 minutes", "Brush my teeth", "Make my bed"],
    },
    off: {
      title: "Screens stay off",
      ask: "Screens stay off",
      max: 5,
      start: 4,
      add: "Add your own",
      lines: ["At mealtimes", "For the last hour before bed", "In bedrooms overnight", "When a grown-up says time’s up", "When we have visitors", "On the way to school"],
    },
    earn: {
      title: "I can earn extra time by",
      ask: "Ways to earn extra",
      max: 3,
      start: 2,
      add: "Add your own",
      lines: ["Doing chores without a reminder", "Turning it off first time", "Being kind to my family", "Trying something new without a screen"],
    },
    adults: {
      title: "Grown-ups will",
      ask: "Grown-ups will",
      max: 3,
      start: 3,
      add: "Add your own",
      lines: ["Give a 5-minute warning", "Put our phones away at meals too", "Ask what you’re playing and join in", "Keep to the same rules every day"],
    },
  };
  var boxNames = Object.keys(boxes);
  var boxIcons = { before: "check", off: "moon", earn: "star", adults: "family" };

  function vars(id) {
    var t = K.themes[id];
    return "--strong:" + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + t.page + ";--border:" + t.border;
  }
  function amount(value) {
    var found = amounts.filter(function (a) { return a[0] === value && value; })[0];
    return found ? "<strong>" + found[1].replace("min", "minutes") + "</strong>" : "<i></i>";
  }

  function contract(s) {
    var t = K.themes[s.theme];
    var html =
      '<div class="sheet sheet-portrait sheet-pact" style="' + vars(s.theme) + '"><div class="sheet-head">' + K.buddySvg(s.buddy, "sheet-buddy") +
      '<div class="sheet-title"><h2>' + (s.name.trim() ? "Screen Time Contract for " + K.esc(s.name.trim()) : "Our Screen Time Contract") + "</h2><p>We made these rules together.</p></div></div>" +
      '<div class="pact-times"><div><span>School days</span>' + amount(s.school) + "</div><div><span>Weekends and days off</span>" + amount(s.weekend) + "</div></div>" +
      '<div class="pact-grid">';
    boxNames.forEach(function (key) {
      html += '<div class="pact-box"><h3><span class="chip">' + K.iconSvg(boxIcons[key], t.strong) + "</span>" + boxes[key].title + "</h3><ul" + (s[key].filter(function (line) { return line.length > 26; }).length > 2 ? ' class="is-tight"' : "") + ">";
      s[key].forEach(function (line) { html += "<li>" + K.esc(line) + "</li>"; });
      // Lines to write on by hand: one spare, or a whole box of them when little is ticked.
      var spare = Math.min(boxes[key].max - s[key].length, Math.max(1, boxes[key].start - s[key].length));
      for (var i = 0; i < spare; i += 1) html += '<li class="is-blank"></li>';
      html += "</ul></div>";
    });
    return (
      html + '</div><p class="pact-oops"><b>If a rule gets broken:</b> ' + (s.oops.trim() ? K.esc(s.oops.trim()) : "<i></i>") + "</p>" +
      '<div class="pact-sign"><p><i></i>Signed</p><p><i></i>Signed (grown-up)</p><p><i></i>We’ll look at this again on</p></div>' +
      '<div class="sheet-foot">' + K.footer(t) + "</div></div>"
    );
  }

  function tokens(s) {
    var html = '<div class="sheet sheet-portrait sheet-tokens" style="' + vars("grape") + '"><p class="coupon-cut">Cut along the dashed lines. Hand one over to use it.</p><div class="token-grid">';
    for (var i = 0; i < 24; i += 1) {
      var minutes = s.token === "mix" ? (i < 12 ? 10 : i < 20 ? 15 : 30) : Number(s.token);
      html +=
        '<div class="token" style="' + vars(themeOrder[(i + Math.floor(i / 4)) % 6]) + '">' + K.buddySvg(buddies[(i + Math.floor(i / 4)) % 6], "token-buddy") +
        "<div><strong>" + minutes + "</strong><b>minutes</b></div><span>" + (s.name.trim() ? "Screen time for " + K.esc(s.name.trim()) : "Screen time") + "</span></div>";
    }
    return html + '</div><div class="sheet-foot">' + K.footer(K.themes.grape) + "</div></div>";
  }

  function mount(root) {
    var state = {
      make: root.getAttribute("data-make") === "tokens" ? "tokens" : "contract",
      name: "",
      school: "60",
      weekend: "90",
      token: "15",
      oops: "We talk about it, then start fresh the next day.",
      theme: root.getAttribute("data-theme") || "sky",
      buddy: root.getAttribute("data-buddy") || "bolt",
      paper: K.defaultPaper(),
    };
    boxNames.forEach(function (key) { state[key] = boxes[key].lines.slice(0, boxes[key].start); });

    var controls = document.createElement("div");
    controls.className = "maker-controls";
    var preview = document.createElement("div");
    preview.className = "maker-preview";
    var stage = document.createElement("div");
    stage.className = "maker-stage";
    preview.appendChild(stage);
    root.appendChild(controls);
    root.appendChild(preview);

    function picker(key) {
      var box = boxes[key];
      var chosen = state[key];
      var full = chosen.length >= box.max;
      var all = box.lines.concat(chosen.filter(function (line) { return box.lines.indexOf(line) < 0; }));
      return K.field(
        box.ask + " (" + chosen.length + " of " + box.max + ")",
        '<div class="chore-pick">' +
          all
            .map(function (line, i) {
              var on = chosen.indexOf(line) >= 0;
              return '<button type="button" aria-pressed="' + on + '" data-box="' + key + '" data-line="' + i + '"' + (!on && full ? " disabled" : "") + "><span>" + K.esc(line) + "</span></button>";
            })
            .join("") +
          '</div><form class="add-chore" data-box="' + key + '"><input type="text" maxlength="36" placeholder="' + box.add + '" aria-label="' + box.add + ": " + box.ask + '" /><button type="submit"' + (full ? " disabled" : "") + ">Add</button></form>"
      );
    }
    function renderControls() {
      var html = K.field("What are you making?", K.radios("What are you making", "make", [["contract", "Contract"], ["tokens", "Tokens"]], state.make));
      html += K.field("Who’s it for? (optional)", '<input type="text" maxlength="18" autocomplete="off" data-k="name" placeholder="e.g. Ava and Leo" value="' + K.esc(state.name) + '" />');
      if (state.make === "contract") {
        html += K.field("School days", K.radios("Screen time on school days", "school", amounts, state.school));
        html += K.field("Weekends and days off", K.radios("Screen time at weekends", "weekend", amounts, state.weekend));
        html += boxNames.map(picker).join("");
        html += K.field("If a rule gets broken", '<input type="text" maxlength="70" autocomplete="off" data-k="oops" value="' + K.esc(state.oops) + '" />');
        html += K.field(
          K.colourWord,
          '<div class="theme-pick" role="radiogroup" aria-label="' + K.colourWord + '">' +
            Object.keys(K.themes)
              .map(function (id) {
                return '<button type="button" role="radio" aria-checked="' + (state.theme === id) + '" aria-label="' + K.themes[id].name + '" data-theme="' + id + '" style="--sw:' + K.themes[id].main + '"></button>';
              })
              .join("") +
            "</div>"
        );
      } else {
        html += K.field("Each token is worth", K.radios("Each token is worth", "token", tokenSizes, state.token));
      }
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
      stage.innerHTML = state.make === "tokens" ? tokens(state) : contract(state);
      fit();
    }
    // Redrawing the controls would drop keyboard focus, so it goes back to the same control.
    function all(focusSelector) {
      renderControls();
      renderSheet();
      var again = focusSelector && controls.querySelector(focusSelector);
      if (again) again.focus();
    }

    controls.addEventListener("input", function (e) {
      var key = e.target.getAttribute("data-k");
      if (!key) return;
      state[key] = e.target.value;
      renderSheet();
    });
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      var key = e.target.getAttribute("data-box");
      var line = e.target.querySelector("input").value.trim();
      if (!line || state[key].length >= boxes[key].max) return;
      var known = boxes[key].lines.filter(function (l) { return l.toLowerCase() === line.toLowerCase(); })[0] || line;
      if (state[key].indexOf(known) < 0) state[key].push(known);
      all('form[data-box="' + key + '"] input');
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      var key = b.getAttribute("data-box");
      if (key) {
        var line = b.textContent;
        var at = state[key].indexOf(line);
        if (at >= 0) state[key].splice(at, 1);
        else if (state[key].length < boxes[key].max) state[key].push(line);
        all('button[data-box="' + key + '"][data-line="' + b.getAttribute("data-line") + '"]');
        // A line of your own disappears from the list when it's taken off, so stay in that box.
        if (!controls.contains(document.activeElement)) controls.querySelector('form[data-box="' + key + '"] input').focus();
        return;
      }
      ["make", "school", "weekend", "token", "theme", "paper"].some(function (name) {
        var value = b.getAttribute("data-" + name);
        if (value === null) return false;
        state[name] = value;
        all("[data-" + name + '="' + value + '"]');
        return true;
      });
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-screentime]"), mount);
})();
