/* Chore coupon (US) and voucher (UK) maker, plus coupons grown-ups give to kids (data-for="kids"). Loaded after printables.js. No tracking, nothing leaves the page. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  if (!K) return;

  var us = document.documentElement.lang === "en-US";
  var thing = us ? "coupon" : "voucher";
  // The first card on the sheet is the cover, so seven more fill the page.
  var maxCards = 7;
  var themeOrder = ["bubblegum", "sky", "lime", "orange", "grape", "sunshine"];
  var mum = us ? "Mom" : "Mum";
  var occasions = {
    any: { label: "Any day", to: mum, line: "For " },
    christmas: { label: "Christmas", to: mum, line: "Merry Christmas, " },
    valentines: { label: "Valentine’s", to: mum, line: "Happy Valentine’s Day, " },
    mothers: { label: "Mother’s Day", to: mum, line: "Happy Mother’s Day, " },
    fathers: { label: "Father’s Day", to: "Dad", line: "Happy Father’s Day, " },
    birthday: { label: "Birthday", to: mum, line: "Happy Birthday, " },
  };
  var ideas = (
    us
      ? [
          ["Breakfast in bed", "cook"],
          ["One big hug, any time you like", "heart"],
          ["I’ll set the table without being asked", "table"],
          ["I’ll clean my room, no complaining", "bed"],
          ["An hour of peace and quiet", "moon"],
          ["You pick the movie tonight", "film"],
          ["Any one chore, you choose", "star"],
          ["I’ll do the dishes tonight", "dishes"],
          ["I’ll vacuum one room, you choose which", "vacuum"],
          ["I’ll take out the trash", "bin"],
          ["I’ll help wash the car", "car"],
        ]
      : [
          ["Breakfast in bed", "cook"],
          ["One big hug, any time you like", "heart"],
          ["I’ll lay the table without being asked", "table"],
          ["I’ll tidy my room, no moaning", "bed"],
          ["An hour of peace and quiet", "moon"],
          ["You pick the film tonight", "film"],
          ["Any one job, you choose", "star"],
          ["I’ll wash up tonight", "dishes"],
          ["I’ll hoover one room, you choose which", "vacuum"],
          ["I’ll put the bins out", "bin"],
          ["I’ll help wash the car", "car"],
        ]
  )
    .concat([
      ["I’ll walk the dog", "paw"],
      ["I’ll help cook dinner", "cook"],
      ["I’ll fold the laundry", "shirt"],
      ["I’ll be ready on time, no reminders", "clock"],
      ["I’ll read you a story", "book"],
      ["I’ll water the plants", "plant"],
    ])
    .map(function (i) {
      return { title: i[0], icon: i[1] };
    });

  // Shown first on the Mother’s Day pages, ahead of the everyday ideas.
  var forMum = (
    us
      ? [
          ["Breakfast in bed", "cook"],
          ["Sleep in, we’ll be quiet", "moon"],
          ["A long bath, nobody knocks", "bath"],
          ["One big hug, any time you like", "heart"],
          ["Flowers I picked for you", "plant"],
          ["You pick the movie tonight", "film"],
          ["I’ll do one of your chores today", "star"],
          ["A walk, just you and me", "shoe"],
          ["A song or a dance, just for you", "sound"],
          ["A nice photo, no silly faces", "camera"],
        ]
      : [
          ["Breakfast in bed", "cook"],
          ["A lie-in, and we’ll be quiet", "moon"],
          ["A long bath, nobody knocks", "bath"],
          ["One big hug, any time you like", "heart"],
          ["Flowers I picked for you", "plant"],
          ["You pick the film tonight", "film"],
          ["I’ll do one of your jobs today", "star"],
          ["A walk, just you and me", "shoe"],
          ["A song or a dance, just for you", "sound"],
          ["A nice photo, no silly faces", "camera"],
        ]
  ).map(function (i) {
    return { title: i[0], icon: i[1] };
  });

  // Treats a grown-up gives a child. Most cost nothing.
  var treats = [
    ["Stay up 30 minutes later", "moon"],
    ["You pick the movie tonight", "film"],
    ["Skip one chore, you choose", "star"],
    ["Two extra bedtime stories", "book"],
    ["You choose what’s for dinner", "table"],
    ["An hour of anything, just us two", "heart"],
    ["Bake something with me", "cook"],
    ["Breakfast in bed", "bed"],
    ["A trip to the park, you pick", "shoe"],
    ["Game night, you choose the game", "gamepad"],
    ["30 extra minutes of screen time", "tablet"],
    ["Ice cream after dinner", "icecream"],
    ["You choose the music in the car", "sound"],
    ["Pajama day, all day", "shirt"],
    ["Camp out in the living room", "mountain"],
    ["Invite a friend over", "family"],
    ["One big hug, any time you like", "heart"],
  ].map(function (i) {
    return { title: i[0], icon: i[1] };
  });

  // Opens on whichever day is coming up next. Mother’s Day is in March in the UK and May in the US.
  function nextOccasion(date) {
    var m = date.getMonth() + 1;
    var d = date.getDate();
    if (m === 12 && d <= 25) return "christmas";
    if (m === 12 || m === 1 || (m === 2 && d <= 14)) return "valentines";
    if (us ? m <= 4 || (m === 5 && d <= 14) : m === 2 || m === 3) return "mothers";
    if (m === 5 || (m === 6 && d <= 21)) return "fathers";
    return "any";
  }

  function vars(id) {
    var t = K.themes[id];
    return "--strong:" + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + t.page + ";--border:" + t.border;
  }
  function person(name) {
    return name.trim() ? K.esc(name.trim()) : "<i></i>";
  }

  function sheet(s, occasions) {
    var many = s.cards.length;
    var html =
      '<div class="sheet sheet-portrait sheet-coupons" style="' + vars("grape") + '"><p class="coupon-cut">Cut along the dashed lines</p><div class="coupon-grid">' +
      '<div class="coupon is-cover" style="' + vars(s.theme) + '">' + K.buddySvg(s.buddy, "coupon-buddy") +
      "<div><strong>" + K.esc(occasions[s.occasion].line) + (s.to.trim() ? person(s.to) + "!" : person("")) + "</strong><span>" +
      (many === 1 ? "One " + thing : many + " " + thing + "s") + " from " + person(s.from) + "</span></div></div>";
    s.cards.forEach(function (card, i) {
      var theme = themeOrder[(themeOrder.indexOf(s.theme) + i + 1) % themeOrder.length];
      html +=
        '<div class="coupon" style="' + vars(theme) + '"><div class="coupon-icon">' + K.iconSvg(card.icon, K.themes[theme].strong) + "</div>" +
        "<div><small>This " + thing + " is good for</small><strong>" + K.esc(card.title) + "</strong><span>To " + person(s.to) + ", love from " + person(s.from) + "</span></div></div>";
    });
    return html + '</div><div class="sheet-foot">' + K.footer(K.themes.grape) + "</div></div>";
  }

  function mount(root) {
    var kids = root.getAttribute("data-for") === "kids";
    var list0 = kids ? treats : ideas;
    if (!kids && root.getAttribute("data-occasion") === "mothers") {
      list0 = forMum.concat(
        ideas.filter(function (c) {
          return !forMum.some(function (m) { return m.title === c.title; });
        })
      );
    }
    var days = occasions;
    if (kids) {
      days = {};
      ["valentines", "birthday", "christmas", "any"].forEach(function (o) {
        days[o] = { label: occasions[o].label, to: "", line: occasions[o].line };
      });
    }
    var occasion = root.getAttribute("data-occasion") || nextOccasion(new Date());
    var state = {
      occasion: occasion,
      to: days[occasion].to,
      from: kids ? mum + " and Dad" : "",
      buddy: root.getAttribute("data-buddy") || "mochi",
      theme: root.getAttribute("data-theme") || "bubblegum",
      cards: list0.slice(0, maxCards),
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
      var full = state.cards.length >= maxCards;
      var html = K.field("What’s it for?", K.radios("What’s it for?", "occasion", Object.keys(days).map(function (o) { return [o, days[o].label]; }), state.occasion));
      html += K.field("Who’s it for?", '<input type="text" maxlength="14" autocomplete="off" data-k="to"' + (kids ? ' placeholder="Your child’s name"' : "") + ' value="' + K.esc(state.to) + '" />');
      html += K.field("Who’s it from?", '<input type="text" maxlength="14" autocomplete="off" data-k="from" placeholder="Leave empty to write it in" value="' + K.esc(state.from) + '" />');
      var list = list0.concat(
        state.cards.filter(function (c) {
          return !list0.some(function (i) { return i.title === c.title; });
        })
      );
      html += K.field(
        (us ? "Coupons (" : "Vouchers (") + state.cards.length + " of " + maxCards + ")",
        '<div class="chore-pick">' +
          list
            .map(function (c) {
              var on = state.cards.some(function (k) { return k.title === c.title; });
              return '<button type="button" aria-pressed="' + on + '" data-card="' + K.esc(c.title) + '" data-icon="' + c.icon + '"' + (!on && full ? " disabled" : "") + ">" + K.iconSvg(c.icon, "currentColor") + "<span>" + K.esc(c.title) + "</span></button>";
            })
            .join("") +
          '</div><form class="add-chore"><input type="text" maxlength="42" placeholder="Write your own" aria-label="Write your own ' + thing + '" /><button type="submit"' + (full ? " disabled" : "") + ">Add</button></form>" +
          (full ? '<p class="maker-hint">The page is full. Tap one to take it off, then add another.</p>' : "")
      );
      html += K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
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
      stage.innerHTML = sheet(state, days);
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
      var title = e.target.querySelector("input").value.trim();
      if (!title || state.cards.length >= maxCards) return;
      if (!state.cards.some(function (c) { return c.title.toLowerCase() === title.toLowerCase(); })) state.cards.push({ title: title, icon: "heart" });
      all(".add-chore input");
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      var card = b.getAttribute("data-card");
      if (card !== null) {
        var at = state.cards.findIndex(function (c) { return c.title === card; });
        if (at >= 0) state.cards.splice(at, 1);
        else if (state.cards.length < maxCards) state.cards.push({ title: card, icon: b.getAttribute("data-icon") });
        return all('[data-card="' + CSS.escape(card) + '"]');
      }
      if (b.hasAttribute("data-paper")) {
        state.paper = b.getAttribute("data-paper");
        return all('[data-paper="' + state.paper + '"]');
      }
      if (b.hasAttribute("data-occasion")) {
        // Follow the day to Mum or Dad, unless someone has typed a name of their own.
        var untouched = state.to === days[state.occasion].to;
        state.occasion = b.getAttribute("data-occasion");
        if (untouched) state.to = days[state.occasion].to;
        all('[data-occasion="' + state.occasion + '"]');
      }
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-coupons]"), mount);
})();
