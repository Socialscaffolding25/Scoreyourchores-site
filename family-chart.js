/* Family chore chart and chore rota maker. Loaded after printables.js. No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  // One colour each, so young children can spot their own jobs.
  var personThemes = ["bubblegum", "sky", "lime", "orange", "grape", "sunshine"];
  var maxJobs = 8;
  var dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var dayLetters = ["M", "T", "W", "T", "F", "S", "S"];
  var jobs = [
    ["Lay the table", "table"],
    ["Clear the table", "table"],
    ["Load the dishwasher", "dishes"],
    ["Empty the dishwasher", "dishes"],
    ["Feed the pet", "paw"],
    ["Sweep the kitchen", "broom"],
    ["Bins out", "bin"],
    ["Wash up", "dishes"],
    ["Wipe the kitchen sides", "sparkle"],
    ["Tidy the living room", "toys"],
    ["Hoover the living room", "vacuum"],
    ["Sort the recycling", "bin"],
    ["Water the plants", "plant"],
    ["Fold the laundry", "shirt"],
    ["Help cook dinner", "cook"],
    ["Make packed lunches", "backpack"],
    ["Walk the dog", "paw"],
    ["Clean the bathroom sink", "bath"],
  ].map(function (j) {
    return { title: K.local(j[0]), icon: j[1] };
  });
  var modes = { daily: "Swap every day", weekly: "Swap every week", blank: "Write it in" };

  // Everyone moves down one job each day or week, so the unpopular jobs keep moving.
  function whoseTurn(row, column, count) {
    return (row + column) % count;
  }

  function nameSize(name, wide) {
    var n = name.length;
    if (wide) return n > 9 ? 11 : 13;
    return n > 10 ? 7 : n > 7 ? 8.5 : 10.5;
  }

  function sheet(s) {
    var t = K.themes[s.theme];
    var weekly = s.mode === "weekly";
    var columns = weekly ? ["Week 1", "Week 2", "Week 3", "Week 4"] : dayNames;
    var rows = s.jobs.length ? s.jobs : [{ title: "Your first job", icon: "star" }];
    var rowH = Math.max(11, Math.min(17, 120 / rows.length - 1.8));
    // "The Smith Family" + "Chore Chart", never "The Smith Family Family Chore Chart".
    var title = K.esc(s.title.trim() ? s.title.trim() + " " + s.word.replace(/^Family /, "") : "Our " + s.word);
    var line = weekly
      ? "Same jobs for a week, then everyone swaps. Tick each day as it’s done."
      : s.mode === "blank"
        ? "Write a name in each box, then tick it when the job’s done."
        : "Find your name, do the job, tick the circle.";
    var html =
      '<div class="sheet sheet-landscape" style="--strong:' + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + t.page + ";--border:" + t.border + '">' +
      '<div class="sheet-head">' + K.buddySvg(s.buddy, "sheet-buddy") +
      '<div class="sheet-title"><h2>' + title + "</h2><p>" + K.local(line) + "</p></div>" +
      '<div class="sheet-week"><span>' + (weekly ? "Starts on" : "Week of") + "</span><i></i></div></div>" +
      '<div class="sheet-grid' + (weekly ? " is-weekly" : "") + '" style="--rowh:' + rowH + 'mm"><div class="grid-corner">Job</div>';
    columns.forEach(function (c) {
      html += '<div class="grid-day">' + c + "</div>";
    });
    rows.forEach(function (job, row) {
      html += '<div class="grid-chore"><span class="chip">' + K.iconSvg(job.icon, t.strong) + "</span><span>" + K.esc(job.title) + "</span></div>";
      columns.forEach(function (_, column) {
        if (s.mode === "blank") {
          html += '<div class="grid-name is-blank"><b></b><i></i></div>';
          return;
        }
        var who = whoseTurn(row, column, s.count);
        var name = s.names[who].trim();
        var p = K.themes[personThemes[who]];
        html +=
          '<div class="grid-name" style="--strong:' + p.strong + ";--soft:" + p.soft + ";--border:" + p.border + '"><b style="font-size:' + nameSize(name, weekly) + 'pt">' + K.esc(name) + "</b>" +
          (weekly
            ? '<span class="day-dots">' + dayLetters.map(function (d) { return "<i>" + d + "</i>"; }).join("") + "</span>"
            : "<i></i>") +
          "</div>";
      });
    });
    return (
      html + '</div><div class="sheet-foot"><div class="sheet-goal">' + K.iconSvg("gift", t.strong) +
      "<span>Our treat</span><i>" + K.esc(s.goal) + "</i></div>" + K.footer(t) + "</div></div>"
    );
  }

  function field(label, inner) {
    var tag = inner.indexOf("<input") === 0 ? "label" : "div";
    return "<" + tag + ' class="field"><span class="field-label">' + label + "</span>" + inner + "</" + tag + ">";
  }
  function radios(label, name, options, current) {
    return (
      '<div class="seg" role="radiogroup" aria-label="' + label + '">' +
      options
        .map(function (o) {
          return '<button type="button" role="radio" aria-checked="' + (String(current) === String(o[0])) + '" data-' + name + '="' + o[0] + '">' + o[1] + "</button>";
        })
        .join("") +
      "</div>"
    );
  }

  function mount(root) {
    var state = {
      title: "",
      word: root.getAttribute("data-word") || "Family Chore Chart",
      buddy: root.getAttribute("data-buddy") || "twinkle",
      theme: root.getAttribute("data-theme") || "grape",
      mode: modes[root.getAttribute("data-mode")] ? root.getAttribute("data-mode") : "daily",
      count: 4,
      names: [K.local("Mum"), "Dad", "Child 1", "Child 2", "Child 3", "Child 4"],
      jobs: jobs.slice(0, 7),
      goal: "",
      paper: K.defaultPaper(),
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

    function renderControls() {
      var full = state.jobs.length >= maxJobs;
      var html = field("How many people?", radios("How many people", "count", [2, 3, 4, 5, 6].map(function (n) { return [n, n]; }), state.count));
      if (state.mode !== "blank") {
        html += field(
          "Names",
          '<div class="name-list">' +
            state.names
              .slice(0, state.count)
              .map(function (name, i) {
                return '<input type="text" maxlength="12" autocomplete="off" data-name="' + i + '" aria-label="Name ' + (i + 1) + '" style="border-left-color:' + K.themes[personThemes[i]].main + '" value="' + K.esc(name) + '" />';
              })
              .join("") +
            "</div>"
        );
      }
      html += field("Sharing the jobs", radios("Sharing the jobs", "mode", Object.keys(modes).map(function (m) { return [m, modes[m]]; }), state.mode));
      var list = jobs.concat(
        state.jobs.filter(function (j) {
          return !jobs.some(function (k) { return k.title === j.title; });
        })
      );
      html += field(
        "Jobs (" + state.jobs.length + " of " + maxJobs + ")",
        '<div class="chore-pick">' +
          list
            .map(function (j) {
              var on = state.jobs.some(function (k) { return k.title === j.title; });
              return '<button type="button" aria-pressed="' + on + '" data-job="' + K.esc(j.title) + '" data-icon="' + j.icon + '"' + (!on && full ? " disabled" : "") + ">" + K.iconSvg(j.icon, "currentColor") + "<span>" + K.esc(j.title) + "</span></button>";
            })
            .join("") +
          '</div><form class="add-chore"><input type="text" maxlength="28" placeholder="Add your own job" aria-label="Add your own job" /><button type="submit"' + (full ? " disabled" : "") + ">Add</button></form>"
      );
      html += field("Title (optional)", '<input type="text" maxlength="24" autocomplete="off" data-k="title" placeholder="e.g. The Smith Family" value="' + K.esc(state.title) + '" />');
      html += field("Our treat (optional)", '<input type="text" maxlength="30" autocomplete="off" data-k="goal" placeholder="e.g. Pizza night" value="' + K.esc(state.goal) + '" />');
      html += field(
        K.colourWord,
        '<div class="theme-pick" role="radiogroup" aria-label="' + K.colourWord + '">' +
          Object.keys(K.themes)
            .map(function (id) {
              return '<button type="button" role="radio" aria-checked="' + (state.theme === id) + '" aria-label="' + K.themes[id].name + '" data-theme="' + id + '" style="--sw:' + K.themes[id].main + '"></button>';
            })
            .join("") +
          "</div>"
      );
      html += field("Paper", radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
      html += '<button type="button" class="button primary print-btn" data-print>Print or save as PDF</button>';
      html += '<p class="maker-note">Free, no sign-up. The names stay on this page. Choose “Save as PDF” in the print window to keep a copy.</p>';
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
      stage.innerHTML = sheet(state);
      fit();
    }
    // Redrawing the controls would drop keyboard focus, so it goes back to the same control.
    function all(focusSelector) {
      renderControls();
      renderSheet();
      var again = focusSelector && controls.querySelector(focusSelector);
      if (again) again.focus();
    }

    controls.addEventListener("focusin", function (e) {
      if (e.target.hasAttribute("data-name")) e.target.select();
    });
    controls.addEventListener("input", function (e) {
      if (e.target.hasAttribute("data-name")) state.names[+e.target.getAttribute("data-name")] = e.target.value;
      else if (e.target.getAttribute("data-k")) state[e.target.getAttribute("data-k")] = e.target.value;
      else return;
      renderSheet();
    });
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = e.target.querySelector("input").value.trim();
      if (!title || state.jobs.length >= maxJobs) return;
      if (!state.jobs.some(function (j) { return j.title.toLowerCase() === title.toLowerCase(); })) state.jobs.push({ title: title, icon: "star" });
      all(".add-chore input");
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      var job = b.getAttribute("data-job");
      if (job !== null) {
        var at = state.jobs.findIndex(function (j) { return j.title === job; });
        if (at >= 0) state.jobs.splice(at, 1);
        else if (state.jobs.length < maxJobs) state.jobs.push({ title: job, icon: b.getAttribute("data-icon") });
        return all('[data-job="' + CSS.escape(job) + '"]');
      }
      ["count", "mode", "theme", "paper"].some(function (key) {
        var value = b.getAttribute("data-" + key);
        if (value === null) return false;
        state[key] = key === "count" ? Number(value) : value;
        all("[data-" + key + '="' + value + '"]');
        return true;
      });
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-family]"), mount);
})();
