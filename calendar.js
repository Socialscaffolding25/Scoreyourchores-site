/* Calendar maker: 40 days of Lent, 30 days of Ramadan, a month of kindness, or a month of chores.
   Loaded after printables.js. No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  var locale = navigator.language || "en-GB";
  var american = /^en-(US|CA)/i.test(locale);
  var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var buddies = [["mochi", "Mochi"], ["twinkle", "Twinkle"], ["pip", "Pip"], ["nimbus", "Nimbus"], ["bolt", "Bolt"], ["pebble", "Pebble"]];
  // Words here read the same in British and American English.
  var packs = {
    kind: ["Being kind", [["Say something nice to someone", "smile"], ["Hold the door for someone", "hand"], ["Share a toy", "toys"], ["Draw a picture for someone", "edit"], ["Ask someone to play with you", "smile"], ["Write a thank you note", "edit"], ["Let someone else go first", "heart"], ["Give three compliments", "star"], ["Smile at five people", "smile"], ["Call someone you miss", "phone"], ["Read a story to someone", "book"], ["Thank the person who cooked", "cook"], ["Thank a teacher", "backpack"], ["Leave a kind note to find", "heart"], ["Give someone a hug", "heart"], ["Listen without interrupting", "sound"], ["Sit with someone new", "family"], ["Say good morning to everyone", "sun"], ["Tell a joke to cheer someone up", "smile"], ["Make a card for someone", "gift"]]],
    help: ["Helping at home", [["Help make dinner", "cook"], ["Clear the table for everyone", "dishes"], ["Make someone else’s bed", "bed"], ["Put away ten things", "toys"], ["Match all the socks", "shirt"], ["Water the plants", "plant"], ["Carry the bags inside", "backpack"], ["Feed or brush a pet", "paw"], ["Sweep the floor", "broom"], ["Wipe the table", "sparkle"], ["Do someone else’s job today", "family"], ["Help find something lost", "flag"], ["Put everyone’s shoes in pairs", "shoe"]]],
    give: ["Giving", [["Pick a toy to give away", "toys"], ["Pick a book to give away", "book"], ["Give food to a food bank", "gift"], ["Find clothes you’ve outgrown", "shirt"], ["Bake something to share", "cook"], ["Put a coin in a giving jar", "heart"], ["Pick up ten bits of litter", "bin"], ["Put out water for the birds", "plant"], ["Take a treat next door", "gift"], ["Choose who the jar will help", "family"], ["Share a treat", "icecream"]]],
    less: ["Going without", [["One hour without screens", "tablet"], ["No grumbling until lunch", "smile"], ["Give someone the best seat", "car"], ["Let someone else pick the show", "play"], ["Walk instead of driving", "shoe"], ["Turn off lights you don’t need", "sun"], ["Five quiet minutes", "moon"], ["Use less water today", "bath"], ["No screens at the table", "phone"]]],
    pray: ["Prayer and thanks", [["Say thank you for three things", "heart"], ["Say a prayer for a friend", "heart"], ["Pray for someone who is unwell", "heart"], ["Light a candle with a grown-up", "flame"], ["Read a Bible story together", "book"], ["Learn a short prayer", "book"], ["Pray for people far away", "star"], ["Say thank you before you eat", "table"], ["Sing a song you love", "sound"], ["Share the best part of today", "sun"]]],
    iftar: ["Iftar and family", [["Set the table for iftar", "table"], ["Pass the dates around", "hand"], ["Fill the water jug", "dishes"], ["Help cook one dish", "cook"], ["Clear up after iftar", "sparkle"], ["Take a plate next door", "gift"], ["Ask a grandparent for a story", "phone"], ["Choose tomorrow’s good deed", "star"]]],
    faith: ["Prayer and Quran", [["Learn a short dua", "book"], ["Say salaam first", "smile"], ["Read Quran with a grown-up", "book"], ["Say Alhamdulillah for three things", "heart"], ["Make dua for a friend", "heart"], ["Lay out the prayer mats", "sparkle"], ["Learn a story about a prophet", "book"], ["Learn one of Allah’s names", "star"], ["Pray together as a family", "family"], ["Make dua for someone unwell", "heart"]]],
  };
  var sundays = [["Go for a family walk", "shoe"], ["Play a game together", "gamepad"], ["Choose a story to share", "book"], ["Call or visit family", "phone"], ["Bake something nice", "cook"], ["Palm Sunday", "plant"]];
  var fridays = [["Share iftar with someone", "table"], ["Call or visit family", "phone"], ["Cook something together", "cook"], ["Make Eid cards", "edit"], ["Help get ready for Eid", "broom"]];
  // The first day of fasting that astronomers expect. The moon decides, so the page lets families move it.
  var ramadans = { 2027: [2027, 1, 8], 2028: [2028, 0, 28], 2029: [2029, 0, 16] };
  // Chore, picture, and the days it starts on (0 is Sunday).
  var chores = [["Make my bed", "bed", "0123456"], ["Set the table", "table", "135"], ["Do the dishes", "dishes", "24"], ["Take out the trash", "bin", "2"], ["Pick up my room", "toys", "6"], ["Put away laundry", "shirt", "0"], ["Feed the pet", "paw", "0123456"], ["Water the plants", "plant", "3"], ["Vacuum", "vacuum", "6"], ["Clean the bathroom", "bath", "6"], ["Sweep the floor", "broom", "4"], ["Homework", "book", "1234"], ["Practice", "sound", "135"], ["Pack my bag", "backpack", "01234"]];
  var mostChores = 8, perDay = 4;

  function key(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function add(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function short(d) { var m = months[d.getMonth()].slice(0, 3); return american ? m + " " + d.getDate() : d.getDate() + " " + m; }
  // The date of Easter Sunday (Gregorian calendar, Meeus and Butcher).
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, g = Math.floor((8 * b + 13) / 25);
    var h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    var n = h + l - 7 * m + 114;
    return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
  }
  function shuffle(list) {
    list = list.slice();
    for (var i = list.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1)), hold = list[i];
      list[i] = list[j];
      list[j] = hold;
    }
    return list;
  }

  function mount(root) {
    var kind = root.getAttribute("data-calendar"), lent = kind === "lent", ramadan = kind === "ramadan", chore = kind === "chores";
    var now = new Date(), first = new Date(now.getFullYear(), now.getMonth() + (now.getDate() > 15 ? 1 : 0), 1);
    if (root.hasAttribute("data-from") && first < new Date(root.getAttribute("data-from") + "T00:00")) first = new Date(root.getAttribute("data-from") + "T00:00");
    var state = {
      name: "", year: first.getFullYear(), month: first.getMonth(), week: american ? 0 : 1, packs: (root.getAttribute("data-packs") || "kind help give").split(" "), own: {}, at: "",
      chores: chores.slice(0, 5).map(function (c) { return { name: c[0], icon: c[1], days: c[2] }; }), theme: root.getAttribute("data-theme") || "grape", buddy: root.getAttribute("data-buddy") || "mochi", look: "bright", paper: K.defaultPaper(), first: 0, length: 30,
    };
    if (lent) state.year = now > easter(now.getFullYear()) ? now.getFullYear() + 1 : now.getFullYear();
    function moon(year) { var m = ramadans[year]; return new Date(m[0], m[1], m[2]); }
    if (ramadan) state.year = +Object.keys(ramadans).filter(function (y) { return now < add(moon(y), 31); })[0] || 2029;
    var offered = lent ? "kind help give less pray" : ramadan ? "kind help give iftar faith" : "kind help give";
    var deck = [];
    // The packs take turns, so a week always has a mix. The first page is the same for everyone; Shuffle changes it.
    function deal(mix) {
      var piles = state.packs.map(function (id) { return mix ? shuffle(packs[id][1]) : packs[id][1].slice(); });
      deck = [];
      while (piles.some(function (p) { return p.length; })) piles.forEach(function (p) { if (p.length) deck.push(p.shift()); });
    }
    function onDay(day) {
      return state.chores.filter(function (c) { return c.days.indexOf(day) >= 0; });
    }
    // Every square: date, words, picture, and what sort of square it is.
    function squares() {
      var list = [], d, n = 0, end, i;
      if (lent) {
        end = easter(state.year);
        d = add(end, -46);
        for (i = 0; i < 47; i += 1) {
          var day = add(d, i), sunday = i % 7 === 4;
          if (i === 46) list.push({ date: day, text: "Happy Easter!", icon: "sun", type: "end" });
          else if (sunday) list.push({ date: day, text: sundays[(i - 4) / 7][0], icon: sundays[(i - 4) / 7][1], type: "rest" });
          else { list.push({ date: day, text: deck[n % deck.length][0], icon: deck[n % deck.length][1], n: n + 1 }); n += 1; }
        }
      } else if (ramadan) {
        d = add(moon(state.year), state.first);
        for (i = 0; i <= state.length; i += 1) {
          var date = add(d, i), friday = date.getDay() === 5 && fridays[Math.floor(i / 7)];
          if (i === state.length) list.push({ date: date, text: "Eid Mubarak!", icon: "moon", type: "end" });
          else if (friday) list.push({ date: date, text: friday[0], icon: friday[1], type: "rest", n: i + 1 });
          else { list.push({ date: date, text: deck[n % deck.length][0], icon: deck[n % deck.length][1], n: i + 1 }); n += 1; }
        }
      } else {
        end = new Date(state.year, state.month + 1, 0).getDate();
        for (i = 1; i <= end; i += 1) {
          d = new Date(state.year, state.month, i);
          if (chore) list.push({ date: d, chores: onDay(d.getDay()).slice(0, perDay) });
          else if (state.month === 1 && i === 17) list.push({ date: d, text: "Random Acts of Kindness Day: do three!", icon: "star", type: "rest" });
          else if (state.month === 10 && i === 13) list.push({ date: d, text: "World Kindness Day: do three!", icon: "star", type: "rest" });
          else { list.push({ date: d, text: deck[n % deck.length][0], icon: deck[n % deck.length][1] }); n += 1; }
        }
      }
      list.forEach(function (s) {
        var typed = state.own[key(s.date)];
        if (typed !== undefined) s.text = typed;
      });
      return list;
    }
    function heading() {
      var who = state.name.trim();
      who = who ? who + (/s$/i.test(who) ? "’ " : "’s ") : "";
      if (lent || ramadan) return (who || "Our ") + (lent ? "Lent" : "Ramadan") + " Calendar";
      return who + months[state.month] + (chore ? " Chores" : " Kindness Calendar");
    }
    function sheet() {
      var t = K.themes[state.theme], list = squares(), week = lent ? 1 : state.week;
      var gap = (list[0].date.getDay() - week + 7) % 7, rows = Math.ceil((gap + list.length) / 7), html = "", i;
      var line = lent ? "40 small things to do before Easter. Color each square when it’s done." : ramadan ? state.length + " small good things to do before Eid. Color each square when it’s done." : chore ? "Check each box when it’s done. A new month is a fresh start." : "One small kind thing a day. Color each square when it’s done.";
      if (K.colourWord === "Colour") line = line.replace("Color", "Colour");
      if (!american) line = line.replace("Check each box", "Tick each box");
      html += '<div class="sheet ' + (lent ? "sheet-portrait" : "sheet-landscape") + " sheet-cal is-" + kind + " is-" + state.look + '" style="--strong:' + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + (state.look === "ink" ? "#fff" : t.page) + ";--border:" + t.border + ";--rows:" + rows + '"><div class="sheet-head">' + K.buddySvg(state.buddy, "sheet-buddy") + '<div class="sheet-title"><h2' + (heading().length > 26 ? ' class="is-long"' : "") + ">" + K.esc(heading()) + "</h2><p>" + line + '</p></div><div class="cal-year">' + state.year + "</div></div>";
      html += '<div class="cal-grid is-' + rows + '">';
      for (i = 0; i < 7; i += 1) html += "<b>" + (lent ? weekdays[(i + week) % 7].slice(0, 3) : weekdays[(i + week) % 7]) + "</b>";
      for (i = 0; i < gap; i += 1) html += '<i class="cal-off">' + ((lent || ramadan) && i === 0 ? K.iconSvg(lent ? "heart" : "moon", t.main) : "") + "</i>";
      list.forEach(function (s) {
        var id = key(s.date), at = state.at === id && !chore;
        if (chore) html += '<div class="cal-day"><em>' + s.date.getDate() + "</em><ul>" + s.chores.map(function (c) { return "<li><i></i><span>" + K.esc(c.name) + "</span></li>"; }).join("") + "</ul></div>";
        else html += '<div class="cal-day' + (s.type ? " is-" + s.type : "") + (at ? " is-at" : "") + '" data-day="' + id + '"><em>' + (lent || ramadan ? (s.n || "") + "<small>" + short(s.date) + "</small>" : s.date.getDate()) + "</em>" + K.iconSvg(s.icon, s.type ? t.strong : t.main) + "<span>" + (s.text ? K.esc(s.text) : "&nbsp;") + "</span></div>";
      });
      for (i = gap + list.length; i < rows * 7; i += 1) html += '<i class="cal-off"></i>';
      return html + '</div><div class="sheet-foot">' + K.footer(t) + "</div></div>";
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

    function choose(label, k, options, value) {
      return '<select class="cal-select" aria-label="' + label + '" data-s="' + k + '">' + options.map(function (o) { return '<option value="' + o[0] + '"' + (String(o[0]) === String(value) ? " selected" : "") + ">" + K.esc(o[1]) + "</option>"; }).join("") + "</select>";
    }
    function years() {
      var y = now.getFullYear();
      if (ramadan) return Object.keys(ramadans).filter(function (n) { return n >= y; }).map(function (n) { return [n, n]; });
      if (lent && now > easter(y)) y += 1;
      return [y, y + 1, y + 2].map(function (n) { return [n, String(n)]; });
    }
    function renderControls() {
      var html = K.field("Name", '<input type="text" maxlength="16" autocomplete="off" data-k="name" placeholder="Leave empty for everyone" value="' + K.esc(state.name) + '" />');
      html += K.field(lent || ramadan ? "Year" : "Month", '<div class="cal-when">' + (lent || ramadan ? "" : choose("Month", "month", months.map(function (m, i) { return [i, m]; }), state.month)) + choose("Year", "year", years(), state.year) + "</div>");
      if (ramadan) {
        html += K.field("First day of fasting", '<div class="cal-when">' + choose("First day of fasting", "first", [-1, 0, 1, 2].map(function (n) { var d = add(moon(state.year), n); return [n, weekdays[d.getDay()] + " " + short(d) + (n ? "" : " (expected)")]; }), state.first) + '</div><p class="maker-note">It depends on the moon, so choose the day your family or mosque follows.</p>');
        html += K.field("How many days?", K.radios("How many days?", "length", [["29", "29 days"], ["30", "30 days"]], String(state.length)));
      }
      if (chore) {
        html += K.field("Chores (" + state.chores.length + " of " + mostChores + ")", '<div class="chore-pick">' + chores.map(function (c) {
          var on = state.chores.some(function (x) { return x.name === c[0]; });
          return '<button type="button" aria-pressed="' + on + '" data-chore="' + c[0] + '"' + (!on && state.chores.length >= mostChores ? " disabled" : "") + ">" + K.iconSvg(c[1], "currentColor") + "<span>" + c[0] + "</span></button>";
        }).join("") + state.chores.filter(function (x) { return !chores.some(function (c) { return c[0] === x.name; }); }).map(function (x) {
          return '<button type="button" aria-pressed="true" data-chore="' + K.esc(x.name) + '" aria-label="Remove: ' + K.esc(x.name) + '"><span>' + K.esc(x.name) + " ×</span></button>";
        }).join("") + "</div>");
        html += K.field("Add your own", '<form class="add-chore"><input type="text" maxlength="20" placeholder="e.g. Walk the dog" aria-label="Add your own chore" /><button type="submit"' + (state.chores.length >= mostChores ? " disabled" : "") + ">Add</button></form>");
        if (state.chores.length) html += K.field("Which days?", '<div class="cal-days">' + state.chores.map(function (c, n) {
          var row = "";
          for (var i = 0; i < 7; i += 1) {
            var d = (i + state.week) % 7, on = c.days.indexOf(d) >= 0;
            row += '<button type="button" aria-pressed="' + on + '" data-on="' + n + "-" + d + '" aria-label="' + K.esc(c.name) + " on " + weekdays[d] + '"' + (!on && onDay(d).length >= perDay ? " disabled" : "") + ">" + weekdays[d].charAt(0) + "</button>";
          }
          return "<div><span>" + K.esc(c.name) + "</span><div>" + row + "</div></div>";
        }).join("") + '</div><p class="maker-note">Up to four chores fit on a day. A letter that’s faded means that day is full.</p>');
      } else {
        html += K.field("What goes in the squares", '<div class="chore-pick">' + offered.split(" ").map(function (id) {
          var on = state.packs.indexOf(id) >= 0;
          return '<button type="button" aria-pressed="' + on + '" data-pack="' + id + '"' + (on && state.packs.length === 1 ? " disabled" : "") + "><span>" + packs[id][0] + "</span></button>";
        }).join("") + '</div><button type="button" class="button" data-mix>Shuffle the ideas</button>');
        var list = squares(), now2 = list.filter(function (s) { return key(s.date) === state.at; })[0] || list[0];
        html += K.field("Change a square", '<div class="cal-when">' + choose("Which day", "at", list.map(function (s) { return [key(s.date), short(s.date)]; }), key(now2.date)) + '<input type="text" maxlength="36" autocomplete="off" aria-label="What to do that day" data-k="own" value="' + K.esc(now2.text) + '" /></div><p class="maker-note">Or tap any square on the calendar.</p>');
      }
      if (!lent) html += K.field("Week starts on", K.radios("Week starts on", "week", [["0", "Sunday"], ["1", "Monday"]], String(state.week)));
      html += K.field(K.colourWord, '<div class="theme-pick" role="radiogroup" aria-label="' + K.colourWord + '">' + Object.keys(K.themes).map(function (id) { return '<button type="button" role="radio" aria-label="' + K.themes[id].name + '" aria-checked="' + (state.theme === id) + '" data-theme="' + id + '" style="--sw:' + K.themes[id].main + '"></button>'; }).join("") + "</div>");
      html += K.field("Pick a Buddy", '<div class="buddy-pick" role="radiogroup" aria-label="Buddy">' + buddies.map(function (b) { return '<button type="button" role="radio" aria-checked="' + (state.buddy === b[0]) + '" data-buddy="' + b[0] + '">' + K.buddySvg(b[0]) + "<span>" + b[1] + "</span></button>"; }).join("") + "</div>");
      html += K.field("Look", K.radios("Look", "look", [["bright", "Bright"], ["ink", "Save ink"]], state.look));
      html += K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
      html += '<button type="button" class="button primary print-btn" data-print>Print the calendar</button><p class="maker-note">Free, no sign-up. What you type stays on this page. Choose “Save as PDF” in the print window to keep a copy.</p>';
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
      var again = Array.prototype.filter.call(controls.querySelectorAll("button, input, select"), function (el) { return attribute === "own" ? el.matches(".add-chore input") : el.getAttribute(attribute) === String(value); })[0];
      if (again) again.focus({ preventScroll: true });
    }
    controls.addEventListener("input", function (e) {
      var k = e.target.getAttribute("data-k");
      if (k === "name") state.name = e.target.value;
      else if (k === "own") {
        state.at = controls.querySelector('[data-s="at"]').value;
        state.own[state.at] = e.target.value;
      } else return;
      renderSheet();
    });
    controls.addEventListener("change", function (e) {
      var k = e.target.getAttribute("data-s");
      if (!k) return;
      state[k] = k === "at" ? e.target.value : Number(e.target.value);
      if (k === "year") state.first = 0;
      if (k !== "at") state.at = "";
      all("data-s", k);
    });
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = e.target.querySelector("input").value.trim();
      if (!text || state.chores.length >= mostChores || state.chores.some(function (c) { return c.name.toLowerCase() === text.toLowerCase(); })) return;
      var known = chores.filter(function (c) { return c[0].toLowerCase() === text.toLowerCase(); })[0];
      put(known || [text, "star", "6"]);
      all("own");
    });
    // A new chore starts on its usual days, leaving out days that are already full.
    function put(c) {
      state.chores.push({ name: c[0], icon: c[1], days: c[2].split("").filter(function (d) { return onDay(+d).length < perDay; }).join("") });
    }
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button"), value;
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) {
        state.at = "";
        renderSheet();
        return K.printSheet(stage);
      }
      if (b.hasAttribute("data-mix")) {
        deal(true);
        return all("data-mix", "");
      }
      if (b.hasAttribute("data-pack")) {
        value = b.getAttribute("data-pack");
        var i = state.packs.indexOf(value);
        if (i >= 0) state.packs.splice(i, 1);
        else state.packs.push(value);
        deal();
        return all("data-pack", value);
      }
      if (b.hasAttribute("data-chore")) {
        value = b.getAttribute("data-chore");
        var has = state.chores.some(function (c) { return c.name === value; });
        if (has) state.chores = state.chores.filter(function (c) { return c.name !== value; });
        else put(chores.filter(function (c) { return c[0] === value; })[0]);
        return all("data-chore", value);
      }
      if (b.hasAttribute("data-on")) {
        value = b.getAttribute("data-on").split("-");
        var c = state.chores[+value[0]];
        c.days = c.days.indexOf(value[1]) >= 0 ? c.days.replace(value[1], "") : c.days + value[1];
        // A chore with no days left comes off the list.
        if (!c.days) state.chores.splice(+value[0], 1);
        return all("data-on", value.join("-"));
      }
      ["week", "length", "theme", "buddy", "look", "paper"].some(function (k) {
        var v = b.getAttribute("data-" + k);
        if (v === null) return false;
        state[k] = k === "week" || k === "length" ? Number(v) : v;
        all("data-" + k, v);
        return true;
      });
    });
    stage.addEventListener("click", function (e) {
      var day = e.target.closest("[data-day]");
      if (!day) return;
      state.at = day.getAttribute("data-day");
      all("data-k", "own");
      var box = controls.querySelector('[data-k="own"]');
      if (box) box.select();
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    if (!chore) deal();
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-calendar]"), mount);
})();
