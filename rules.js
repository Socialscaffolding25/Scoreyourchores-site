/* House rules poster: up to eight rules with pictures, a reason or what happens next, and lines to sign.
   Loaded after printables.js. No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  // The page language decides the words. The kit already knows it, so ask it with a job it translates.
  var american = K.local("Lay the table") !== "Lay the table";
  function say(uk, us) {
    return american ? us : uk;
  }
  var most = 8;
  // Rule, picture, why we have it, what happens if we forget.
  var rules = [
    ["Use kind words", "heart", "So everyone feels good at home", "Say sorry, then try the words again"],
    ["Keep hands and feet to yourself", "hand", "So nobody gets hurt", "Stop, check they’re OK, take a quiet break"],
    ["Use an inside voice", "sound", "So we can all hear, think and rest", "Try it again, quietly this time"],
    [say("Tidy up when you finish playing", "Clean up when you finish playing"), "toys", "So we can find it all next time", "Those toys have a rest until tomorrow"],
    ["Listen when someone is talking", "smile", "So everyone gets a turn", "Wait, then have your turn"],
    ["Ask a grown-up before you go out", "shield", "So we always know you’re safe", "Come back in and ask first"],
    ["Walk inside, run outside", "shoe", "So nobody trips", "Go back and walk it"],
    ["Say please and thank you", "star", "So people know you noticed", "Ask again with the missing word"],
    ["Wash hands before we eat", "bath", "So we don’t share germs", "Back to the sink, then eat"],
    ["Be gentle with our pets", "paw", "So they feel safe with us", "Give them some space"],
    ["Tell the truth", "check", "So we can trust each other", "Tell the real story and we’ll fix it together"],
    ["Ask before you borrow", "swap", "So things don’t go missing", "Give it back, then ask"],
    [say("Jobs before screens", "Chores before screens"), "tablet", "So the work is shared", say("Screens wait until the job is done", "Screens wait until the chore is done")],
    ["No screens at the table", "phone", "So we can talk to each other", "The screen waits in another room"],
    ["Everyone helps at home", "broom", "So nobody does it all", say("Do your job, then carry on", "Do your chore, then carry on")],
    ["Knock before you come in", "lock", "So everyone gets some privacy", "Step out, knock and wait"],
    ["Stay in bed after lights out", "moon", "So our bodies can rest", "A quiet walk back to bed"],
    ["Tell us where you are going", "clock", "So nobody worries", "Home earlier next time"],
    ["Phones charge in the kitchen at night", "bell", "So everyone sleeps", "The phone goes to bed earlier tomorrow"],
    ["Leave the kitchen as you found it", "dishes", "So the next person can cook", "Clean it before you do anything else"],
    ["Disagree without shouting", "help", "So we can work it out", "Take ten minutes, then talk again"],
  ];
  var sets = { little: ["Under 5", [1, 2, 3]], middle: ["5 to 8", [0, 1, 4, 3, 5]], older: ["9 to 12", [0, 10, 11, 12, 13, 15]], teen: ["Teens", [17, 18, 19, 14, 15, 20]] };
  var order = ["orange", "sky", "lime", "grape", "bubblegum", "sunshine"];
  var buddies = [["mochi", "Mochi"], ["twinkle", "Twinkle"], ["pip", "Pip"], ["nimbus", "Nimbus"], ["bolt", "Bolt"], ["pebble", "Pebble"]];

  function mount(root) {
    var state = { title: root.getAttribute("data-rules") || "Our House Rules", set: "middle", on: [], own: [], show: "why", notes: { why: {}, next: {} }, sign: "yes", look: "bright", theme: "grape", buddy: root.getAttribute("data-buddy") || "mochi", paper: K.defaultPaper() };
    state.on = start("middle");
    function start(set) {
      return sets[set][1].map(function (i) { return rules[i][0]; });
    }
    // Chosen rules keep the order they were picked in, so parents can decide what comes first.
    function chosen() {
      return state.on.map(function (text) { return rules.filter(function (r) { return r[0] === text; })[0] || [text, "star", "", ""]; });
    }
    function note(r) {
      if (state.show === "rules") return "";
      var typed = state.notes[state.show][r[0]];
      return typed === undefined ? r[state.show === "why" ? 2 : 3] : typed;
    }
    function vars(id) {
      var t = K.themes[id];
      return "--strong:" + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + (state.look === "ink" ? "#fff" : t.page) + ";--border:" + t.border;
    }

    function sheet() {
      var list = chosen();
      var room = state.sign === "yes" ? 201 : 224;
      var height = Math.min(44, room / Math.max(list.length, 1) - 3.2);
      var title = state.title.trim() || "Our House Rules";
      // One size for every rule, set by the longest one so that none of them wraps.
      var longest = list.reduce(function (n, r) { return Math.max(n, r[0].length); }, 0);
      var size = Math.min(longest < 25 ? 25 : longest < 32 ? 22 : longest < 39 ? 18.5 : 16, height * (state.show === "rules" ? 1.1 : 0.95));
      return '<div class="sheet sheet-portrait sheet-rules is-' + state.look + '" style="' + vars(state.theme) + ";--rowh:" + height.toFixed(2) + "mm;--rule:" + size.toFixed(1) + 'pt"><div class="sheet-head">' + K.buddySvg(state.buddy, "sheet-buddy") +
        '<div class="sheet-title"><h2' + (title.length > 18 ? ' style="font-size:27pt"' : "") + ">" + K.esc(title) + "</h2><p>We made these together. Grown-ups follow them too.</p></div></div><ol>" +
        list.map(function (r, i) {
          var id = order[i % order.length], more = note(r);
          return '<li style="' + vars(id) + '"><b>' + K.iconSvg(r[1], K.themes[id].strong) + "</b><div><strong>" + K.esc(r[0]) + "</strong>" + (state.show === "rules" ? "" : "<span>" + (state.show === "next" ? "<em>If we forget:</em> " : "") + (more ? K.esc(more) : "<i></i>") + "</span>") + "</div></li>";
        }).join("") + "</ol>" +
        (state.sign === "yes" ? '<div class="rules-sign"><h3>We all agree</h3><div><i></i><i></i><i></i><i></i></div></div>' : "") +
        '<div class="sheet-foot">' + K.footer(K.themes[state.theme]) + "</div></div>";
    }

    var controls = document.createElement("div");
    controls.className = "maker-controls";
    var preview = document.createElement("div");
    preview.className = "maker-preview";
    var stage = document.createElement("div");
    stage.className = "maker-stage";
    preview.appendChild(stage);
    root.appendChild(controls);
    root.appendChild(preview);

    function renderControls() {
      var full = state.on.length >= most, html = "";
      html += K.field("Title", '<input type="text" maxlength="28" autocomplete="off" data-k="title" value="' + K.esc(state.title) + '" />');
      html += K.field("How old are your kids?", K.radios("How old are your kids", "set", Object.keys(sets).map(function (id) { return [id, sets[id][0]]; }), state.set));
      html += K.field("Rules (" + state.on.length + " of " + most + ")", '<div class="chore-pick">' + rules.map(function (r) {
        var on = state.on.indexOf(r[0]) >= 0;
        return '<button type="button" aria-pressed="' + on + '" data-rule="' + K.esc(r[0]) + '"' + (!on && full ? " disabled" : "") + ">" + K.iconSvg(r[1], "currentColor") + "<span>" + K.esc(r[0]) + "</span></button>";
      }).join("") + state.own.map(function (o) {
        return '<button type="button" aria-pressed="true" data-rule="' + K.esc(o) + '" aria-label="Remove: ' + K.esc(o) + '"><span>' + K.esc(o) + " ×</span></button>";
      }).join("") + "</div>");
      html += K.field("Write your own", '<form class="add-chore"><input type="text" maxlength="46" placeholder="e.g. One treat after dinner" aria-label="Write your own rule" /><button type="submit"' + (full ? " disabled" : "") + ">Add</button></form>");
      html += K.field("Under each rule", K.radios("Under each rule", "show", [["rules", "Nothing"], ["why", "Why we have it"], ["next", "What happens if we forget"]], state.show) +
        (state.show === "rules" ? "" : '<div class="time-list rule-notes">' + chosen().map(function (r) { return "<label><span>" + K.esc(r[0]) + '</span><input type="text" maxlength="54" autocomplete="off" data-note="' + K.esc(r[0]) + '" value="' + K.esc(note(r)) + '" /></label>'; }).join("") + '</div><p class="maker-note">Change any of these. Leave one empty and it prints as a line to write on.</p>'));
      html += K.field("Space for everyone to sign", K.radios("Space for everyone to sign", "sign", [["yes", "Yes"], ["no", "No"]], state.sign));
      html += K.field("Look", K.radios("Look", "look", [["bright", "Bright"], ["ink", "Save ink"]], state.look));
      html += K.field("Pick a Buddy", '<div class="buddy-pick" role="radiogroup" aria-label="Buddy">' + buddies.map(function (b) { return '<button type="button" role="radio" aria-checked="' + (state.buddy === b[0]) + '" data-buddy="' + b[0] + '">' + K.buddySvg(b[0]) + "<span>" + b[1] + "</span></button>"; }).join("") + "</div>");
      html += K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
      html += '<button type="button" class="button primary print-btn" data-print>Print the rules</button>';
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
      stage.innerHTML = sheet();
      fit();
    }
    // Redrawing would drop keyboard focus, so it goes back to the same control.
    function all(attribute, value) {
      renderControls();
      renderSheet();
      if (!attribute) return;
      var again = Array.prototype.filter.call(controls.querySelectorAll("button, input"), function (el) { return attribute === "own" ? el.matches(".add-chore input") : el.getAttribute(attribute) === String(value); })[0];
      if (again) again.focus({ preventScroll: true });
    }
    controls.addEventListener("input", function (e) {
      var el = e.target;
      if (el.hasAttribute("data-k")) state.title = el.value;
      else if (el.hasAttribute("data-note")) state.notes[state.show][el.getAttribute("data-note")] = el.value.trim();
      else return;
      renderSheet();
    });
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = e.target.querySelector("input").value.trim();
      var known = rules.map(function (r) { return r[0]; }).concat(state.own).filter(function (r) { return r.toLowerCase() === text.toLowerCase(); })[0];
      if (!text || state.on.length >= most || state.on.indexOf(known) >= 0) return;
      if (!known) state.own.push(text);
      state.on.push(known || text);
      all("own");
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      if (b.hasAttribute("data-rule")) {
        var rule = b.getAttribute("data-rule"), i = state.on.indexOf(rule), mine = state.own.indexOf(rule);
        if (i >= 0) state.on.splice(i, 1);
        else state.on.push(rule);
        if (mine >= 0) state.own.splice(mine, 1);
        return mine >= 0 ? all("own") : all("data-rule", rule);
      }
      if (b.hasAttribute("data-set")) {
        state.set = b.getAttribute("data-set");
        state.on = start(state.set).concat(state.own).slice(0, most);
        return all("data-set", state.set);
      }
      ["show", "sign", "look", "buddy", "paper"].some(function (key) {
        var value = b.getAttribute("data-" + key);
        if (value === null) return false;
        state[key] = value;
        all("data-" + key, value);
        return true;
      });
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-rules]"), mount);
})();
