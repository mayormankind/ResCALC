const COLOUR_HEX = {
  Black: "#000000",
  Brown: "#8b4513",
  Red: "#dc2626",
  Orange: "#ea580c",
  Yellow: "#eab308",
  Green: "#16a34a",
  Blue: "#2563eb",
  Violet: "#7c3aed",
  Gray: "#6b7280",
  White: "#ffffff",
  Gold: "#c9a227",
  Silver: "#9ca3af"
};

const DIGIT_VALUES = {
  Black: 0,
  Brown: 1,
  Red: 2,
  Orange: 3,
  Yellow: 4,
  Green: 5,
  Blue: 6,
  Violet: 7,
  Gray: 8,
  White: 9
};

const MULTIPLIER_VALUES = {
  Black: 1,
  Brown: 10,
  Red: 100,
  Orange: 1000,
  Yellow: 10000,
  Green: 100000,
  Blue: 1000000,
  Violet: 10000000,
  Gray: 100000000,
  White: 1000000000,
  Gold: 0.1,
  Silver: 0.01
};

const TOLERANCE_VALUES = {
  Brown: 1,
  Red: 2,
  Green: 0.5,
  Blue: 0.25,
  Violet: 0.1,
  Gray: 0.05,
  Gold: 5,
  Silver: 10,
  None: 20
};

const BANDS = [
  { number: 1, title: "1st band", role: "First digit", colours: Object.keys(DIGIT_VALUES) },
  { number: 2, title: "2nd band", role: "Second digit", colours: Object.keys(DIGIT_VALUES) },
  { number: 3, title: "3rd band", role: "Multiplier", colours: Object.keys(MULTIPLIER_VALUES) },
  { number: 4, title: "4th band", role: "Tolerance", colours: Object.keys(TOLERANCE_VALUES) }
];

const selected = { 1: "", 2: "", 3: "", 4: "" };
const pickersEl = document.querySelector("#pickers");
const selectedLineEl = document.querySelector("#selectedLine");
const valueContainer = document.querySelector("#resistorValue");
const breakdownEl = document.querySelector("#breakdown");
const calculateButton = document.querySelector("#calculate");
const clearButton = document.querySelector("#clear");

BANDS.forEach(function (band) {
  const group = document.createElement("div");
  group.className = "band-group";

  const heading = document.createElement("h3");
  heading.textContent = band.title;
  group.appendChild(heading);

  const role = document.createElement("p");
  role.className = "band-role";
  role.textContent = band.role;
  group.appendChild(role);

  const picked = document.createElement("p");
  picked.className = "selected";
  picked.id = "picked" + band.number;
  picked.textContent = "Not picked yet";
  group.appendChild(picked);

  const buttons = document.createElement("div");
  buttons.className = "buttons";

  band.colours.forEach(function (colour) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.band = String(band.number);
    button.dataset.colour = colour;
    button.setAttribute("aria-pressed", "false");

    const swatch = document.createElement("span");
    swatch.className = "swatch";
    if (colour !== "None") {
      swatch.style.background = COLOUR_HEX[colour];
    }
    button.appendChild(swatch);
    button.appendChild(document.createTextNode(colour === "None" ? "No band" : colour));
    button.addEventListener("click", function () {
      pickColour(band.number, colour);
    });
    buttons.appendChild(button);
  });

  group.appendChild(buttons);
  pickersEl.appendChild(group);
});

function pickColour(bandNumber, colour) {
  selected[bandNumber] = colour;

  document.querySelectorAll('button[data-band="' + bandNumber + '"]').forEach(function (button) {
    button.setAttribute("aria-pressed", button.dataset.colour === colour ? "true" : "false");
  });

  const pickedEl = document.querySelector("#picked" + bandNumber);
  pickedEl.textContent = "Picked: " + (colour === "None" ? "No band" : colour);

  const bandEl = document.querySelector("#b" + bandNumber);
  bandEl.style.background = colour === "None" ? "#cbbfa5" : COLOUR_HEX[colour];

  updateSelectedLine();
}

function updateSelectedLine() {
  const parts = [1, 2, 3, 4].map(function (n) {
    return selected[n] === "" ? "-" : selected[n] === "None" ? "No band" : selected[n];
  });
  if (selected[1] === "" && selected[2] === "" && selected[3] === "" && selected[4] === "") {
    selectedLineEl.textContent = "No bands picked yet.";
  } else {
    selectedLineEl.textContent = "Bands: " + parts.join("  |  ");
  }
}

function formatNumber(value) {
  return Number(value.toFixed(2)).toString();
}

function formatOhms(value) {
  if (value >= 1000000000) {
    return formatNumber(value / 1000000000) + " GΩ";
  }
  if (value >= 1000000) {
    return formatNumber(value / 1000000) + " MΩ";
  }
  if (value >= 1000) {
    return formatNumber(value / 1000) + " kΩ";
  }
  return formatNumber(value) + " Ω";
}

function calculate() {
  const colour1 = selected[1];
  const colour2 = selected[2];
  const colour3 = selected[3];
  const colour4 = selected[4];

  if (colour1 !== "" && colour2 !== "" && colour3 !== "") {
    const digits = DIGIT_VALUES[colour1] * 10 + DIGIT_VALUES[colour2];
    const multiplier = MULTIPLIER_VALUES[colour3];
    const value = digits * multiplier;
    const formatted = formatOhms(value);

    if (colour4 !== "") {
      const tolerance = TOLERANCE_VALUES[colour4];
      valueContainer.innerHTML = "<h2>Resistor value is " + formatted + " with ±" + tolerance + "% tolerance</h2>";
      breakdownEl.textContent = digits + " × " + multiplier + " = " + formatted + ", tolerance ±" + tolerance + "%.";
    } else {
      valueContainer.innerHTML = "<h2>Resistor value is " + formatted + "</h2>";
      breakdownEl.textContent = digits + " × " + multiplier + " = " + formatted + ". Pick a 4th band if you want the tolerance.";
    }
  } else {
    alert("make sure at least the first 3 bands are specified");
  }
}

function clearAll() {
  [1, 2, 3, 4].forEach(function (n) {
    selected[n] = "";
    document.querySelector("#picked" + n).textContent = "Not picked yet";
    document.querySelector("#b" + n).style.background = "#cbbfa5";
    document.querySelectorAll('button[data-band="' + n + '"]').forEach(function (button) {
      button.setAttribute("aria-pressed", "false");
    });
  });
  valueContainer.innerHTML = '<p class="result-placeholder">Pick the first three bands, then press Calculate.</p>';
  breakdownEl.textContent = "";
  updateSelectedLine();
}

calculateButton.addEventListener("click", calculate);
clearButton.addEventListener("click", clearAll);
