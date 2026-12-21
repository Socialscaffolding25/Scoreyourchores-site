/* Pocket money chart, chore chart with money, and savings chart maker. Loaded after printables.js.
   No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  var maxJobs = 8;
  var signs = { "£": "p", "$": "¢", "€": "c" };
  var dayLetters = ["M", "T", "W", "T", "F", "S", "S"];
  var buddies = [["mochi", "Mochi"], ["twinkle", "Twinkle"], ["pip", "Pip"], ["nimbus", "Nimbus"], ["bolt", "Bolt"], ["pebble", "Pebble"]];
  // Title, picture, pounds, dollars, times a week. Starting points only: every price can be changed.
  var jobs = [
    ["Make the bed", "bed", 0.1, 0.1, 7],
    ["Lay the table", "table", 0.2, 0.25, 5],
    ["Feed the pet", "paw", 0.1, 0.1, 7],
    ["Empty the dishwasher", "dishes", 0.3, 0.5, 4],
    ["Hoover the living room", "vacuum", 0.5, 1, 1],
    ["Wash the car", "sparkle", 2, 5, 1],
    ["Tidy the bedroom", "toys", 0.5, 1, 1],
    ["Bins out", "bin", 0.3, 0.5, 2],
    ["Wash up", "dishes", 0.3, 0.5, 4],
    ["Sweep the kitchen", "broom", 0.3, 0.5, 2],
    ["Fold the laundry", "shirt", 0.5, 1, 1],
    ["Water the plants", "plant", 0.2, 0.25, 2],
    ["Walk the dog", "paw", 1, 1, 3],
    ["Help cook dinner", "cook", 0.5, 1, 1],
    ["Clean the bathroom sink", "bath", 0.5, 1, 1],
    ["Mow the lawn", "plant", 3, 8, 1],
  ];
  // UK words, US words, picture, pounds, dollars, times a week. No price means a job they do as part of the family.
  var teenJobs = [
    ["Do your own laundry", "Do your own laundry", "shirt", 0, 0, 1],
    ["Clean up after dinner", "Clean up after dinner", "dishes", 0, 0, 3],
    ["Cook dinner for everyone", "Cook dinner for everyone", "cook", 2, 4, 1],
    ["Clean the bathroom", "Clean the bathroom", "bath", 2, 4, 1],
    ["Hoover the house", "Vacuum the house", "vacuum", 2, 4, 1],
    ["Wash the car", "Wash the car", "car", 4, 8, 1],
    ["Bins and recycling out", "Trash and recycling out", "bin", 0, 0, 2],
    ["Keep your room tidy", "Keep your room clean", "toys", 0, 0, 1],
    ["Change your bed sheets", "Change your bed sheets", "bed", 0, 0, 1],
    ["Mow the lawn", "Mow the lawn", "plant", 4, 10, 1],
    ["Walk the dog", "Walk the dog", "paw", 1, 1, 3],
    ["Food shop with a list", "Grocery run with a list", "list", 2, 4, 1],
    ["Clean out the fridge", "Clean out the fridge", "sparkle", 2, 4, 1],
    ["Clean the windows", "Wash the windows", "sparkle", 3, 6, 1],
    ["Weed the garden", "Pull the weeds", "plant", 3, 6, 1],
    ["Help with homework", "Help with homework", "book", 1, 2, 2],
  ];
  var words = { "£": ["Pocket money", "pocket money"], "$": ["Allowance", "allowance"], "€": ["Pocket money", "pocket money"] };

  // The page language decides the words. The kit already knows it, so ask it with a job it translates.
  var american = K.local("Lay the table") !== "Lay the table";
  function say(uk, us) {
    return american ? us : uk;
  }
  function number(text) {
    var n = parseFloat(String(text).replace(",", ".").replace(/[^0-9.]/g, ""));
    return n > 0 && n < 10000 ? Math.round(n * 100) / 100 : 0;
  }
  function money(n, sign) {
    if (n > 0 && n < 1) return Math.round(n * 100) + signs[sign];
    return sign + (n % 1 ? n.toFixed(2) : n);
  }
  function whole(n, sign) {
    return sign + (n % 1 ? n.toFixed(2) : n);
  }
  function owner(name, word) {
    name = name.trim();
    return name ? name + (/s$/i.test(name) ? "’ " : "’s ") + word : "My " + word;
  }
  function head(s, title, line, week) {
    return (
      '<div class="sheet-head">' + (s.buddy === "none" ? "" : K.buddySvg(s.buddy, "sheet-buddy")) + '<div class="sheet-title"><h2' + (title.length > 30 ? ' style="font-size:23pt"' : "") + ">" + K.esc(title) + "</h2><p>" + line + "</p></div>" +
      (week ? '<div class="sheet-week"><span>Week of</span><i></i></div>' : "") + "</div>"
    );
  }
  function open(s, shape) {
    var t = K.themes[s.theme];
    return '<div class="sheet sheet-' + shape + '" style="--strong:' + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + t.page + ";--border:" + t.border + '">';
  }
  function box(label, value, cls) {
    return '<div class="money-box ' + (cls || "") + '"><span>' + label + "</span><b>" + value + "</b></div>";
  }
  function most(s) {
    var paid = s.mode === "jobs" ? s.jobs.reduce(function (sum, j) { return sum + j.price * j.times; }, 0) : 0;
    return Math.round((paid + s.regular) * 100) / 100;
  }

  // On the teen chart a job with no price is one they do anyway. Elsewhere it is a blank to fill in by hand.
  function free(s, j) {
    return s.teen && s.mode === "jobs" && !j.price;
  }

  function jobSheet(s) {
    var t = K.themes[s.theme];
    var rows = s.jobs.length ? s.jobs : [{ title: "Your first job", icon: "star", price: 0, times: 7 }];
    var rowH = Math.max(10, Math.min(15, 106 / rows.length - 1.8));
    var line = { jobs: say("Do the job, tick a circle, then add it all up at the end of the week.", "Do the chore, check a circle, then add it all up at the end of the week."), set: say("Tick each job as you do it. All done? That’s ", "Check off each chore as you do it. All done? That’s ") + words[s.sign][1] + " day.", blank: say("Agree a price for each job, tick a circle each time, then add it all up.", "Agree on a price for each chore, check a circle each time, then add it all up.") }[s.mode];
    var priced = s.mode !== "set";
    var html = open(s, "landscape") + head(s, owner(s.name, s.word), line, true) +
      '<div class="money-grid' + (priced ? "" : " is-set") + '" style="--rowh:' + rowH + 'mm"><div class="grid-corner">' + say("Job", "Chore") + "</div>" +
      (priced ? '<div class="grid-day">Pays</div>' : "") + '<div class="grid-day">One circle each time you do it</div>' + (priced ? '<div class="grid-day">Earned</div>' : "");
    rows.forEach(function (j) {
      html += '<div class="grid-chore"><span class="chip">' + K.iconSvg(j.icon, t.strong) + "</span><span>" + K.esc(j.title) + "</span></div>";
      if (priced) html += '<div class="money-pays">' + (s.mode === "jobs" && j.price ? money(j.price, s.sign) : free(s, j) ? "<small>Not paid</small>" : s.sign + "<i></i>") + "</div>";
      html += '<div class="money-ticks">';
      for (var i = 0; i < j.times; i += 1) html += "<i>" + (j.times === 7 ? dayLetters[i] : "") + "</i>";
      html += "</div>";
      if (priced) html += '<div class="money-pays is-earned">' + (free(s, j) ? "" : s.sign + "<i></i>") + "</div>";
    });
    html += '</div><div class="money-sum">';
    if (s.mode === "set") {
      html += box(words[s.sign][0], s.regular ? whole(s.regular, s.sign) : s.sign + "<i></i>") + '<em>+</em>' + box("Extra jobs", s.sign + "<i></i>");
    } else {
      if (s.regular) html += box("Every week", whole(s.regular, s.sign)) + "<em>+</em>";
      html += box(say("From jobs", "From chores"), s.sign + "<i></i>");
    }
    html += "<em>=</em>" + box("Total", s.sign + "<i></i>", "is-total") + '<span class="money-gap"></span>' + box("Save", s.sign + "<i></i>", "is-pot") + box("Spend", s.sign + "<i></i>", "is-pot") + box("Give", s.sign + "<i></i>", "is-pot");
    return html + '</div><div class="sheet-foot"><div class="sheet-goal">' + K.iconSvg("gift", t.strong) + "<span>Saving for</span><i>" + K.esc(s.goal) + "</i></div>" + K.footer(t) + "</div></div>";
  }

  function savingSheet(s) {
    var t = K.themes[s.theme];
    var cols = s.steps === 10 ? 4 : 5;
    var dot = s.steps === 10 ? 38 : s.steps === 20 ? 28 : 25;
    var lines = s.steps === 10 ? 5 : 4;
    var html = open(s, "portrait") + head(s, owner(s.name, "Savings Chart"), "Each time your savings reach the next number, fill it in.") +
      '<div class="reward-goal">' + K.iconSvg("gift", "#fff") + "<div><span>Saving for</span><strong>" + K.esc(s.goal.trim() || "Something special") + '</strong></div><strong class="money-goal">' + (s.amount ? whole(s.amount, s.sign) : s.sign + " …") + "</strong></div>" +
      '<div class="reward-grid is-savings" style="--cols:' + cols + ";--dot:" + dot + 'mm">';
    for (var i = 1; i <= s.steps; i += 1) {
      var at = Math.round((s.amount * i * 100) / s.steps) / 100;
      html += '<div class="reward-dot' + (i === s.steps ? " is-star" : "") + '"><span>' + (s.amount ? whole(at, s.sign) : i) + "</span></div>";
    }
    html += '</div><div class="money-log"><b>Date</b><b>Money in</b><b>Saved so far</b>';
    for (var r = 0; r < lines; r += 1) html += "<i></i><i>" + s.sign + "</i><i>" + s.sign + "</i>";
    return html + '</div><div class="sheet-foot">' + K.footer(t) + "</div></div>";
  }

  function mount(root) {
    var saving = root.getAttribute("data-money") === "saving";
    var sign = signs[root.getAttribute("data-sign")] ? root.getAttribute("data-sign") : /^en-(US|CA|AU|NZ)/i.test(navigator.language || "") ? "$" : "£";
    if (sign === "£" && /^en-(CA|AU|NZ)/i.test(navigator.language || "")) sign = "$";
    var teen = root.getAttribute("data-set") === "teen";
    var catalogue = teen ? teenJobs.map(function (j) { return { title: say(j[0], j[1]), icon: j[2], price: sign === "$" ? j[4] : j[3], times: j[5] }; }) : jobs.map(function (j) { return { title: K.local(j[0]), icon: j[1], price: sign === "$" ? j[3] : j[2], times: j[4] }; });
    var state = {
      name: "", goal: "", teen: teen, sign: sign, regular: 0, amount: saving ? 30 : 0, steps: 20, mode: "jobs",
      word: root.getAttribute("data-word") || "Pocket Money Chart",
      buddy: root.getAttribute("data-buddy") || "twinkle", theme: root.getAttribute("data-theme") || "lime", paper: K.defaultPaper(),
      jobs: catalogue.slice(0, 6).map(copy),
    };
    function copy(j) { return { title: j.title, icon: j.icon, price: j.price, times: j.times }; }
    var controls = document.createElement("div");
    controls.className = "maker-controls";
    var preview = document.createElement("div");
    preview.className = "maker-preview";
    var stage = document.createElement("div");
    stage.className = "maker-stage";
    preview.appendChild(stage);
    root.appendChild(controls);
    root.appendChild(preview);

    function text(label, key, holder, max, value, mode) {
      return K.field(label, '<input type="text" maxlength="' + max + '" autocomplete="off" data-k="' + key + '"' + (mode ? ' inputmode="decimal"' : "") + ' placeholder="' + holder + '" value="' + K.esc(value) + '" />');
    }
    function costLine() {
      var n = most(state);
      if (state.mode === "blank" || !n) return "";
      return state.mode === "set" ? "You pay " + whole(n, state.sign) + " a week, plus any extra jobs." : say("If every circle is ticked, this week costs you <strong>", "If every circle is checked, this week costs you <strong>") + whole(n, state.sign) + "</strong>.";
    }
    function jobControls() {
      var full = state.jobs.length >= maxJobs;
      var html = K.field("How does it work?", K.radios("How does it work", "mode", [["jobs", say("Pay for each job", "Pay for each chore")], ["set", "Set amount a week"], ["blank", "Write prices in"]], state.mode));
      html += K.field(
        say("Jobs (", "Chores (") + state.jobs.length + " of " + maxJobs + ")",
        '<div class="money-rows">' + state.jobs.map(function (j, i) {
          return '<div class="money-row"><b>' + K.esc(j.title) + "</b>" +
            (state.mode === "jobs" ? "<label>" + state.sign + '<input type="text" inputmode="decimal" maxlength="6" autocomplete="off" data-price="' + i + '" aria-label="Pay for: ' + K.esc(j.title) + '" value="' + (j.price ? j.price.toFixed(2) : "") + '" /></label>' : "") +
            '<select data-times="' + i + '" aria-label="How often: ' + K.esc(j.title) + '">' + [1, 2, 3, 4, 5, 6, 7].map(function (n) { return '<option value="' + n + '"' + (n === j.times ? " selected" : "") + ">" + (n === 7 ? "Every day" : n === 1 ? "Once" : n + " times") + "</option>"; }).join("") + "</select>" +
            '<button type="button" data-off="' + i + '" aria-label="Remove: ' + K.esc(j.title) + '">×</button></div>';
        }).join("") + "</div>" + '<p class="money-cost" role="status">' + costLine() + "</p>"
      );
      html += K.field(
        say("Add a job", "Add a chore"),
        '<div class="chore-pick">' + catalogue.filter(function (c) { return !state.jobs.some(function (j) { return j.title === c.title; }); }).map(function (c) {
          return '<button type="button" data-add="' + K.esc(c.title) + '"' + (full ? " disabled" : "") + ">" + K.iconSvg(c.icon, "currentColor") + "<span>" + K.esc(c.title) + "</span></button>";
        }).join("") + '</div><form class="add-chore"><input type="text" maxlength="28" placeholder="' + say("Add your own job", "Add your own chore") + '" aria-label="' + say("Add your own job", "Add your own chore") + '" /><button type="submit"' + (full ? " disabled" : "") + ">Add</button></form>"
      );
      html += text((state.mode === "set" ? words[state.sign][0] + " each week (" : "Fixed amount every week, optional (") + state.sign + ")", "regular", state.mode === "set" ? "e.g. 5" : "e.g. 1", 6, state.regular || "", true);
      html += text("Saving for (optional)", "goal", "e.g. A new football", 28, state.goal);
      return html;
    }
    function renderControls() {
      var html = text("Child’s name", "name", "e.g. Mia", 16, state.name);
      if (saving) {
        html += text("Saving for", "goal", "e.g. A new bike", 28, state.goal);
        html += text("How much does it cost? (" + state.sign + ")", "amount", "e.g. 30", 7, state.amount || "", true);
        html += K.field("How many steps?", K.radios("How many steps", "steps", [[10, 10], [20, 20], [25, 25]], state.steps));
      } else html += jobControls();
      html += K.field("Currency", K.radios("Currency", "sign", [["£", "£"], ["$", "$"], ["€", "€"]], state.sign));
      html += K.field("Pick a Buddy", '<div class="buddy-pick" role="radiogroup" aria-label="Buddy">' + (teen ? [["none", "No Buddy"]] : []).concat(buddies).map(function (b) { return '<button type="button" role="radio" aria-checked="' + (state.buddy === b[0]) + '" data-buddy="' + b[0] + '">' + (b[0] === "none" ? K.iconSvg("close", "currentColor") : K.buddySvg(b[0])) + "<span>" + b[1] + "</span></button>"; }).join("") + "</div>");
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
      stage.innerHTML = saving ? savingSheet(state) : jobSheet(state);
      fit();
      var cost = controls.querySelector(".money-cost");
      if (cost) cost.innerHTML = costLine();
    }
    // Redrawing the controls would drop keyboard focus, so it goes back to the same control.
    function all(focusSelector) {
      renderControls();
      renderSheet();
      var again = focusSelector && controls.querySelector(focusSelector);
      if (again) again.focus({ preventScroll: true });
    }

    controls.addEventListener("input", function (e) {
      var key = e.target.getAttribute("data-k");
      if (e.target.hasAttribute("data-price")) state.jobs[+e.target.getAttribute("data-price")].price = number(e.target.value);
      else if (e.target.hasAttribute("data-times")) state.jobs[+e.target.getAttribute("data-times")].times = Number(e.target.value);
      else if (key === "regular" || key === "amount") state[key] = number(e.target.value);
      else if (key) state[key] = e.target.value;
      else return;
      renderSheet();
    });
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = e.target.querySelector("input").value.trim();
      if (!title || state.jobs.length >= maxJobs) return;
      if (!state.jobs.some(function (j) { return j.title.toLowerCase() === title.toLowerCase(); })) state.jobs.push({ title: title, icon: "star", price: state.sign === "$" ? 1 : 0.5, times: 1 });
      all(".add-chore input");
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      if (b.hasAttribute("data-off")) {
        state.jobs.splice(+b.getAttribute("data-off"), 1);
        return all(state.jobs.length ? "[data-off]" : "[data-add]");
      }
      if (b.hasAttribute("data-add")) {
        var found = catalogue.filter(function (c) { return c.title === b.getAttribute("data-add"); })[0];
        if (found && state.jobs.length < maxJobs) state.jobs.push(copy(found));
        return all("[data-add]:not([disabled])");
      }
      ["mode", "steps", "sign", "buddy", "theme", "paper"].some(function (key) {
        var value = b.getAttribute("data-" + key);
        if (value === null) return false;
        state[key] = key === "steps" ? Number(value) : value;
        all("button[data-" + key + '="' + value + '"]');
        return true;
      });
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-money]"), mount);
})();
