/* One page in parts: a chore chart for two to four kids, or a daily routine split into morning, after school and bedtime.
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
  // The first few in each list start ticked.
  var ages = {
    little: ["3 to 5", 4, [[say("Tidy the toys", "Pick up toys"), "toys"], [say("Clothes in the basket", "Clothes in the hamper"), "shirt"], [say("Help lay the table", "Help set the table"), "table"], ["Brush teeth", "tooth"], ["Feed the pet with a grown-up", "paw"], ["Water the plants", "plant"], [say("Pull the duvet up", "Pull the covers up"), "bed"], ["Shoes by the door", "shoe"], ["Put books back", "book"]]],
    middle: ["6 to 8", 5, [["Make the bed", "bed"], [say("Lay the table", "Set the table"), "table"], ["Clear the table", "dishes"], [say("Pack the school bag", "Pack the backpack"), "backpack"], ["Feed the pet", "paw"], ["Put clean clothes away", "shirt"], ["Sweep the kitchen floor", "broom"], ["Reading time", "book"], [say("Tidy the bedroom", "Clean the bedroom"), "toys"], ["Sort the recycling", "bin"]]],
    older: ["9 to 12", 5, [["Empty the dishwasher", "dishes"], [say("Take the bins out", "Take out the trash"), "bin"], ["Pack a lunch", "cook"], ["Homework done", "book"], [say("Hoover a room", "Vacuum a room"), "vacuum"], ["Walk the dog", "paw"], ["Fold the laundry", "shirt"], ["Help cook dinner", "cook"], ["Clean the bathroom sink", "bath"], [say("Tidy the bedroom", "Clean the bedroom"), "bed"]]],
    teen: ["Teen", 4, [["Clean up after dinner", "dishes"], [say("Bins and recycling out", "Trash and recycling out"), "bin"], ["Do a load of laundry", "shirt"], ["Cook a family meal", "cook"], ["Clean the bathroom", "bath"], [say("Hoover the house", "Vacuum the house"), "vacuum"], ["Mow the lawn", "plant"], ["Homework done", "book"], ["Walk the dog", "paw"]]],
  };
  var parts = {
    morning: ["Morning", 6, [["Make the bed", "bed"], ["Get dressed", "shirt"], ["Eat breakfast", "cook"], ["Brush teeth", "tooth"], [say("Pack the school bag", "Pack the backpack"), "backpack"], ["Shoes and coat on", "shoe"], ["Brush hair", "sparkle"], ["Wash hands and face", "bath"], ["Feed the pet", "paw"]]],
    after: ["After school", 5, [["Hang up coat and bag", "backpack"], ["Wash hands", "bath"], ["Have a snack", "pizza"], ["Homework or reading", "book"], [say("Do one job", "Do one chore"), "star"], ["Play outside", "sun"], ["Screen time", "tablet"], [say("Practise an instrument", "Practice an instrument"), "sound"], ["Set out clothes for tomorrow", "shirt"]]],
    bedtime: ["Bedtime", 6, [[say("Tidy the toys", "Pick up toys"), "toys"], ["Bath or shower", "bath"], [say("Pyjamas on", "Pajamas on"), "shirt"], ["Brush teeth", "tooth"], ["Read a story", "book"], ["Lights out", "moon"], ["Use the bathroom", "bath"], ["Glass of water", "cloud"], ["Say goodnight", "heart"]]],
  };
  var order = ["orange", "sky", "lime", "grape", "bubblegum", "sunshine"];
  var buddies = [["mochi", "Mochi"], ["twinkle", "Twinkle"], ["pip", "Pip"], ["nimbus", "Nimbus"], ["bolt", "Bolt"], ["pebble", "Pebble"]];
  var dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  function mount(root) {
    var kids = root.getAttribute("data-panels") === "kids";
    function fresh(set, look) {
      return { set: set, name: "", theme: order[look], buddy: ["mochi", "pip", "nimbus", "bolt", "pebble", "twinkle"][look], on: start(set), own: [], times: {} };
    }
    function start(set) {
      var pack = (kids ? ages : parts)[set];
      return pack[2].slice(0, pack[1]).map(function (j) { return j[0]; });
    }
    var state = {
      list: kids ? [fresh("little", 0), fresh("middle", 1)] : [fresh("morning", 5), fresh("after", 1), fresh("bedtime", 3)],
      at: 0, days: root.getAttribute("data-days") || "7", clock: false, name: "", reward: "", title: "Our Chore Chart", buddy: root.getAttribute("data-buddy") || "twinkle", paper: K.defaultPaper(),
    };
    function live() { return state.list.filter(function (p) { return !p.hide; }); }
    function most() { return [0, 8, 8, 6, 5][live().length]; }
    function pack(p) { return (kids ? ages : parts)[p.set]; }
    function heading(p, i) { return kids ? p.name.trim() || "Child " + (i + 1) : pack(p)[0]; }
    function chosen(p) {
      return pack(p)[2].filter(function (j) { return p.on.indexOf(j[0]) >= 0; }).concat(p.own.map(function (o) { return [o, "star"]; })).slice(0, most());
    }
    function vars(id) {
      var t = K.themes[id];
      return "--strong:" + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + t.page + ";--border:" + t.border;
    }
    // 07:30 reads as 7:30 am in the US and 07:30 in the UK.
    function clock(time) {
      if (!time || !american) return time || "";
      var h = +time.slice(0, 2);
      return (h % 12 || 12) + time.slice(2) + (h < 12 ? " am" : " pm");
    }

    function sheet() {
      var shown = state.list.map(function (p, i) { return { p: p, title: heading(p, i), rows: chosen(p) }; }).filter(function (x) { return x.rows.length && !x.p.hide; });
      var rows = shown.reduce(function (n, x) { return n + x.rows.length; }, 0);
      var height = Math.min(18, ((kids ? 217 : 236) - shown.length * 18.5) / Math.max(rows, 1));
      var days = state.days === "1" ? ["Done"] : dayNames.slice(0, +state.days);
      var name = state.name.trim();
      var title = kids ? state.title.trim() || "Our Chore Chart" : (name ? name + (/s$/i.test(name) ? "’" : "’s") : "My") + " Daily Routine";
      return '<div class="sheet sheet-portrait sheet-panels" style="' + vars("grape") + ";--rowh:" + height.toFixed(2) + "mm;--day:" + (days.length === 7 ? 11.5 : days.length === 5 ? 14 : 18) + 'mm"><div class="sheet-head">' + K.buddySvg(state.buddy, "sheet-buddy") +
        '<div class="sheet-title"><h2' + (title.length > 20 ? ' style="font-size:25pt"' : "") + ">" + K.esc(title) + "</h2><p>" + (kids ? say("Find your name, do the job, tick the day.", "Find your name, do the chore, check the day.") : say("Do the step, tick the circle, move on to the next.", "Do the step, check the circle, move on to the next.")) + "</p></div>" +
        (days.length > 1 ? '<div class="sheet-week"><span>Week of</span><i></i></div>' : "") + "</div>" +
        shown.map(function (x) {
          return '<section style="' + vars(x.p.theme) + '"><header>' + (kids ? K.buddySvg(x.p.buddy) : "") + "<h3>" + K.esc(x.title) + '</h3><div class="p-days">' + days.map(function (d) { return "<span>" + d + "</span>"; }).join("") + "</div></header><ul>" +
            x.rows.map(function (j) {
              return "<li>" + (state.clock && !kids ? "<time>" + K.esc(clock(x.p.times[j[0]])) + "</time>" : "") + K.iconSvg(j[1], K.themes[x.p.theme].strong) + "<span>" + K.esc(j[0]) + '</span><div class="p-days">' + days.map(function () { return "<i></i>"; }).join("") + "</div></li>";
            }).join("") + "</ul></section>";
        }).join("") + (kids ? '<div class="sheet-goal"><span>Our reward for a full chart</span><i>' + K.esc(state.reward.trim()) + "</i></div>" : "") + '<div class="sheet-foot">' + K.footer(K.themes.grape) + "</div></div>";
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

    function buddyPick(now, key) {
      return '<div class="buddy-pick" role="radiogroup" aria-label="Buddy">' + buddies.map(function (b) { return '<button type="button" role="radio" aria-checked="' + (now === b[0]) + '" data-' + key + '="' + b[0] + '">' + K.buddySvg(b[0]) + "<span>" + b[1] + "</span></button>"; }).join("") + "</div>";
    }
    function renderControls() {
      var p = state.list[state.at], full = chosen(p).length >= most(), html = "";
      if (kids) html += K.field("Title", '<input type="text" maxlength="26" autocomplete="off" data-k="title" value="' + K.esc(state.title) + '" />');
      else html += K.field("Child’s name (optional)", '<input type="text" maxlength="16" autocomplete="off" data-k="name" placeholder="e.g. Mia" value="' + K.esc(state.name) + '" />');
      if (!kids) html += K.field("What’s on the chart", '<div class="chore-pick">' + state.list.map(function (x, i) { return '<button type="button" aria-pressed="' + !x.hide + '" data-part="' + i + '"' + (!x.hide && live().length === 1 ? " disabled" : "") + "><span>" + K.esc(heading(x, i)) + "</span></button>"; }).join("") + "</div>");
      html += K.field(kids ? "Who are you choosing for?" : "Which part are you choosing for?", K.radios(kids ? "Who are you choosing for" : "Which part are you choosing for", "at", state.list.map(function (x, i) { return [i, K.esc(heading(x, i))]; }).filter(function (o) { return !state.list[o[0]].hide; }), state.at) +
        (kids ? '<div class="actions panel-kids">' + (state.list.length < 4 ? '<button type="button" class="button" data-add>Add a child</button>' : "") + (state.list.length > 1 ? '<button type="button" class="button" data-remove>Remove ' + K.esc(heading(p, state.at)) + "</button>" : "") + "</div>" : ""));
      if (kids) {
        html += K.field("Name", '<input type="text" maxlength="14" autocomplete="off" data-p="name" placeholder="e.g. Mia" value="' + K.esc(p.name) + '" />');
        html += K.field("Age", K.radios("Age", "set", Object.keys(ages).map(function (id) { return [id, ages[id][0]]; }), p.set));
      }
      html += K.field((kids ? "Chores" : "Steps") + " (up to " + most() + ")", '<div class="chore-pick">' + pack(p)[2].map(function (j) {
        var on = p.on.indexOf(j[0]) >= 0;
        return '<button type="button" aria-pressed="' + on + '" data-job="' + K.esc(j[0]) + '"' + (!on && full ? " disabled" : "") + ">" + K.iconSvg(j[1], "currentColor") + "<span>" + K.esc(j[0]) + "</span></button>";
      }).join("") + p.own.map(function (o, i) {
        return '<button type="button" aria-pressed="true" data-off="' + i + '" aria-label="Remove: ' + K.esc(o) + '"><span>' + K.esc(o) + " ×</span></button>";
      }).join("") + "</div>");
      html += K.field("Add your own", '<form class="add-chore"><input type="text" maxlength="30" placeholder="' + (kids ? "e.g. Brush the dog" : "e.g. Take vitamins") + '" aria-label="Add your own" /><button type="submit"' + (full ? " disabled" : "") + ">Add</button></form>");
      if (!kids) {
        html += K.field("Times", K.radios("Times", "clock", [["no", "No times"], ["yes", "Add times"]], state.clock ? "yes" : "no") +
          (state.clock ? '<div class="time-list">' + chosen(p).map(function (j) { return "<label><span>" + K.esc(j[0]) + '</span><input type="time" data-time="' + K.esc(j[0]) + '" value="' + K.esc(p.times[j[0]] || "") + '" /></label>'; }).join("") + '</div><p class="maker-note">Leave a time empty and you can write it in by hand.</p>' : ""));
      }
      if (kids) html += K.field("Reward for a full chart (optional)", '<input type="text" maxlength="34" autocomplete="off" data-k="reward" placeholder="e.g. Pizza night" value="' + K.esc(state.reward) + '" />');
      html += K.field("Boxes to " + say("tick", "check"), K.radios("Boxes", "days", [["7", "Mon to Sun"], ["5", "Mon to Fri"], ["1", "Just one"]], state.days));
      if (kids) html += K.field((p.name.trim() ? K.esc(p.name.trim()) + (/s$/i.test(p.name.trim()) ? "’" : "’s") : "Their") + " Buddy", buddyPick(p.buddy, "mine"));
      else html += K.field("Pick a Buddy", buddyPick(state.buddy, "buddy"));
      html += K.field(K.colourWord + " for " + K.esc(kids ? heading(p, state.at) : heading(p, state.at).toLowerCase()), '<div class="theme-pick" role="radiogroup" aria-label="' + K.colourWord + '">' + Object.keys(K.themes).map(function (id) { return '<button type="button" role="radio" aria-checked="' + (p.theme === id) + '" aria-label="' + K.themes[id].name + '" data-theme="' + id + '" style="--sw:' + K.themes[id].main + '"></button>'; }).join("") + "</div>");
      html += K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
      html += '<button type="button" class="button primary print-btn" data-print>Print the chart</button>';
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
      var el = e.target, p = state.list[state.at];
      if (el.hasAttribute("data-k")) state[el.getAttribute("data-k")] = el.value;
      else if (el.hasAttribute("data-time")) p.times[el.getAttribute("data-time")] = el.value;
      else if (el.hasAttribute("data-p")) {
        p.name = el.value;
        controls.querySelector('[data-at="' + state.at + '"]').textContent = heading(p, state.at);
        var gone = controls.querySelector("[data-remove]");
        if (gone) gone.textContent = "Remove " + heading(p, state.at);
      } else return;
      renderSheet();
    });
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      var p = state.list[state.at], title = e.target.querySelector("input").value.trim();
      var taken = chosen(p).some(function (j) { return j[0].toLowerCase() === title.toLowerCase(); });
      if (!title || taken || chosen(p).length >= most()) return;
      p.own.push(title);
      all("own");
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button"), p = state.list[state.at];
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      if (b.hasAttribute("data-add")) {
        var used = state.list.map(function (x) { return x.theme; });
        state.list.push(fresh("older", order.findIndex(function (t) { return used.indexOf(t) < 0; })));
        state.at = state.list.length - 1;
        return all("data-at", state.at);
      }
      if (b.hasAttribute("data-remove")) {
        state.list.splice(state.at, 1);
        state.at = 0;
        return all("data-at", 0);
      }
      if (b.hasAttribute("data-part")) {
        var part = +b.getAttribute("data-part");
        state.list[part].hide = !state.list[part].hide;
        if (state.list[state.at].hide) state.at = state.list.indexOf(live()[0]);
        return all("data-part", part);
      }
      if (b.hasAttribute("data-job")) {
        var job = b.getAttribute("data-job"), i = p.on.indexOf(job);
        if (i >= 0) p.on.splice(i, 1);
        else p.on.push(job);
        return all("data-job", job);
      }
      if (b.hasAttribute("data-off")) {
        p.own.splice(+b.getAttribute("data-off"), 1);
        return all("own");
      }
      if (b.hasAttribute("data-set")) {
        p.set = b.getAttribute("data-set");
        p.on = start(p.set);
        return all("data-set", p.set);
      }
      if (b.hasAttribute("data-theme")) {
        p.theme = b.getAttribute("data-theme");
        return all("data-theme", p.theme);
      }
      if (b.hasAttribute("data-mine")) {
        p.buddy = b.getAttribute("data-mine");
        return all("data-mine", p.buddy);
      }
      if (b.hasAttribute("data-clock")) {
        state.clock = b.getAttribute("data-clock") === "yes";
        return all("data-clock", state.clock ? "yes" : "no");
      }
      ["at", "days", "buddy", "paper"].some(function (key) {
        var value = b.getAttribute("data-" + key);
        if (value === null) return false;
        state[key] = key === "at" ? +value : value;
        all("data-" + key, value);
        return true;
      });
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-panels]"), mount);
})();
