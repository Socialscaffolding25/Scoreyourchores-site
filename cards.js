/* Chore cards with steps, and chore punch cards. Both print at true card size on A4 and US Letter.
   Loaded after printables.js. No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  // Room: name and colour. Chore: name, picture, minutes, three steps.
  var rooms = [
    ["Bedroom", "grape", [
      ["Make my bed", "bed", 3, ["Pull the sheet flat", "Smooth the covers up to the top", "Put the pillow back"]],
      ["Pick up my floor", "toys", 10, ["Dirty clothes in the hamper", "Toys back where they live", "Trash in the trash can"]],
      ["Put away my laundry", "shirt", 10, ["Fold it or hang it up", "Put it in the right drawer", "Take the basket back"]],
      ["Dust my room", "sparkle", 5, ["Move things off the shelf", "Wipe from top to bottom", "Put everything back"]],
      ["Change my sheets", "bed", 15, ["Pull off the old sheets", "Put clean ones on, corners first", "Old sheets in the wash"]],
    ]],
    ["Kitchen", "orange", [
      ["Set the table", "table", 5, ["One plate for each person", "Fork on the left, knife on the right", "Add cups and napkins"]],
      ["Clear the table", "dishes", 5, ["Scrape leftovers into the trash", "Carry the plates to the sink", "Wipe the table"]],
      ["Load the dishwasher", "dishes", 10, ["Scrape the plates first", "Plates at the bottom, cups on top", "A grown-up does sharp knives"]],
      ["Unload the dishwasher", "dishes", 10, ["Check that it’s clean", "Empty the bottom rack first", "Then cups, forks and spoons"]],
      ["Wipe the counters", "sparkle", 5, ["Move things out of the way", "Wipe with a damp cloth", "Dry it and put things back"]],
      ["Sweep the kitchen", "broom", 10, ["Move the chairs", "Sweep it all into one pile", "Dustpan, then trash"]],
      ["Put away groceries", "cook", 10, ["Cold food goes in the fridge first", "Then the cupboards", "Fold up the bags"]],
    ]],
    ["Bathroom", "sky", [
      ["Hang up the towels", "bath", 3, ["Pick them up off the floor", "Hang them flat so they dry", "Dirty ones in the wash"]],
      ["Wipe the sink", "bath", 5, ["Clear everything off the edge", "Wipe the sink and the faucet", "Rinse and put things back"]],
      ["Wipe the mirror", "sparkle", 3, ["Wipe with a damp cloth", "Dry it with a clean towel", "Step back and check for smears"]],
      ["Clean the bathtub", "bath", 10, ["Take out bottles and toys", "Scrub the sides, then the bottom", "Rinse it all away"]],
    ]],
    ["Around the house", "bubblegum", [
      ["Put away the toys", "toys", 5, ["Big toys first", "Small pieces in the right bin", "Check under the couch"]],
      ["Straighten the living room", "broom", 10, ["Return things to their rooms", "Fold the blankets", "Fix the couch pillows"]],
      ["Vacuum a room", "vacuum", 10, ["Pick everything up off the floor", "Go slowly, in straight lines", "Wind up the cord"]],
      ["Match the socks", "shirt", 5, ["Find all the pairs", "Fold each pair together", "Give them to their owners"]],
      ["Sort the laundry", "shirt", 5, ["Empty every pocket", "One light pile, one dark pile", "Take a pile to the washer"]],
      ["Take out the trash", "bin", 5, ["Tie up the bag", "Take it to the outside can", "Put a new bag in"]],
      ["Take out the recycling", "bin", 5, ["Flatten the boxes", "Take it to the outside bin", "Bring the box back in"]],
    ]],
    ["Pets and outside", "lime", [
      ["Feed the pet", "paw", 3, ["Check that the bowl is clean", "Give the right amount", "Fill up the water"]],
      ["Walk the dog", "paw", 20, ["Tell a grown-up you’re going", "Take the leash and bags", "Fresh water when you’re back"]],
      ["Water the plants", "plant", 5, ["Feel if the soil is dry", "Water slowly until it’s damp", "Wipe up any spills"]],
      ["Rake the leaves", "plant", 20, ["Rake them into one pile", "Fill the bag", "Put the rake away"]],
      ["Wash the car", "car", 30, ["Rinse off the dirt", "Wash from the top down", "Rinse again and dry"]],
    ]],
  ];
  var chores = [];
  rooms.forEach(function (room) {
    room[2].forEach(function (c) { chores.push({ name: c[0], icon: c[1], min: c[2], steps: c[3], room: room[0], theme: room[1] }); });
  });
  var sets = {
    little: ["3 to 5", ["Make my bed", "Put away the toys", "Set the table", "Match the socks", "Feed the pet", "Hang up the towels", "Water the plants", "Clear the table"]],
    middle: ["6 to 9", ["Make my bed", "Pick up my floor", "Set the table", "Unload the dishwasher", "Take out the trash", "Feed the pet", "Wipe the sink", "Match the socks"]],
    older: ["10 and up", ["Change my sheets", "Load the dishwasher", "Vacuum a room", "Sweep the kitchen", "Sort the laundry", "Take out the trash", "Clean the bathtub", "Walk the dog"]],
  };
  var most = 24, perPage = 8, punchPage = 10;
  var order = ["orange", "sky", "lime", "grape", "bubblegum", "sunshine"];
  var buddies = [["mochi", "Mochi"], ["twinkle", "Twinkle"], ["pip", "Pip"], ["nimbus", "Nimbus"], ["bolt", "Bolt"], ["pebble", "Pebble"]];

  function find(name) {
    return chores.filter(function (c) { return c.name === name; })[0];
  }
  // Longer chores start with a higher number. Parents can change every one.
  function points(min) { return min <= 3 ? 5 : min <= 5 ? 10 : min <= 10 ? 15 : min <= 15 ? 20 : min <= 20 ? 25 : 30; }
  function money(min) { return min <= 5 ? "0.25" : min <= 10 ? "0.50" : min <= 20 ? "1.00" : "3.00"; }
  function vars(id, ink) {
    var t = K.themes[id];
    return "--strong:" + t.strong + ";--main:" + t.main + ";--soft:" + (ink ? "#fff" : t.soft) + ";--page:" + (ink ? "#fff" : t.page) + ";--border:" + t.border;
  }
  function pages(cards, size, letter, extra) {
    var html = "", n = 0;
    for (var i = 0; i < cards.length; i += size) {
      html += '<div class="sheet sheet-portrait sheet-cards ' + extra + (letter ? " is-letter-size" : "") + '"><div class="card-grid">' + cards.slice(i, i + size).join("") + '</div><div class="sheet-foot">' + K.footer(K.themes.orange) + "</div></div>";
      n += 1;
    }
    return n > 1 ? '<div class="sheet-set">' + html + "</div>" : html;
  }

  /* ------------------------------------------------------------- chore cards */
  function choreMaker() {
    var state = { set: "middle", on: sets.middle[1].slice(), own: [], steps: "yes", worth: "points", typed: { points: {}, money: {} }, look: "bright" };
    function value(name) {
      var typed = state.typed[state.worth][name], c = find(name);
      if (typed !== undefined) return typed;
      return c ? String(state.worth === "money" ? money(c.min) : points(c.min)) : "";
    }
    function tag(name) {
      if (state.worth === "none") return "";
      if (state.worth === "blank" || !name) return '<em class="is-blank">Worth <u></u></em>';
      var v = value(name).trim();
      if (!v) return '<em class="is-blank">' + (state.worth === "money" ? "$ " : "") + "<u></u>" + (state.worth === "points" ? " points" : "") + "</em>";
      return "<em>" + (state.worth === "money" ? "$" + K.esc(v.replace(/^\$/, "")) : K.esc(v) + (v === "1" ? " point" : " points")) + "</em>";
    }
    function card(c) {
      var name = c ? c.name : "", steps = c && c.steps;
      var html = '<div class="cut-card' + (state.steps === "no" ? " is-plain" : "") + '" style="' + vars(c ? c.theme : "sunshine", state.look === "ink") + '"><div class="card-in"><div class="card-top"><b>' + K.iconSvg(c ? c.icon : "star", K.themes[c ? c.theme : "sunshine"].strong) + "</b>" +
        (name ? '<strong class="' + (name.length > 21 ? "is-long" : "") + '">' + K.esc(name) + "</strong>" : '<strong class="is-line"></strong>') + "</div>";
      if (state.steps === "yes") {
        html += "<ol>";
        for (var i = 0; i < 3; i += 1) html += "<li><i></i>" + (steps ? "<span>" + K.esc(steps[i]) + "</span>" : "<u></u>") + "</li>";
        html += "</ol>";
      }
      return html + '<div class="card-foot"><span>' + (c && c.min ? "About " + c.min + " minutes" : "About <u></u> minutes") + "</span>" + tag(name) + "</div></div></div>";
    }
    function picked() {
      return state.on.map(function (name) { return find(name) || { name: name, icon: "star", theme: "sunshine" }; });
    }
    function sheets() { return Math.max(1, Math.ceil(state.on.length / perPage)); }
    return {
      state: state,
      sheet: function (letter) {
        var cards = picked().map(card);
        // Empty places become cards to write on, so no paper is wasted.
        while (cards.length < sheets() * perPage) cards.push(card(null));
        return pages(cards, perPage, letter, "is-chores is-" + state.look);
      },
      controls: function () {
        var full = state.on.length >= most, html = "";
        html += K.field("Start with cards for ages", K.radios("Start with cards for ages", "set", Object.keys(sets).map(function (id) { return [id, sets[id][0]]; }), state.set));
        rooms.forEach(function (room) {
          html += K.field(room[0], '<div class="chore-pick">' + room[2].map(function (c) {
            var on = state.on.indexOf(c[0]) >= 0;
            return '<button type="button" aria-pressed="' + on + '" data-card="' + K.esc(c[0]) + '"' + (!on && full ? " disabled" : "") + ">" + K.iconSvg(c[1], "currentColor") + "<span>" + K.esc(c[0]) + "</span></button>";
          }).join("") + "</div>");
        });
        html += K.field("Add your own", '<form class="add-chore"><input type="text" maxlength="26" placeholder="e.g. Feed the chickens" aria-label="Add your own chore" /><button type="submit"' + (full ? " disabled" : "") + ">Add</button></form>" + (state.own.length ? '<div class="chore-pick">' + state.own.map(function (o) {
          return '<button type="button" aria-pressed="true" data-card="' + K.esc(o) + '" aria-label="Remove: ' + K.esc(o) + '"><span>' + K.esc(o) + " ×</span></button>";
        }).join("") + "</div>" : ""));
        html += K.field("Steps on each card", K.radios("Steps on each card", "steps", [["yes", "Show 3 steps"], ["no", "Big picture only"]], state.steps));
        html += K.field("What it’s worth", K.radios("What it’s worth", "worth", [["points", "Points"], ["money", "Money"], ["blank", "Write it in"], ["none", "Nothing"]], state.worth));
        if (state.worth === "points" || state.worth === "money") html += '<details class="card-worth"' + (state.open ? " open" : "") + '><summary>Change the ' + (state.worth === "money" ? "amounts" : "points") + '</summary><div class="time-list">' + state.on.map(function (name) {
          return "<label><span>" + K.esc(name) + '</span><input type="text" inputmode="decimal" maxlength="6" autocomplete="off" data-value="' + K.esc(name) + '" value="' + K.esc(value(name)) + '" /></label>';
        }).join("") + "</div></details>";
        html += K.field("Look", K.radios("Look", "look", [["bright", "Bright"], ["ink", "Save ink"]], state.look));
        return html;
      },
      button: function () { return "Print " + sheets() * perPage + " cards (" + sheets() + (sheets() > 1 ? " pages)" : " page)"); },
      keys: ["steps", "worth", "look"],
      input: function (el) {
        if (!el.hasAttribute("data-value")) return false;
        state.typed[state.worth][el.getAttribute("data-value")] = el.value;
        return true;
      },
      add: function (text) {
        var known = chores.map(function (c) { return c.name; }).concat(state.own).filter(function (n) { return n.toLowerCase() === text.toLowerCase(); })[0];
        if (state.on.length >= most || state.on.indexOf(known) >= 0) return;
        if (!known) state.own.push(text);
        state.on.push(known || text);
      },
      click: function (b) {
        if (b.hasAttribute("data-card")) {
          var name = b.getAttribute("data-card"), i = state.on.indexOf(name), mine = state.own.indexOf(name);
          if (i >= 0) state.on.splice(i, 1);
          else state.on.push(name);
          if (mine >= 0) state.own.splice(mine, 1);
          return mine >= 0 ? ["own"] : ["data-card", name];
        }
        if (b.hasAttribute("data-set")) {
          state.set = b.getAttribute("data-set");
          state.on = sets[state.set][1].concat(state.own).slice(0, most);
          return ["data-set", state.set];
        }
      },
    };
  }

  /* ------------------------------------------------------------- punch cards */
  function punchMaker(root) {
    var state = { names: "", job: root.getAttribute("data-job") || "Any chore", punches: "10", reward: root.getAttribute("data-reward") || "Pick the movie", buddy: "all", look: "bright" };
    var jobs = [["Any chore", "star"], ["Make my bed", "bed"], ["Pick up my room", "toys"], ["Do the dishes", "dishes"], ["Take out the trash", "bin"], ["Feed the pet", "paw"], ["Read a book", "book"], ["Practice", "sound"], ["Brush my teeth", "tooth"], ["Be kind", "heart"]];
    function names() {
      return state.names.split(",").map(function (n) { return n.trim(); }).filter(Boolean).slice(0, punchPage);
    }
    function icon() {
      return (jobs.filter(function (j) { return j[0] === state.job; })[0] || ["", "star"])[1];
    }
    function card(i) {
      var list = names(), name = list.length ? list[i % list.length] : "", n = Number(state.punches);
      var theme = order[(list.length ? i % list.length : i) % order.length], strong = K.themes[theme].strong;
      var buddy = state.buddy === "all" ? buddies[(list.length ? i % list.length : i) % buddies.length][0] : state.buddy;
      var html = '<div class="cut-card" style="' + vars(theme, state.look === "ink") + '"><div class="card-in"><div class="punch-top">' + K.buddySvg(buddy, "punch-buddy") + "<div><small>Chore punch card</small>" +
        (name ? "<strong" + (name.length > 11 ? ' class="is-long"' : "") + ">" + K.esc(name) + "</strong>" : '<strong class="is-line"></strong>') + "<span>" + (state.job === "Any chore" ? "One punch for every chore" : "One punch each time: " + K.esc(state.job.charAt(0).toLowerCase() + state.job.slice(1))) + '</span></div></div><div class="punch-row is-' + n + '">';
      for (var k = 1; k <= n; k += 1) html += "<i" + (k === n ? ' class="is-last">' + K.iconSvg("gift", strong) : ">" + K.iconSvg(icon(), strong)) + "</i>";
      return html + '</div><div class="punch-win' + (state.reward.trim().length > 24 ? " is-long" : "") + '">' + n + " punches: " + (state.reward.trim() ? "<b>" + K.esc(state.reward.trim()) + "</b>" : "<u></u>") + "</div></div></div>";
    }
    return {
      state: state,
      sheet: function (letter) {
        var cards = [];
        for (var i = 0; i < punchPage; i += 1) cards.push(card(i));
        return pages(cards, punchPage, letter, "is-punch is-" + state.look);
      },
      controls: function () {
        var own = !jobs.some(function (j) { return j[0] === state.job; });
        var html = K.field("Names, with a comma between them", '<input type="text" maxlength="90" autocomplete="off" data-k="names" placeholder="e.g. Mia, Leo" value="' + K.esc(state.names) + '" />');
        html += K.field("A punch for", '<div class="chore-pick">' + jobs.map(function (j) {
          return '<button type="button" aria-pressed="' + (state.job === j[0]) + '" data-job="' + K.esc(j[0]) + '">' + K.iconSvg(j[1], "currentColor") + "<span>" + K.esc(j[0]) + "</span></button>";
        }).join("") + "</div>");
        html += K.field("Or write your own", '<input type="text" maxlength="24" autocomplete="off" data-k="own" placeholder="e.g. Walk the dog" value="' + (own ? K.esc(state.job) : "") + '" />');
        html += K.field("Punches on each card", K.radios("Punches on each card", "punches", [["5", "5"], ["10", "10"]], state.punches));
        html += K.field("Reward for a full card", '<input type="text" maxlength="30" autocomplete="off" data-k="reward" placeholder="Leave empty to write it in" value="' + K.esc(state.reward) + '" />');
        html += K.field("Pick a Buddy", '<div class="buddy-pick" role="radiogroup" aria-label="Buddy"><button type="button" role="radio" aria-checked="' + (state.buddy === "all") + '" data-buddy="all">' + K.iconSvg("smile", "#5a3fd6") + "<span>All of them</span></button>" + buddies.map(function (b) { return '<button type="button" role="radio" aria-checked="' + (state.buddy === b[0]) + '" data-buddy="' + b[0] + '">' + K.buddySvg(b[0]) + "<span>" + b[1] + "</span></button>"; }).join("") + "</div>");
        html += K.field("Look", K.radios("Look", "look", [["bright", "Bright"], ["ink", "Save ink"]], state.look));
        return html;
      },
      button: function () { return "Print 10 punch cards"; },
      keys: ["punches", "buddy", "look"],
      input: function (el) {
        var key = el.getAttribute("data-k");
        if (key === "own") {
          state.job = el.value.trim() || "Any chore";
          Array.prototype.forEach.call(root.querySelectorAll("[data-job]"), function (b) { if (b !== root) b.setAttribute("aria-pressed", String(b.getAttribute("data-job") === state.job)); });
        } else if (key) state[key] = el.value;
        return !!key;
      },
      add: function () {},
      click: function (b) {
        if (!b.hasAttribute("data-job")) return;
        state.job = b.getAttribute("data-job");
        return ["data-job", state.job];
      },
    };
  }

  function mount(root) {
    var made = root.getAttribute("data-cards") === "punch" ? punchMaker(root) : choreMaker();
    var paper = K.defaultPaper();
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
      controls.innerHTML = made.controls() + K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], paper)) +
        '<button type="button" class="button primary print-btn" data-print>' + made.button() + "</button>" +
        '<p class="maker-note">Free, no sign-up. What you type stays on this page. Print on card stock at 100% scale so the sizes come out right. Choose “Save as PDF” to keep a copy.</p>';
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
      stage.setAttribute("data-paper", paper);
      stage.innerHTML = made.sheet(paper === "letter");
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
      if (made.input(e.target)) renderSheet();
    });
    controls.addEventListener("toggle", function (e) {
      if (e.target.matches(".card-worth")) made.state.open = e.target.open;
    }, true);
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = e.target.querySelector("input").value.trim();
      if (!text) return;
      made.add(text);
      all("own");
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      if (b.hasAttribute("data-paper")) {
        paper = b.getAttribute("data-paper");
        return all("data-paper", paper);
      }
      var key = made.keys.filter(function (k) { return b.hasAttribute("data-" + k); })[0];
      if (key) {
        made.state[key] = b.getAttribute("data-" + key);
        return all("data-" + key, made.state[key]);
      }
      var again = made.click(b);
      if (again) all(again[0], again[1]);
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-cards]"), mount);
})();
