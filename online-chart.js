/* Online reward chart: tap to add stickers, saved in this browser only. Loaded after printables.js.
   No tracking and no account. The chart is kept in localStorage on this device and never sent anywhere. */
(function () {
  "use strict";
  var K = window.__SYC_KIT;
  var root = document.querySelector("[data-online-chart]");
  if (!K || !root) return;

  var KEY = "syc-online-chart";
  var MAX_CHARTS = 6;
  var sizes = [5, 10, 15, 20, 30];
  var buddies = { mochi: "Mochi", twinkle: "Twinkle", pip: "Pip", nimbus: "Nimbus", bolt: "Bolt", pebble: "Pebble" };
  var INK = "#231B3D";
  function p(d, fill, more) { return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (more || "") + "/>"; }
  function c(x, y, r, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/>'; }
  function dot(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + INK + '" stroke="none"/>'; }
  // Stickers drawn on a 64 by 64 grid, plus the six Buddies.
  var drawn = {
    star: ["Star", p("M32 5l8.200 16.800 18.600 2.700-13.400 13 3.200 18.500L32 47.300 15.400 56l3.200-18.500-13.400-13 18.600-2.700z", "#FFC31F") + dot(26, 31, 2.300) + dot(38, 31, 2.300) + p("M27 37q5 5 10 0")],
    heart: ["Heart", p("M32 56C4 38 8 12 22 11c6 0 9 4 10 8 1-4 4-8 10-8 14 1 18 27-10 45z", "#F4579E") + p("M17 25c0-4 2-6 5-7", "", ' stroke="#fff"')],
    rainbow: ["Rainbow", p("M4 48a28 28 0 0 1 56 0H49a17 17 0 0 0-34 0z", "#F4579E") + p("M10 48a22 22 0 0 1 44 0h-5a17 17 0 0 0-34 0z", "#FFC31F") + p("M15 48a17 17 0 0 1 34 0h-6a11 11 0 0 0-22 0z", "#3AA7F5") + p("M3 53a6 6 0 0 1 7-8 8 8 0 0 1 14 3 5 5 0 0 1 0 9H8a5 5 0 0 1-5-4zM40 53a6 6 0 0 1 7-8 8 8 0 0 1 12 3 5 5 0 0 1 0 9H45a5 5 0 0 1-5-4z", "#fff")],
    rocket: ["Rocket", p("M22 44l-10 6 2-14 8-8M42 44l10 6-2-14-8-8", "#F4579E") + p("M27 47h10l-5 12z", "#FF8A3D") + p("M32 4c12 8 14 26 9 43H23C18 30 20 12 32 4z", "#fff") + c(32, 25, 6, "#3AA7F5")],
    flower: ["Flower", c(32, 15, 10, "#8F7BFF") + c(48, 27, 10, "#8F7BFF") + c(42, 46, 10, "#8F7BFF") + c(22, 46, 10, "#8F7BFF") + c(16, 27, 10, "#8F7BFF") + c(32, 32, 9, "#FFC31F") + dot(29, 31, 1.600) + dot(35, 31, 1.600) + p("M29 35q3 2.500 6 0")],
    cupcake: ["Cupcake", p("M13 36h38l-6 22H19z", "#3AA7F5") + p("M25 37l2 20M39 37l-2 20") + p("M10 37c-3-9 5-13 9-13 1-9 25-9 26 0 4 0 12 4 9 13z", "#FFB3D6") + c(32, 11, 5, "#F0534A")],
    ball: ["Ball", c(32, 32, 25, "#fff") + p("M32 21l11 8-4 12H25l-4-12z", INK) + p("M32 21V7M43 29l13-5M39 41l8 11M25 41l-8 11M21 29L8 24")],
    crown: ["Crown", p("M8 50L5 19l15 12L32 9l12 22 15-12-3 31z", "#FFC31F") + p("M8 50h48v7H8z", "#FF8A3D") + c(32, 40, 4, "#F4579E")],
  };
  var stickerNames = Object.keys(drawn).concat(Object.keys(buddies));
  function sticker(name) {
    if (drawn[name]) return '<svg class="oc-pic" viewBox="0 0 64 64" aria-hidden="true">' + drawn[name][1] + "</svg>";
    return K.buddySvg(buddies[name] ? name : "twinkle", "oc-buddy-sticker");
  }
  function stickerWord(name) { return drawn[name] ? drawn[name][0] : buddies[name] || "Star"; }

  function fresh(n) {
    return { name: "", what: "", reward: "", size: 10, buddy: Object.keys(buddies)[n % 6], theme: Object.keys(K.themes)[(n * 2) % 6], spots: {}, done: 0 };
  }
  // Anything odd in storage (an older version, or edited by hand) falls back to a sensible chart.
  function clean(raw) {
    var chart = fresh(0);
    if (!raw || typeof raw !== "object") return chart;
    ["name", "what", "reward"].forEach(function (key) { if (typeof raw[key] === "string") chart[key] = raw[key].slice(0, 40); });
    if (sizes.indexOf(raw.size) >= 0) chart.size = raw.size;
    if (buddies[raw.buddy]) chart.buddy = raw.buddy;
    if (K.themes[raw.theme]) chart.theme = raw.theme;
    if (raw.done > 0) chart.done = Math.floor(raw.done);
    Object.keys(raw.spots || {}).forEach(function (i) { if (i >= 0 && i < chart.size && stickerNames.indexOf(raw.spots[i]) >= 0) chart.spots[i] = raw.spots[i]; });
    return chart;
  }
  var store = null;
  try {
    store = window.localStorage;
    store.setItem(KEY + "-test", "1");
    store.removeItem(KEY + "-test");
  } catch (e) {
    store = null;
  }
  var saved = null;
  try {
    saved = store && JSON.parse(store.getItem(KEY));
  } catch (e) {
    saved = null;
  }
  var state = { on: 0, pick: "star", charts: [] };
  if (saved && Array.isArray(saved.charts) && saved.charts.length) {
    state.charts = saved.charts.slice(0, MAX_CHARTS).map(clean);
    state.on = saved.on >= 0 && saved.on < state.charts.length ? Math.floor(saved.on) : 0;
    if (stickerNames.indexOf(saved.pick) >= 0) state.pick = saved.pick;
  } else {
    var first = fresh(0);
    first.theme = root.getAttribute("data-theme") || first.theme;
    first.buddy = root.getAttribute("data-buddy") || first.buddy;
    state.charts = [first];
  }
  function save() {
    if (!store) return;
    try {
      store.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      store = null;
      renderSettings();
    }
  }
  function chart() { return state.charts[state.on]; }
  function count(ch) { return Object.keys(ch.spots).length; }
  function heading(ch) {
    var name = ch.name.trim();
    return name ? name + (/s$/i.test(name) ? "’" : "’s") + " Reward Chart" : "My Reward Chart";
  }

  var settings = document.createElement("div");
  settings.className = "maker-controls oc-settings";
  var side = document.createElement("div");
  side.className = "maker-preview oc-side";
  var tabs = document.createElement("div");
  tabs.className = "oc-tabs";
  var board = document.createElement("div");
  board.className = "oc-board";
  var say = document.createElement("p");
  say.className = "vis-say";
  say.setAttribute("role", "status");
  side.appendChild(tabs);
  side.appendChild(board);
  root.appendChild(settings);
  root.appendChild(side);
  root.appendChild(say);

  function renderTabs() {
    var html = state.charts
      .map(function (ch, i) {
        return '<button type="button" aria-pressed="' + (i === state.on) + '" data-chart="' + i + '">' + K.buddySvg(ch.buddy) + "<span>" + K.esc(ch.name.trim() || "Chart " + (i + 1)) + "</span></button>";
      })
      .join("");
    if (state.charts.length < MAX_CHARTS) html += '<button type="button" class="oc-new" data-new>+ Add a chart</button>';
    tabs.innerHTML = html;
  }

  function renderBoard(landed) {
    var ch = chart();
    var t = K.themes[ch.theme];
    var n = count(ch);
    var left = ch.size - n;
    var full = left === 0;
    board.setAttribute("style", "--strong:" + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + t.page + ";--border:" + t.border + ";--grow:" + (0.7 + 0.3 * (n / ch.size)).toFixed(3));
    board.className = "oc-board" + (full ? " is-full" : "") + (landed !== undefined ? " is-cheering" : "");
    var next = 0;
    while (ch.spots[next]) next += 1;
    var html =
      '<div class="oc-top"><div class="oc-buddy">' + K.buddySvg(ch.buddy) + '</div><div class="oc-words"><h2>' + K.esc(heading(ch)) + "</h2>" +
      (ch.what.trim() ? '<p class="oc-what">For: ' + K.esc(ch.what.trim()) + "</p>" : "") +
      '<p class="oc-count"><strong>' + n + " of " + ch.size + "</strong> sticker" + (ch.size === 1 ? "" : "s") + (full ? "" : left <= 3 ? ". Only " + left + " to go!" : "") + "</p></div></div>" +
      '<div class="oc-grid is-' + ch.size + '">';
    for (var i = 0; i < ch.size; i += 1) {
      var s = ch.spots[i];
      html +=
        '<button type="button" data-spot="' + i + '" class="' + (s ? "is-on" : i === next ? "is-next" : "") + (landed === i ? " is-landed" : "") + '" aria-label="Spot ' + (i + 1) + ": " + (s ? stickerWord(s) + " sticker" : "empty, add a " + stickerWord(state.pick) + " sticker") + '"' + (s ? ' aria-disabled="true"' : "") + ">" +
        (s ? '<span style="--tilt:' + (((i * 37) % 21) - 10) + 'deg">' + sticker(s) + "</span>" : "<b>" + (i + 1) + "</b>") + "</button>";
    }
    html += "</div>";
    if (full)
      html +=
        '<div class="oc-win"><strong>You did it!</strong><p>' + (ch.reward.trim() ? "Your reward: " + K.esc(ch.reward.trim()) : "Every sticker is on. Time for your reward!") + '</p><button type="button" class="button primary" data-again>Start a new one</button></div>';
    else
      html +=
        '<p class="oc-reward">' + K.iconSvg("gift", t.strong) + "<span>" + (ch.reward.trim() ? "Saving up for: <b>" + K.esc(ch.reward.trim()) + "</b>" : "Add a reward in the settings") + "</span></p>" +
        '<div class="oc-tray" role="radiogroup" aria-label="Choose a sticker">' +
        stickerNames.map(function (name) { return '<button type="button" role="radio" aria-checked="' + (state.pick === name) + '" data-pick="' + name + '" aria-label="' + stickerWord(name) + '">' + sticker(name) + "</button>"; }).join("") +
        '</div><p class="oc-how">Pick a sticker, then tap a circle.</p>';
    if (ch.done) html += '<p class="oc-done">' + K.iconSvg("trophy", t.strong) + "<span>" + ch.done + " chart" + (ch.done === 1 ? "" : "s") + " finished before this one</span></p>";
    if (document.fullscreenEnabled) html += '<button type="button" class="oc-big" data-big>' + (document.fullscreenElement ? "Close big screen" : "Big screen") + "</button>";
    board.innerHTML = html;
  }

  function renderSettings() {
    var ch = chart();
    var html = K.field("Child’s name", '<input type="text" maxlength="16" autocomplete="off" data-k="name" placeholder="e.g. Mia" value="' + K.esc(ch.name) + '" />');
    html += K.field("What’s it for? (optional)", '<input type="text" maxlength="40" autocomplete="off" data-k="what" placeholder="e.g. Staying in my own bed" value="' + K.esc(ch.what) + '" />');
    html += K.field("The reward", '<input type="text" maxlength="40" autocomplete="off" data-k="reward" placeholder="e.g. A trip to the park" value="' + K.esc(ch.reward) + '" />');
    html += K.field(
      "How many stickers?",
      '<div class="seg" role="radiogroup" aria-label="How many stickers">' +
        sizes.map(function (n) { return '<button type="button" role="radio" aria-checked="' + (ch.size === n) + '" data-size="' + n + '"' + (n < count(ch) ? " disabled" : "") + ">" + n + "</button>"; }).join("") +
        "</div>"
    );
    html += K.field(
      "Pick a Buddy",
      '<div class="buddy-pick" role="radiogroup" aria-label="Buddy">' +
        Object.keys(buddies).map(function (b) { return '<button type="button" role="radio" aria-checked="' + (ch.buddy === b) + '" data-buddy="' + b + '">' + K.buddySvg(b) + "<span>" + buddies[b] + "</span></button>"; }).join("") +
        "</div>"
    );
    html += K.field(
      "Pick a theme",
      '<div class="theme-pick" role="radiogroup" aria-label="Theme">' +
        Object.keys(K.themes).map(function (id) { return '<button type="button" role="radio" aria-checked="' + (ch.theme === id) + '" aria-label="' + K.themes[id].name + '" data-theme="' + id + '" style="--sw:' + K.themes[id].main + '"></button>'; }).join("") +
        "</div>"
    );
    html += '<div class="oc-tools"><button type="button" data-undo' + (count(ch) ? "" : " disabled") + '>Take one sticker off</button><button type="button" data-delete>' + (state.charts.length > 1 ? "Delete this chart" : "Clear this chart") + "</button></div>";
    html += '<p class="maker-note">' + (store ? "Saved in this browser, on this device only. Nothing is sent to us, and there’s no account." : "This browser won’t let the page save, so keep this tab open.") + "</p>";
    settings.innerHTML = html;
  }
  function renderAll() {
    renderTabs();
    renderSettings();
    renderBoard();
  }
  function focusOn(where, selector) {
    var again = where.querySelector(selector);
    if (again) again.focus({ preventScroll: true });
  }

  function confetti() {
    if (!window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var box = document.createElement("div");
    box.className = "oc-confetti";
    var colours = Object.keys(K.themes).map(function (id) { return K.themes[id].main; });
    for (var i = 0; i < 48; i += 1) {
      box.innerHTML += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;background:" + colours[i % 6] + ";animation-delay:" + (Math.random() * 0.5).toFixed(2) + "s;animation-duration:" + (1.8 + Math.random() * 1.4).toFixed(2) + "s;--spin:" + Math.round(Math.random() * 900 - 450) + 'deg"></i>';
    }
    board.appendChild(box);
    setTimeout(function () { box.remove(); }, 4000);
  }

  // The last sticker put on is the first one taken off. Order is kept for this visit; after that it's the highest number.
  var recent = [];
  board.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var ch = chart();
    if (b.hasAttribute("data-spot")) {
      var i = Number(b.getAttribute("data-spot"));
      if (ch.spots[i]) return;
      ch.spots[i] = state.pick;
      recent.push(i);
      save();
      renderBoard(i);
      renderSettings();
      focusOn(board, '[data-spot="' + i + '"]');
      var left = ch.size - count(ch);
      say.textContent = stickerWord(state.pick) + " sticker added. " + (left ? left + " to go." : "The chart is full. You did it!");
      if (!left) confetti();
      return;
    }
    if (b.hasAttribute("data-pick")) {
      state.pick = b.getAttribute("data-pick");
      save();
      renderBoard();
      return focusOn(board, '[data-pick="' + state.pick + '"]');
    }
    if (b.hasAttribute("data-again")) {
      ch.spots = {};
      ch.done += 1;
      recent = [];
      save();
      renderBoard();
      renderSettings();
      say.textContent = "New chart ready.";
      return focusOn(board, '[data-spot="0"]');
    }
    if (b.hasAttribute("data-big")) {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (board.requestFullscreen) board.requestFullscreen().catch(function () {});
    }
  });
  document.addEventListener("fullscreenchange", function () { renderBoard(); });

  tabs.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-new")) {
      state.charts.push(fresh(state.charts.length));
      state.on = state.charts.length - 1;
    } else state.on = Number(b.getAttribute("data-chart"));
    recent = [];
    save();
    renderAll();
    if (b.hasAttribute("data-new")) focusOn(settings, '[data-k="name"]');
    else focusOn(tabs, '[data-chart="' + state.on + '"]');
  });

  settings.addEventListener("input", function (e) {
    var key = e.target.getAttribute("data-k");
    if (!key) return;
    chart()[key] = e.target.value;
    save();
    renderTabs();
    renderBoard();
  });
  settings.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var ch = chart();
    if (b.hasAttribute("data-delete")) {
      if (!b.hasAttribute("data-sure")) {
        b.setAttribute("data-sure", "");
        b.textContent = "Tap again to " + (state.charts.length > 1 ? "delete" : "clear");
        return;
      }
      state.charts.splice(state.on, 1);
      if (!state.charts.length) state.charts.push(fresh(0));
      state.on = Math.max(0, state.on - 1);
      recent = [];
      save();
      renderAll();
      say.textContent = "Chart removed.";
      return focusOn(tabs, '[data-chart="' + state.on + '"]');
    }
    if (b.hasAttribute("data-undo")) {
      var last = recent.length ? recent.pop() : Math.max.apply(null, Object.keys(ch.spots).map(Number));
      delete ch.spots[last];
      say.textContent = "One sticker taken off.";
    } else if (b.hasAttribute("data-size")) {
      var size = Number(b.getAttribute("data-size"));
      // Stickers past the new end move to the first free circles, so none are lost.
      Object.keys(ch.spots).map(Number).filter(function (i) { return i >= size; }).forEach(function (i) {
        var free = 0;
        while (ch.spots[free]) free += 1;
        ch.spots[free] = ch.spots[i];
        delete ch.spots[i];
      });
      ch.size = size;
      recent = [];
    } else if (b.hasAttribute("data-buddy")) ch.buddy = b.getAttribute("data-buddy");
    else if (b.hasAttribute("data-theme")) ch.theme = b.getAttribute("data-theme");
    else return;
    save();
    renderAll();
    ["size", "buddy", "theme"].forEach(function (name) {
      if (b.hasAttribute("data-" + name)) focusOn(settings, "[data-" + name + '="' + b.getAttribute("data-" + name) + '"]');
    });
    if (b.hasAttribute("data-undo")) focusOn(settings, "[data-undo]");
  });

  renderAll();
})();
