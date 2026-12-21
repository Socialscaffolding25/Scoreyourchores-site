/* Bingo card maker: chores, kindness and summer. Loaded after printables.js.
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
  var decks = {
    little: ["Ages 3 to 5", [
      ["Make my bed", "bed"], ["Put my toys away", "toys"], ["Feed the pet", "paw"], [say("Lay the table", "Set the table"), "table"], ["Put my plate by the sink", "dishes"], ["Dirty clothes in the basket", "shirt"], ["Water a plant", "plant"], ["Match 5 pairs of socks", "shirt"], ["Wipe the table", "sparkle"], ["Put the books back", "book"], ["Hang up my coat", "backpack"], ["Put my shoes away", "shoe"], ["Dust a shelf", "sparkle"], ["Brush my teeth", "tooth"], [say("Help unpack the shopping", "Help unpack the groceries"), "hand"], ["Pick up 10 things", "clock"], ["Carry something for someone", "hand"], ["Get dressed by myself", "shirt"], ["Help make a snack", "cook"], [say("Put rubbish in the bin", "Put trash in the can"), "bin"], [say("Fold a tea towel", "Fold a dish towel"), "shirt"], ["Wash my hands before dinner", "bath"], ["Sweep up crumbs", "broom"], ["Help a grown-up", "family"], ["Say thank you for dinner", "smile"],
    ]],
    big: ["Ages 6 to 10", [
      ["Make my bed", "bed"], [say("Lay the table", "Set the table"), "table"], ["Clear the table", "dishes"], ["Load the dishwasher", "dishes"], [say("Hoover a room", "Vacuum a room"), "vacuum"], [say("Take the bins out", "Take out the trash"), "bin"], ["Fold the laundry", "shirt"], ["Put my clothes away", "shirt"], ["Water the plants", "plant"], ["Feed the pet", "paw"], ["Help cook dinner", "cook"], ["Make my own lunch", "cook"], ["Pack my school bag", "backpack"], ["Sweep the floor", "broom"], [say("Wipe the kitchen sides", "Wipe the kitchen counters"), "sparkle"], ["Clean the bathroom sink", "bath"], ["Dust a room", "sparkle"], [say("Tidy my desk", "Clean off my desk"), "book"], ["Sort the recycling", "bin"], [say("Unpack the shopping", "Put the groceries away"), "hand"], ["Wash the car", "car"], ["Change my sheets", "bed"], ["Line up all the shoes", "shoe"], [say("10 minute tidy", "10 minute pick-up"), "clock"], ["Help someone with their job", "family"], ["Do a job nobody asked for", "star"],
    ]],
    summer: ["Summer", [
      [say("Water the garden", "Water the yard"), "plant"], ["Wash the car", "car"], ["Make my own lunch", "cook"], ["Read for 20 minutes", "book"], [say("Make ice lollies", "Make popsicles"), "icecream"], [say("Tidy the garden toys", "Pick up the yard toys"), "toys"], [say("Sweep the patio", "Sweep the porch"), "broom"], ["Help pack a picnic", "backpack"], ["Fold the beach towels", "shirt"], [say("Build a den, then tidy it", "Build a fort, then clean it up"), "flag"], [say("Pick up litter at the park", "Pick up trash at the park"), "bin"], ["Write a postcard", "doc"], ["Make my bed", "bed"], ["No screens before lunch", "tablet"], ["Learn to cook one thing", "cook"], ["Feed the pet", "paw"], ["Clear out one drawer", "toys"], [say("Help with the shopping", "Help with the groceries"), "hand"], ["Walk instead of drive", "shoe"], ["Pull up some weeds", "plant"], ["Play outside for an hour", "sun"], [say("Put on my own sun cream", "Put on my own sunscreen"), "sun"], ["Do a job with a friend", "family"], ["Load the dishwasher", "dishes"], [say("Hoover the car", "Vacuum the car"), "vacuum"],
    ]],
    kindness: ["Kindness", [
      ["Say something nice", "smile"], ["Help without being asked", "hand"], ["Share a toy", "toys"], ["Draw a picture for someone", "heart"], ["Hold a door open", "hand"], ["Thank a bus driver", "car"], ["Let someone go first", "flag"], ["Write a thank you note", "doc"], ["Offer someone a hug", "heart"], ["Call a grandparent", "phone"], ["Ask someone new to play", "family"], [say("Pick up some litter", "Pick up some trash"), "bin"], ["Make someone laugh", "smile"], ["Give away a book or toy", "gift"], ["Smile at three people", "smile"], ["Help make dinner", "cook"], ["Say sorry and mean it", "heart"], ["Listen to someone’s story", "sound"], ["Make a card", "gift"], ["Be kind to yourself", "star"], ["Water a plant", "plant"], ["Thank a teacher", "book"], ["Read to someone", "book"], [say("Tidy up for someone", "Clean up for someone"), "broom"], ["Tell a friend why you like them", "star"], ["Be gentle with an animal", "paw"],
    ]],
  };
  var buddies = [["mochi", "Mochi"], ["twinkle", "Twinkle"], ["pip", "Pip"], ["nimbus", "Nimbus"], ["bolt", "Bolt"], ["pebble", "Pebble"]];

  function shuffle(list) {
    list = list.slice();
    for (var i = list.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1)), hold = list[i];
      list[i] = list[j];
      list[j] = hold;
    }
    return list;
  }
  function owner(name, word) {
    name = name.trim();
    return name ? name + (/s$/i.test(name) ? "’ " : "’s ") + word : word;
  }

  function mount(root) {
    var kind = root.getAttribute("data-bingo");
    var state = {
      deck: root.getAttribute("data-deck") || "big", size: 4, cards: 1, names: "", own: [], line: root.getAttribute("data-line") || "", full: root.getAttribute("data-full") || "",
      word: root.getAttribute("data-word") || "Chore Bingo", buddy: root.getAttribute("data-buddy") || "twinkle", theme: root.getAttribute("data-theme") || "bubblegum", paper: K.defaultPaper(),
    };
    var deals = [];
    function squares() { return state.size * state.size - (state.size % 2); }
    // Your own squares are always on the card. The rest are dealt from the pack.
    function deal(i) {
      var pack = shuffle(decks[state.deck][1]);
      deals[i] = shuffle(state.own.map(function (o) { return [o, "star"]; }).concat(pack).slice(0, squares()));
    }
    function dealAll() {
      deals = [];
      for (var i = 0; i < 4; i += 1) deal(i);
    }
    dealAll();

    function card(i) {
      var t = K.themes[state.theme];
      var names = state.names.split(",");
      var title = owner(names[i] || "", state.word);
      var middle = Math.floor((state.size * state.size) / 2);
      var html = '<div class="sheet sheet-portrait sheet-bingo is-' + state.size + '" style="--strong:' + t.strong + ";--main:" + t.main + ";--soft:" + t.soft + ";--page:" + t.page + ";--border:" + t.border + '">' +
        '<div class="sheet-head">' + K.buddySvg(state.buddy, "sheet-buddy") + '<div class="sheet-title"><h2' + (title.length > 22 ? ' style="font-size:24pt"' : "") + ">" + K.esc(title) + "</h2><p>" +
        (kind === "kindness" ? "Do something kind, then " : say("Do a job, then ", "Do a chore, then ")) + say("colour in the square. ", "color in the square. ") + state.size + " in a row is bingo!</p></div></div>" +
        '<div class="bingo-grid" style="--n:' + state.size + '">';
      for (var at = 0, next = 0; at < state.size * state.size; at += 1) {
        if (state.size % 2 && at === middle) html += '<div class="bingo-box is-free">' + K.buddySvg("twinkle") + "<span>Free square</span></div>";
        else {
          var item = deals[i][next];
          html += '<button type="button" class="bingo-box" data-swap="' + i + "-" + next + '" title="Swap this square">' + K.iconSvg(item[1], t.strong) + "<span>" + K.esc(item[0]) + "</span></button>";
          next += 1;
        }
      }
      return html + '</div><div class="bingo-wins"><div><span>One line wins</span><i>' + K.esc(state.line) + '</i></div><div><span>Full card wins</span><i>' + K.esc(state.full) + '</i></div></div><div class="sheet-foot">' + K.footer(t) + "</div></div>";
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

    function text(label, key, holder, max) {
      return K.field(label, '<input type="text" maxlength="' + max + '" autocomplete="off" data-k="' + key + '" placeholder="' + holder + '" value="' + K.esc(state[key]) + '" />');
    }
    function renderControls() {
      var html = "";
      if (kind !== "kindness") html += K.field("Which chores?", K.radios("Which chores", "deck", [["little", "Ages 3 to 5"], ["big", "Ages 6 to 10"], ["summer", "Summer"]], state.deck));
      html += K.field("Card size", K.radios("Card size", "size", [[3, "3 by 3"], [4, "4 by 4"], [5, "5 by 5"]], state.size));
      html += K.field("How many different cards?", K.radios("How many different cards", "cards", [[1, 1], [2, 2], [3, 3], [4, 4]], state.cards));
      html += '<button type="button" class="button" data-shuffle>Shuffle the squares</button><p class="maker-note">Or tap any square on the card to swap just that one.</p>';
      html += text(state.cards > 1 ? "Names, with a comma between" : "Name (optional)", "names", state.cards > 1 ? "e.g. Mia, Leo" : "e.g. Mia", 60);
      html += K.field("Add your own squares", '<form class="add-chore"><input type="text" maxlength="30" placeholder="' + (kind === "kindness" ? say("e.g. Visit a neighbour", "e.g. Visit a neighbor") : "e.g. Brush the dog") + '" aria-label="Add your own square" /><button type="submit"' + (state.own.length >= 8 ? " disabled" : "") + ">Add</button></form>" +
        (state.own.length ? '<div class="chore-pick">' + state.own.map(function (o, i) { return '<button type="button" aria-pressed="true" data-off="' + i + '" aria-label="Remove: ' + K.esc(o) + '"><span>' + K.esc(o) + " ×</span></button>"; }).join("") + "</div>" : ""));
      html += text("One line wins (optional)", "line", say("e.g. Choose the pudding", "e.g. Pick dessert"), 30);
      html += text("Full card wins (optional)", "full", "e.g. A trip to the park", 30);
      html += K.field("Pick a Buddy", '<div class="buddy-pick" role="radiogroup" aria-label="Buddy">' + buddies.map(function (b) { return '<button type="button" role="radio" aria-checked="' + (state.buddy === b[0]) + '" data-buddy="' + b[0] + '">' + K.buddySvg(b[0]) + "<span>" + b[1] + "</span></button>"; }).join("") + "</div>");
      html += K.field(K.colourWord, '<div class="theme-pick" role="radiogroup" aria-label="' + K.colourWord + '">' + Object.keys(K.themes).map(function (id) { return '<button type="button" role="radio" aria-checked="' + (state.theme === id) + '" aria-label="' + K.themes[id].name + '" data-theme="' + id + '" style="--sw:' + K.themes[id].main + '"></button>'; }).join("") + "</div>");
      html += K.field("Paper", K.radios("Paper size", "paper", [["a4", "A4"], ["letter", "US Letter"]], state.paper));
      html += '<button type="button" class="button primary print-btn" data-print>Print ' + (state.cards > 1 ? state.cards + " cards" : "the card") + "</button>";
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
      var html = "";
      for (var i = 0; i < state.cards; i += 1) html += card(i);
      stage.innerHTML = state.cards > 1 ? '<div class="sheet-set">' + html + "</div>" : html;
      fit();
    }
    // Redrawing would drop keyboard focus, so it goes back to the same control.
    function focusOn(box, attribute, value) {
      var again = Array.prototype.filter.call(box.querySelectorAll("button, input"), function (el) { return attribute === "own" ? el.matches(".add-chore input") : el.getAttribute(attribute) === value; })[0];
      if (again) again.focus({ preventScroll: true });
    }
    function all(attribute, value) {
      renderControls();
      renderSheet();
      if (attribute) focusOn(controls, attribute, value);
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
      if (!title || state.own.length >= 8 || state.own.some(function (o) { return o.toLowerCase() === title.toLowerCase(); })) return;
      state.own.push(title);
      // Goes straight onto every card, in place of a square from the pack.
      deals.forEach(function (d) {
        var at = d.findIndex(function (s) { return state.own.indexOf(s[0]) < 0; });
        if (at >= 0) d[at] = [title, "star"];
      });
      deals = deals.map(shuffle);
      all("own");
    });
    controls.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.type === "submit") return;
      if (b.hasAttribute("data-print")) return K.printSheet(stage);
      if (b.hasAttribute("data-shuffle")) {
        dealAll();
        return renderSheet();
      }
      if (b.hasAttribute("data-off")) {
        state.own.splice(+b.getAttribute("data-off"), 1);
        dealAll();
        return all("own");
      }
      ["deck", "size", "cards", "buddy", "theme", "paper"].some(function (key) {
        var value = b.getAttribute("data-" + key);
        if (value === null) return false;
        state[key] = /^\d+$/.test(value) ? Number(value) : value;
        if (key === "deck" || key === "size") dealAll();
        all("data-" + key, value);
        return true;
      });
    });
    stage.addEventListener("click", function (e) {
      var b = e.target.closest("[data-swap]");
      if (!b) return;
      var where = b.getAttribute("data-swap"), i = +where.split("-")[0], at = +where.split("-")[1];
      var used = deals[i].map(function (s) { return s[0]; });
      var spare = shuffle(decks[state.deck][1].filter(function (s) { return used.indexOf(s[0]) < 0; }))[0];
      if (!spare) return;
      deals[i][at] = spare;
      renderSheet();
      focusOn(stage, "data-swap", where);
    });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    all();
    K.setPrintStage(stage);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-bingo]"), mount);
})();
