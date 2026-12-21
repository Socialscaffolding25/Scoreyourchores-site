/* Chore wheel: spin it on the page, or print one to cut out. Loaded after printables.js. No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  var colours = ["bubblegum", "sky", "sunshine", "lime", "grape", "orange"];
  var INK = "#231b3d";
  var maxJobs = 10;
  var jobs = [
    ["Lay the table", "table"],
    ["Clear the table", "table"],
    ["Load the dishwasher", "dishes"],
    ["Feed the pet", "paw"],
    ["Sweep the kitchen", "broom"],
    ["Bins out", "bin"],
    ["Tidy the living room", "toys"],
    ["Water the plants", "plant"],
    ["Free pass", "star"],
    ["Everyone helps", "family"],
    ["Empty the dishwasher", "dishes"],
    ["Wash up", "dishes"],
    ["Wipe the kitchen sides", "sparkle"],
    ["Hoover the living room", "vacuum"],
    ["Sort the recycling", "bin"],
    ["Fold the laundry", "shirt"],
    ["Help cook dinner", "cook"],
    ["Make packed lunches", "backpack"],
    ["Walk the dog", "paw"],
    ["Clean the bathroom sink", "bath"],
  ].map(function (j) {
    return { title: K.local(j[0]), icon: j[1] };
  });
  var freePass = jobs[8];

  /* ------------------------------------------------------------ drawing */
  var pen = document.createElement("canvas").getContext("2d");
  function textWidth(text, size) {
    if (!pen) return text.length * size * 0.58;
    pen.font = "800 100px Figtree, system-ui, sans-serif";
    return (pen.measureText(text).width * size) / 100;
  }

  // Wraps a label inside its slice, as large as it can be. `top` and `floor` are distances from the middle.
  function fitLabel(text, n, radius, top, floor, largest) {
    function room(r) {
      var circle = 2 * Math.sqrt(Math.max(0, radius * radius - r * r)) - 20;
      return n > 2 ? Math.min(circle, 2 * r * Math.tan(Math.PI / n) - 10) : circle;
    }
    var words = text.split(/\s+/);
    for (var size = largest; ; size -= 0.5) {
      var lines = [];
      var line = "";
      var fits = true;
      for (var i = 0; i < words.length; i += 1) {
        var longer = line ? line + " " + words[i] : words[i];
        if (line && textWidth(longer, size) > room(top - (lines.length + 1) * size * 1.1)) {
          lines.push(line);
          line = words[i];
        } else line = longer;
        if (textWidth(line, size) > room(top - (lines.length + 1) * size * 1.1)) fits = false;
      }
      lines.push(line);
      if ((fits && top - lines.length * size * 1.1 >= floor) || size <= 6) return { size: size, lines: lines };
    }
  }

  function sliceColour(i, n) {
    // Six colours in turn. The last slice sits next to the first, so it never repeats that colour.
    return K.themes[colours[(i + (n > 1 && i === n - 1 && n % colours.length === 1 ? 2 : 0)) % colours.length]];
  }

  // items: [{ title, icon, colour }], where only the title is needed. The first slice is centred at the top and the rest run clockwise.
  function wheelSvg(items, options) {
    var n = items.length;
    var radius = 194;
    var step = (2 * Math.PI) / n;
    function point(angle) {
      return (radius * Math.sin(angle)).toFixed(2) + " " + (-radius * Math.cos(angle)).toFixed(2);
    }
    var label = options.label + ": " + items.map(function (item) { return item.title || "blank"; }).join(", ");
    var html = '<svg class="wheel-disc" viewBox="-200 -200 400 400" role="img" aria-label="' + K.esc(label) + '">';
    items.forEach(function (item, i) {
      var colour = item.colour ? K.themes[item.colour] : sliceColour(i, n);
      var fill = options.soft && !options.bright ? colour.soft : colour.main;
      var edge = options.soft ? colour.strong : "#fff";
      html += n === 1
        ? '<circle r="' + radius + '" fill="' + fill + '"/>'
        : '<path d="M0 0L' + point((i - 0.5) * step) + "A" + radius + " " + radius + " 0 " + (n < 2 ? 1 : 0) + " 1 " + point((i + 0.5) * step) + 'Z" fill="' + fill + '" stroke="' + edge + '" stroke-width="' + (options.soft ? 1.2 : 3) + '"/>';
    });
    items.forEach(function (item, i) {
      var iconSize = item.icon ? (n > 10 ? 25 : 30) : 0;
      var top = item.icon ? radius - iconSize - 16 : radius - (n > 8 ? 16 : 34);
      var fit = fitLabel(item.title, n, radius, top, options.floor, item.icon ? 19 : 34);
      html += '<g transform="rotate(' + ((i * 360) / n).toFixed(3) + ')">';
      if (item.icon) {
        html += K.iconSvg(item.icon, options.soft ? sliceColour(i, n).strong : INK, "").replace("<svg ", '<svg x="' + -iconSize / 2 + '" y="' + -(radius - 10) + '" width="' + iconSize + '" height="' + iconSize + '" ');
      }
      fit.lines.forEach(function (line, k) {
        html += '<text y="' + -(top - fit.size * 0.82 - k * fit.size * 1.1).toFixed(2) + '" font-size="' + fit.size + '" text-anchor="middle" fill="' + INK + '">' + K.esc(line) + "</text>";
      });
      html += "</g>";
    });
    if (options.soft) html += '<circle r="' + radius + '" fill="none" stroke="' + INK + '" stroke-width="1" stroke-dasharray="5 4"/><circle r="3" fill="' + INK + '"/>';
    return html + "</svg>";
  }

  /* ------------------------------------------------------------ printed wheel */
  // Everyone needs the same number of slices, so spare ones become a free pass that moves round too.
  function turningJobs(list, people) {
    var all = list.slice();
    while (all.length % people) all.push(freePass);
    return all;
  }

  function sheet(s) {
    var t = K.themes[s.theme];
    var list = s.jobs.length ? s.jobs : [freePass];
    var names = s.names.slice(0, s.count).map(function (n) { return n.trim(); });
    var turning = s.print === "turn" && s.count > 1;
    var outer = turning ? turningJobs(list, s.count) : list;
    var steps = turning
      ? ["Cut out both circles.", "Put the small one on top and push a paper fastener through the middle.", "Turn the small circle on one space each day or week. Everyone gets new jobs."]
      : ["Cut out the wheel, or leave it on the page.", "Lay a paper clip on the middle and hold one end of it still with a pencil point.", "Flick the paper clip. Wherever it stops is your job!"];
    var side = turning
      ? '<div class="wheel-small">' + wheelSvg(outer.map(function (_, i) { return { title: names[i % s.count], colour: colours[i % s.count] }; }), { soft: true, bright: true, floor: 26, label: "Small wheel of names" }) + "</div>"
      : '<div class="wheel-who">' + names.map(function (n) { return "<p><b>" + K.esc(n) + "</b><i></i></p>"; }).join("") + "</div>";
    return (
      '<div class="sheet sheet-landscape sheet-wheel" style="--strong:' + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:#fff;--border:" + t.border + '">' +
      '<div class="wheel-big">' + wheelSvg(outer, { soft: true, floor: turning ? 100 : 40, label: "Large wheel of jobs" }) + "</div>" +
      '<div class="wheel-side"><div class="sheet-head">' + K.buddySvg(s.buddy, "sheet-buddy") + "<h2>Our Chore Wheel</h2></div>" +
      side + "<ol>" + steps.map(function (step) { return "<li>" + step + "</li>"; }).join("") + "</ol>" + K.footer(t) + "</div></div>"
    );
  }

  /* ------------------------------------------------------------ page */
  function pick(n) {
    if (!window.crypto || !crypto.getRandomValues) return Math.floor(Math.random() * n);
    // Throw away the uneven end of the range so every slice has the same chance.
    var limit = Math.floor(4294967296 / n) * n;
    var box = new Uint32Array(1);
    do crypto.getRandomValues(box);
    while (box[0] >= limit);
    return box[0] % n;
  }

  function mount(root) {
    var state = {
      view: "spin",
      wheel: "jobs",
      once: "yes",
      print: "turn",
      theme: root.getAttribute("data-theme") || "grape",
      buddy: root.getAttribute("data-buddy") || "nimbus",
      count: 4,
      names: [K.local("Mum"), "Dad", "Child 1", "Child 2", "Child 3", "Child 4"],
      jobs: jobs.slice(0, 8),
      paper: K.defaultPaper(),
    };
    var game; // what is still on the wheel, who has what, and how far the wheel has turned
    var spinning = 0;

    var controls = document.createElement("div");
    controls.className = "maker-controls";
    var preview = document.createElement("div");
    preview.className = "maker-preview";
    preview.innerHTML =
      '<div class="wheel-views"></div><div class="wheel-play"><div class="wheel-box"><div class="wheel-turn"></div>' +
      '<svg class="wheel-pointer" viewBox="0 0 40 44" aria-hidden="true"><path d="M20 42L3 8Q1 2 8 2H32Q39 2 37 8Z" fill="' + INK + '" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>' +
      '<button type="button" class="wheel-hub">Spin</button></div>' +
      '<div class="wheel-result" role="status" aria-live="polite"></div><ol class="wheel-log"></ol>' +
      '<button type="button" class="button wheel-reset">Start again</button></div>' +
      '<div class="maker-stage"></div>';
    root.appendChild(controls);
    root.appendChild(preview);
    var find = function (selector) { return preview.querySelector(selector); };
    var views = find(".wheel-views");
    var play = find(".wheel-play");
    var turn = find(".wheel-turn");
    var hub = find(".wheel-hub");
    var result = find(".wheel-result");
    var log = find(".wheel-log");
    var reset = find(".wheel-reset");
    var stage = find(".maker-stage");

    function person(i) {
      return state.names[i % state.count].trim() || "Player " + ((i % state.count) + 1);
    }
    function everything() {
      if (state.wheel === "names") {
        var people = [];
        for (var i = 0; i < state.count; i += 1) people.push({ title: person(i) });
        return people;
      }
      return state.jobs.length ? state.jobs.slice() : [freePass];
    }
    function newGame() {
      window.clearTimeout(spinning);
      spinning = 0;
      game = { left: everything(), shown: null, last: -1, log: [], angle: 0 };
      drawWheel();
      drawResult();
    }
    function finished() {
      return state.once === "yes" && game.left.length === 0;
    }
    function drawWheel() {
      var items = game.shown || game.left;
      turn.style.transition = "none";
      turn.style.transform = "rotate(" + game.angle + "deg)";
      turn.innerHTML = wheelSvg(items, { floor: 52, label: state.wheel === "names" ? "Wheel of names" : "Wheel of chores" });
    }
    function drawResult() {
      var names = state.wheel === "names";
      var latest = game.log[game.log.length - 1];
      var html;
      if (spinning) html = "<strong>Round it goes…</strong>";
      else if (!latest) {
        html = "<strong>" + (names ? "Who’s it going to be?" : state.count > 1 ? K.esc(person(0)) + ", you’re first!" : "Ready?") + "</strong><span>" + (names ? "Spin to pick a name." : "Spin to pick a chore.") + "</span>";
      } else {
        html = "<strong>" + (names ? "It’s " + K.esc(latest.title) + "!" : (latest.who ? K.esc(latest.who) + ": " : "") + K.esc(latest.title)) + "</strong><span>";
        html += finished()
          ? names ? "That’s everyone picked." : "That’s every chore shared out."
          : names || state.count < 2 ? "Spin again when you’re ready." : "Next up: " + K.esc(person(game.log.length)) + ".";
        html += "</span>";
      }
      result.innerHTML = html;
      result.classList.toggle("is-landed", !spinning && !!latest);
      log.innerHTML = game.log.map(function (entry) { return "<li>" + (entry.who ? "<b>" + K.esc(entry.who) + "</b> " : "") + K.esc(entry.title) + "</li>"; }).join("");
      log.hidden = game.log.length < 2;
      reset.hidden = !game.log.length || !!spinning;
      hub.setAttribute("aria-disabled", String(!!spinning || finished()));
      hub.textContent = finished() ? "Done!" : "Spin";
    }
    function spin() {
      if (spinning || finished()) return;
      var winner = pick(game.left.length);
      var step = 360 / game.left.length;
      var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // The slice picked last time stays on show until now, then comes off.
      game.shown = game.left.slice();
      drawWheel();
      // Land somewhere inside the slice rather than dead centre every time.
      var target = -winner * step + (pick(1000) / 1000 - 0.5) * step * (game.left.length > 1 ? 0.6 : 0);
      var from = game.angle;
      game.angle = from + (still ? 0 : 360 * 5) + ((((target - from) % 360) + 360) % 360);
      if (!still) {
        turn.getBoundingClientRect(); // start the turn from where the wheel is now
        turn.style.transition = "transform 4.2s cubic-bezier(.12,.7,.1,1)";
      }
      turn.style.transform = "rotate(" + game.angle + "deg)";
      spinning = window.setTimeout(function () {
        spinning = 0;
        game.angle %= 360;
        turn.style.transition = "none";
        turn.style.transform = "rotate(" + game.angle + "deg)";
        var landed = game.left[winner];
        if (state.once === "yes") game.left.splice(winner, 1);
        game.log.push({ title: landed.title, who: state.wheel === "jobs" && state.count > 1 ? person(game.log.length) : "" });
        drawResult();
      }, still ? 60 : 4300);
      drawResult();
    }

    function renderControls() {
      var full = state.jobs.length >= maxJobs;
      var html = K.field("What’s on the wheel?", K.radios("What’s on the wheel", "wheel", [["jobs", "Chores"], ["names", "Names"]], state.wheel));
      html += K.field("How many people?", K.radios("How many people", "count", [1, 2, 3, 4, 5, 6].map(function (n) { return [n, n]; }), state.count));
      html += K.field(
        "Names",
        '<div class="name-list">' +
          state.names
            .slice(0, state.count)
            .map(function (name, i) {
              return '<input type="text" maxlength="12" autocomplete="off" data-name="' + i + '" aria-label="Name ' + (i + 1) + '" value="' + K.esc(name) + '" />';
            })
            .join("") +
          "</div>"
      );
      var list = jobs.concat(
        state.jobs.filter(function (j) {
          return !jobs.some(function (k) { return k.title === j.title; });
        })
      );
      html += K.field(
        "Chores (" + state.jobs.length + " of " + maxJobs + ")",
        '<div class="chore-pick">' +
          list
            .map(function (j) {
              var on = state.jobs.some(function (k) { return k.title === j.title; });
              return '<button type="button" aria-pressed="' + on + '" data-job="' + K.esc(j.title) + '" data-icon="' + j.icon + '"' + (!on && full ? " disabled" : "") + ">" + K.iconSvg(j.icon, "currentColor") + "<span>" + K.esc(j.title) + "</span></button>";
            })
            .join("") +
          '</div><form class="add-chore"><input type="text" maxlength="28" placeholder="Add your own chore" aria-label="Add your own chore" /><button type="submit"' + (full ? " disabled" : "") + ">Add</button></form>"
      );
      html += K.field("After each spin", K.radios("After each spin", "once", [["yes", "Take it off the wheel"], ["no", "Leave it on"]], state.once));
      html += K.field("Printed wheel", K.radios("Printed wheel", "print", [["turn", "Turns each week"], ["clip", "Paper clip spinner"]], state.print));
      if (state.print === "turn" && state.count < 2) html += '<p class="maker-hint">With one name you get the paper clip spinner. Add another person for the wheel that turns.</p>';
      html += K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
      html += '<button type="button" class="button primary print-btn" data-print>Print or save as PDF</button>';
      html += '<p class="maker-note">Free, no sign-up. The names stay on this page. Choose “Save as PDF” in the print window to keep a copy.</p>';
      controls.innerHTML = html;
    }
    function fit() {
      var page = stage.firstChild;
      if (!page || stage.hidden) return;
      page.style.transform = "none";
      var scale = Math.min(1, preview.clientWidth / page.offsetWidth);
      page.style.transform = "scale(" + scale + ")";
      stage.style.height = page.offsetHeight * scale + "px";
    }
    function renderView() {
      views.innerHTML = K.radios("Spin or print", "view", [["spin", "Spin it here"], ["print", "Print one"]], state.view);
      play.hidden = state.view !== "spin";
      stage.hidden = state.view !== "print";
      stage.setAttribute("data-paper", state.paper);
      stage.innerHTML = sheet(state);
      fit();
    }
    // Redrawing the controls would drop keyboard focus, so it goes back to the same control.
    function all(focusSelector) {
      renderControls();
      renderView();
      var again = focusSelector && root.querySelector(focusSelector);
      if (again) again.focus();
    }

    controls.addEventListener("focusin", function (e) {
      if (e.target.hasAttribute("data-name")) e.target.select();
    });
    controls.addEventListener("input", function (e) {
      if (!e.target.hasAttribute("data-name")) return;
      state.names[+e.target.getAttribute("data-name")] = e.target.value;
      newGame();
      renderView();
    });
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = e.target.querySelector("input").value.trim();
      if (!title || state.jobs.length >= maxJobs) return;
      if (!state.jobs.some(function (j) { return j.title.toLowerCase() === title.toLowerCase(); })) {
        var known = jobs.filter(function (j) { return j.title.toLowerCase() === title.toLowerCase(); })[0];
        state.jobs.push(known || { title: title, icon: "star" });
      }
      newGame();
      all(".add-chore input");
    });
    root.addEventListener("click", function (e) {
      if (e.target.closest(".wheel-box")) return spin();
      var b = e.target.closest("button");
      if (!b || b.type === "submit") return;
      if (b === reset) {
        newGame();
        return hub.focus();
      }
      if (b.hasAttribute("data-print") && b.classList.contains("print-btn")) {
        state.view = "print";
        renderView();
        return K.printSheet(stage);
      }
      var job = b.getAttribute("data-job");
      if (job !== null) {
        var at = state.jobs.findIndex(function (j) { return j.title === job; });
        if (at >= 0) state.jobs.splice(at, 1);
        else if (state.jobs.length < maxJobs) state.jobs.push({ title: job, icon: b.getAttribute("data-icon") });
        newGame();
        return all('[data-job="' + CSS.escape(job) + '"]');
      }
      ["view", "wheel", "count", "once", "print", "paper"].some(function (key) {
        var value = b.getAttribute("data-" + key);
        if (value === null) return false;
        state[key] = key === "count" ? Number(value) : value;
        // Changing the printed version shows it, and changing the game goes back to the wheel.
        if (key === "print" || key === "paper") state.view = "print";
        if (key === "wheel" || key === "once") state.view = "spin";
        if (key === "wheel" || key === "count" || key === "once") newGame();
        all("[data-" + key + '="' + value + '"]');
        return true;
      });
    });
    window.addEventListener("resize", fit);
    newGame();
    all();
    // Labels are measured, so they are drawn again once the page's own font has arrived.
    if (document.fonts && document.fonts.ready) {
      document.fonts.load("800 16px Figtree").catch(function () {}).then(function () {
        if (!spinning) drawWheel();
        renderView();
      });
    }
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-wheel]"), mount);
})();
