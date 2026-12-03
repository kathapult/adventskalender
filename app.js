(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const dialog = $("#door-dialog");
  const status = $("#status");
  const door = $("#today-door");
  const daySelect = $("#day-select");
  let selectedDay = dayForDate(new Date()) ?? 1;
  let entries = [];
  let animation;
  let dateKey = "";

  function dayForDate(date) {
    return date.getMonth() === 11 ? Math.min(date.getDate(), 24) : null;
  }
  function render() {
    const date = new Date();
    dateKey = date.toDateString();
    const available = dayForDate(date);
    selectedDay = Math.max(1, Math.min(selectedDay, available ?? 1));
    const day = available === null ? null : selectedDay;
    if (daySelect.options.length !== (available ?? 0)) {
      daySelect.replaceChildren();
      for (let optionDay = 1; optionDay <= (available ?? 0); optionDay++) {
        const option = document.createElement("option");
        option.value = optionDay;
        option.textContent = String(optionDay).padStart(2, "0");
        daySelect.append(option);
      }
    }
    daySelect.disabled = available === null;
    $("#today-number").textContent = String(day ?? 1).padStart(2, "0");
    const displayDate = day === null ? date : new Date(date.getFullYear(), 11, day);
    $("#date-label").textContent = displayDate.toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" });
    $("#date-label").dateTime = `${displayDate.getFullYear()}-${String(displayDate.getMonth() + 1).padStart(2, "0")}-${String(displayDate.getDate()).padStart(2, "0")}`;
    door.disabled = day === null || !entries.length;
    door.setAttribute("aria-label", day ? `Türchen ${day} öffnen` : "Das erste Türchen öffnet am 1. Dezember");
    $("#door-controls").hidden = available === null;
    daySelect.value = String(selectedDay);
  }

  const frames = [
    ["", "", "      .", "", ""],
    ["", "      |", "    --*--", "      |", ""],
    ["  .       .", "      |", "  * --*-- *", "      |", "  '       '"],
    [" *    .    *", "    *   *", " .    *    .", "    *   *", " *    '    *"]
  ];
  function finishDoor(day) {
    $("#door-art").textContent = window.ADVENT_ART[day - 1].lines.join("\n");
    $("#door-art").setAttribute("aria-label", window.ADVENT_ART[day - 1].title);
    $("#door-sentence").textContent = entries[day - 1].text;
    $("#door-sentence").classList.add("revealed");
    $("#door-category").textContent = entries[day - 1].category;
    $("#door-category").hidden = false;
  }
  function openDoor(day) {
    // Every opening must respect the current date.
    if (!Number.isInteger(day) || day < 1 || day > (dayForDate(new Date()) ?? 0)) return;
    clearInterval(animation);
    dialog.setAttribute("aria-label", entries[day - 1].category);
    $("#door-sentence").textContent = "";
    $("#door-sentence").classList.remove("revealed");
    $("#door-category").hidden = true;
    $("#door-art").setAttribute("aria-label", "Sternanimation");
    $("#door-art").textContent = frames[0].join("\n");
    dialog.showModal();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { finishDoor(day); return; }
    let frame = 0;
    animation = setInterval(() => {
      frame++;
      if (frame >= 8) { clearInterval(animation); finishDoor(day); }
      else $("#door-art").textContent = frames[frame % frames.length].join("\n");
    }, 110);
  }

  door.addEventListener("click", () => {
    // Re-check the real date even if the page has stayed open overnight.
    render();
    const available = dayForDate(new Date());
    const day = available === null ? null : selectedDay;
    if (day !== null && entries.length) openDoor(day);
  });
  daySelect.addEventListener("change", () => { selectedDay = Number(daySelect.value); render(); });
  $("#close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => clearInterval(animation));
  dialog.addEventListener("click", event => {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  function refreshDate() {
    if (new Date().toDateString() !== dateKey) {
      if (dialog.open) dialog.close();
      selectedDay = dayForDate(new Date()) ?? 1;
      render();
    }
  }
  setInterval(refreshDate, 30000);
  document.addEventListener("visibilitychange", refreshDate);
  render();

  async function loadEntries() {
    const response = await fetch("./saetze.txt", { cache: "no-cache" });
    if (!response.ok) throw new Error("saetze.txt nicht gefunden");
    const text = await response.text();
    return window.AdventTexts.parse(text);
  }
  loadEntries()
    .then(texts => {
      entries = texts;
      status.textContent = "";
      render();
    })
    .catch(error => {
      status.textContent = location.protocol === "file:"
        ? "Bitte starte die Seite mit python3 -m http.server 8000 und öffne localhost:8000."
        : `Die Texte konnten nicht geladen werden: ${error.message}. Bitte die Textdatei prüfen und neu laden.`;
    });
})();
