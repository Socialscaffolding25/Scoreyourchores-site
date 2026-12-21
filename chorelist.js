/* Chore lists by age: one page for every age, or a list for one child. Loaded after printables.js.
   No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  // The page language decides the words. The kit already knows it, so ask it with a job it translates.
  var american = K.local("Lay the table") !== "Lay the table";
  function say(uk, us) {
    return american ? us : uk;
  }
  // Each age: label, theme, weekly chart page, then every day, every week and extra jobs that can earn money.
  // The first four of each list go on the page that shows every age.
  var ages = [
    ["2-3", "bubblegum", "/chore-chart-for-3-year-olds/",
      [["Put toys in the box", "toys"], [say("Dirty clothes in the basket", "Dirty clothes in the hamper"), "shirt"], ["Put books back", "book"], [say("Put rubbish in the bin", "Put trash in the can"), "bin"], ["Wipe up a small spill", "sparkle"], ["Put shoes by the door", "shoe"]],
      [["Help match the socks", "shirt"], ["Help water the plants", "plant"], ["Dust a low shelf", "sparkle"], ["Help fill the pet’s bowl", "paw"]],
      []],
    ["4-5", "orange", "/chore-chart-for-5-year-olds/",
      [["Get dressed", "shirt"], [say("Help lay the table", "Help set the table"), "table"], ["Clear away their plate", "dishes"], [say("Tidy toys before bed", "Pick up toys before bed"), "toys"], [say("Pull the duvet up", "Pull the covers up"), "bed"], ["Feed the pet with a grown-up", "paw"]],
      [["Match the socks", "shirt"], ["Water the plants", "plant"], [say("Help unpack the shopping", "Help put away groceries"), "hand"], ["Dust the low shelves", "sparkle"]],
      []],
    ["6-7", "sunshine", "/chore-chart-for-6-year-olds/",
      [["Make the bed", "bed"], [say("Lay the table", "Set the table"), "table"], ["Clear the table", "dishes"], [say("Pack the school bag", "Pack the backpack"), "backpack"], ["Wipe the table", "sparkle"], ["Feed the pet", "paw"]],
      [["Sweep the kitchen floor", "broom"], ["Put clean clothes away", "shirt"], ["Sort the recycling", "bin"], [say("Water the garden", "Water the yard"), "plant"], [say("Tidy the bookshelf", "Straighten the bookshelf"), "book"]],
      [["Help wash the car", "car"], [say("Sweep up leaves", "Rake up leaves"), "broom"], ["Pull up some weeds", "plant"]]],
    ["8-9", "lime", "/chore-chart-for-8-year-olds/",
      [["Make the bed", "bed"], ["Pack a simple lunch", "cook"], ["Load the dishwasher", "dishes"], [say("Tidy the bedroom", "Clean up the bedroom"), "toys"], ["Walk the dog with a grown-up", "paw"], [say("Wipe the kitchen sides", "Wipe the counters"), "sparkle"]],
      [[say("Hoover a room", "Vacuum a room"), "vacuum"], ["Fold the laundry", "shirt"], [say("Put the shopping away", "Put the groceries away"), "hand"], [say("Take the recycling out", "Take out the recycling"), "bin"], ["Dust the living room", "sparkle"]],
      [[say("Hoover the car", "Vacuum the car"), "vacuum"], ["Weed a flower bed", "plant"], [say("Sort out a kitchen cupboard", "Organize a kitchen shelf"), "toys"]]],
    ["10-11", "sky", "/chore-chart-for-10-year-olds/",
      [["Empty the dishwasher", "dishes"], [say("Take the bins out", "Take out the trash"), "bin"], ["Pack their own lunch", "cook"], ["Look after the pet", "paw"], [say("Tidy their room", "Clean up their room"), "bed"], [say("Wash up after a snack", "Wash the snack dishes"), "sparkle"]],
      [["Change the bedsheets", "bed"], ["Help cook dinner", "cook"], ["Clean the bathroom sink", "bath"], [say("Hoover the stairs", "Vacuum the stairs"), "vacuum"], [say("Help in the garden", "Help in the yard"), "plant"]],
      [["Wash the car", "car"], ["Clean out the fridge", "sparkle"], [say("Sweep the patio", "Sweep the porch"), "broom"]]],
    ["12-13", "grape", "/chore-chart-for-12-year-olds/",
      [[say("Wash up", "Wash the dishes"), "dishes"], [say("Bins and recycling out", "Take out trash and recycling"), "bin"], ["Walk the dog", "paw"], ["Wipe down the kitchen", "sparkle"], ["Make their own breakfast", "cook"], ["Sweep the kitchen floor", "broom"]],
      [["Do their own laundry", "shirt"], ["Cook a simple meal", "cook"], ["Clean the bathroom", "bath"], [say("Hoover the house", "Vacuum the house"), "vacuum"], ["Change the bedsheets", "bed"]],
      [[say("Mind a younger child with a grown-up home", "Watch a younger child with a grown-up home"), "family"], ["Wash the inside of the windows", "sparkle"], [say("Weed the garden", "Weed the yard"), "plant"]]],
    ["14+", "bubblegum", "/chores-for-teenagers/",
      [["Clean up after dinner", "dishes"], [say("Bins and recycling out", "Take out trash and recycling"), "bin"], ["Keep their own room clean", "bed"], ["Help a younger child", "family"], ["Look after the pet", "paw"], ["Load and run the washer", "shirt"]],
      [["Cook a family meal", "cook"], ["Do their own laundry", "shirt"], [say("Food shop with a list", "Grocery shop with a list"), "hand"], ["Mow the lawn", "plant"], ["Clean a bathroom", "bath"], [say("Hoover the house", "Vacuum the house"), "vacuum"]],
      [["Babysit", "family"], ["Clean the car inside and out", "car"], [say("Clear out the garage", "Clean out the garage"), "toys"]]],
  ];
  var buddies = [["mochi", "Mochi"], ["twinkle", "Twinkle"], ["pip", "Pip"], ["nimbus", "Nimbus"], ["bolt", "Bolt"], ["pebble", "Pebble"]];
  function span(id) {
    return id === "14+" ? "14 and up" : id.replace("-", " to ");
  }
  // On a child's own list, "their" becomes "your".
  function yours(text) {
    return text.replace(/\btheir own\b/, "your own").replace(/\btheir\b/, "your");
  }

  function mount(root) {
    var state = {
      age: root.getAttribute("data-age") || "all", name: "", daily: [], weekly: [], money: true, off: {}, paper: K.defaultPaper(),
      buddy: root.getAttribute("data-buddy") || "twinkle", theme: root.getAttribute("data-theme") || "grape",
    };
    function vars(id) {
      var t = K.themes[id];
      return "--strong:" + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + t.page + ";--border:" + t.border;
    }
    function row(job, colour, box) {
      return "<li>" + (box ? "<b></b>" : "") + K.iconSvg(job[1], colour) + "<span>" + K.esc(job[0]) + "</span>" + (box === "money" ? "<i></i>" : "") + "</li>";
    }

    function everyAge() {
      return '<div class="sheet sheet-portrait sheet-ages" style="' + vars(state.theme) + '"><div class="sheet-head">' + K.buddySvg(state.buddy, "sheet-buddy") +
        '<div class="sheet-title"><h2>Chores by Age</h2><p>' + say("Jobs children can usually manage. Every child is different, so start small.", "Jobs kids can usually manage. Every child is different, so start small.") + '</p></div></div><div class="ages-grid">' +
        ages.map(function (a) {
          var t = K.themes[a[1]];
          return '<section style="' + vars(a[1]) + '"><h3>' + "Ages " + span(a[0]) + "</h3><p><span>Every day</span><span>Every week</span></p><ul>" + a[3].slice(0, 4).concat(a[4].slice(0, 4)).map(function (j) { return row(j, t.strong); }).join("") + "</ul></section>";
        }).join("") +
        '<section class="ages-tips" style="' + vars("grape") + '"><h3>Make it stick</h3><ol><li>Pick one or two jobs first.</li><li>Do them at the same time every day.</li><li>Show how, then let them try.</li><li>Praise the effort, not the finish.</li></ol></section></div><div class="sheet-foot">' + K.footer(K.themes[state.theme]) + "</div></div>";
    }
    function current() {
      return ages.filter(function (a) { return a[0] === state.age; })[0];
    }
    function kept(list) {
      return list.filter(function (j) { return !state.off[state.age + j[0]]; });
    }
    function oneAge() {
      var a = current(), t = K.themes[state.theme], name = state.name.trim();
      var mine = function (list, own) { return kept(list).map(function (j) { return [yours(j[0]), j[1]]; }).concat(own.map(function (o) { return [o, "star"]; })); };
      var daily = mine(a[3], state.daily), weekly = mine(a[4], state.weekly), extra = state.money ? mine(a[5], []) : [];
      var most = Math.max(daily.length, weekly.length);
      var column = function (title, list) {
        return '<section><h3>' + title + "</h3><ul>" + list.map(function (j) { return row(j, t.strong, "box"); }).join("") + "</ul></section>";
      };
      return '<div class="sheet sheet-portrait sheet-list" style="' + vars(state.theme) + ";--rowh:" + Math.min(22, (extra.length ? 142 : 190) / Math.max(most, 1)) + 'mm"><div class="sheet-head">' + K.buddySvg(state.buddy, "sheet-buddy") +
        '<div class="sheet-title"><h2' + (name.length > 11 ? ' style="font-size:27pt"' : "") + ">" + (name ? K.esc(name) + (/s$/i.test(name) ? "’" : "’s") : "My") + " Chore List</h2><p>" + say("Do the job, tick the box.", "Do the job, check the box.") + '</p></div></div><div class="list-cols">' +
        column("Every day", daily) + column("Every week", weekly) + "</div>" +
        (extra.length ? '<section class="list-extra"><h3>Extra jobs to earn money<span>Pays</span></h3><ul>' + extra.map(function (j) { return row(j, t.strong, "money"); }).join("") + "</ul></section>" : "") +
        '<div class="sheet-foot">' + K.footer(t) + "</div></div>";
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

    function chips(list, own, kind) {
      return '<div class="chore-pick">' + list.map(function (j) {
        return '<button type="button" aria-pressed="' + !state.off[state.age + j[0]] + '" data-job="' + K.esc(j[0]) + '">' + K.iconSvg(j[1], "currentColor") + "<span>" + K.esc(yours(j[0])) + "</span></button>";
      }).join("") + own.map(function (o, i) {
        return '<button type="button" aria-pressed="true" data-off="' + kind + "-" + i + '" aria-label="Remove: ' + K.esc(o) + '"><span>' + K.esc(o) + " ×</span></button>";
      }).join("") + "</div>";
    }
    function renderControls() {
      var a = current();
      var html = K.field("Which age?", K.radios("Which age", "age", [["all", "Every age on one page"]].concat(ages.map(function (x) { return [x[0], x[0].replace("-", " to ")]; })), state.age));
      if (a) {
        var full = state.daily.length + state.weekly.length >= 6;
        html += K.field("Name (optional)", '<input type="text" maxlength="16" autocomplete="off" data-k="name" placeholder="e.g. Mia" value="' + K.esc(state.name) + '" />');
        html += K.field("Every day", chips(a[3], state.daily, "daily"));
        html += K.field("Every week", chips(a[4], state.weekly, "weekly"));
        html += K.field("Add your own", '<form class="add-chore list-add"><input type="text" maxlength="28" placeholder="' + say("e.g. Practise piano", "e.g. Practice piano") + '" aria-label="Add your own chore" /><button type="submit" value="daily"' + (full ? " disabled" : "") + '>Every day</button><button type="submit" value="weekly"' + (full ? " disabled" : "") + ">Every week</button></form>");
        if (a[5].length) {
          html += K.field("Extra jobs to earn money", K.radios("Extra jobs to earn money", "money", [["yes", "Show them"], ["no", "Leave them out"]], state.money ? "yes" : "no") + (state.money ? chips(a[5], [], "extra") : ""));
        }
      }
      html += K.field("Pick a Buddy", '<div class="buddy-pick" role="radiogroup" aria-label="Buddy">' + buddies.map(function (b) { return '<button type="button" role="radio" aria-checked="' + (state.buddy === b[0]) + '" data-buddy="' + b[0] + '">' + K.buddySvg(b[0]) + "<span>" + b[1] + "</span></button>"; }).join("") + "</div>");
      html += K.field(K.colourWord, '<div class="theme-pick" role="radiogroup" aria-label="' + K.colourWord + '">' + Object.keys(K.themes).map(function (id) { return '<button type="button" role="radio" aria-checked="' + (state.theme === id) + '" aria-label="' + K.themes[id].name + '" data-theme="' + id + '" style="--sw:' + K.themes[id].main + '"></button>'; }).join("") + "</div>");
      html += K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
      html += '<button type="button" class="button primary print-btn" data-print>Print the ' + (a ? "list" : "chart") + "</button>";
      if (a) html += '<p class="maker-note">Want a box for every day of the week? <a class="link" href="' + a[2] + '">' + (a[0] === "14+" ? "Make a weekly chart for a teenager" : "Make a weekly chart for this age") + "</a>.</p>";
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
      stage.innerHTML = state.age === "all" ? everyAge() : oneAge();
      fit();
    }
    // Redrawing would drop keyboard focus, so it goes back to the same control.
    function all(attribute, value) {
      renderControls();
      renderSheet();
      if (!attribute) return;
      var again = Array.prototype.filter.call(controls.querySelectorAll("button, input"), function (el) { return attribute === "own" ? el.matches(".add-chore input") : el.getAttribute(attribute) === value; })[0];
      if (again) again.focus({ preventScroll: true });
    }
    controls.addEventListener("input", function (e) {
      var key = e.target.getAttribute("data-k");
      if (!key) return;
      state[key] = e.target.value;
      renderSheet();
    });
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = e.target.querySelector("input").value.trim();
      var kind = e.submitter && e.submitter.value === "weekly" ? "weekly" : "daily";
      var taken = state.daily.concat(state.weekly).some(function (o) { return o.toLowerCase() === title.toLowerCase(); });
      if (!title || taken || state.daily.length + state.weekly.length >= 6) return;
      state[kind].push(title);
      all("own");
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      if (b.hasAttribute("data-job")) {
        var job = b.getAttribute("data-job");
        state.off[state.age + job] = !state.off[state.age + job];
        return all("data-job", job);
      }
      if (b.hasAttribute("data-off")) {
        var off = b.getAttribute("data-off").split("-");
        state[off[0]].splice(+off[1], 1);
        return all("own");
      }
      if (b.hasAttribute("data-money")) {
        state.money = b.getAttribute("data-money") === "yes";
        return all("data-money", state.money ? "yes" : "no");
      }
      ["age", "buddy", "theme", "paper"].some(function (key) {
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

  Array.prototype.forEach.call(document.querySelectorAll("[data-chorelist]"), mount);
})();
