"use strict";

const examples = {
  corgi: {
    duration: 45,
    description: "Beach, snowy forest, then a navy coat.",
    prompts: [[0, "Sunny beach"], [15, "Snowy forest"], [30, "Navy coat"]],
  },
  chef: {
    duration: 59.25,
    description: "Six prompts change the chef’s actions in the same kitchen.",
    prompts: [[0, "Stir"], [10, "Lift the spoon"], [20, "Stir again"], [30, "Wave"], [40, "Stir again"], [50, "Smile"]],
  },
};

const video = document.querySelector("#comparison-video");
const playButton = document.querySelector("#video-toggle");
const playLabel = document.querySelector("#video-toggle-label");
const seek = document.querySelector("#seek");
const timecode = document.querySelector("#timecode");
const status = document.querySelector("#video-status");
const promptNav = document.querySelector("#prompt-nav");
const description = document.querySelector("#scene-description");
const choices = [...document.querySelectorAll("[data-example]")];
let current = "corgi";
let pendingTime = null;

function formatTime(value) {
  const seconds = Math.max(0, Math.floor(value));
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

function displayTime(seconds) {
  seek.value = seconds;
  timecode.value = formatTime(seconds) + " / " + formatTime(examples[current].duration);
  let active = 0;
  examples[current].prompts.forEach(([time], index) => { if (time <= seconds) active = index; });
  [...promptNav.children].forEach((button, index) => {
    if (index === active) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
}

function jump(seconds) {
  displayTime(seconds);
  if (video.readyState >= 1) {
    video.currentTime = Math.min(seconds, video.duration);
  } else {
    pendingTime = seconds;
    if (video.networkState === 0) video.load();
  }
}

function syncControl() {
  const playing = !video.paused && !video.ended;
  playButton.setAttribute("aria-pressed", String(playing));
  playLabel.textContent = playing ? "Pause video" : "Play video";
}

function selectExample(name, initial = false) {
  current = name;
  const info = examples[name];
  pendingTime = null;
  if (!initial) {
    video.pause();
    video.poster = "assets/" + name + "-comparison.webp";
    video.src = "assets/" + name + "-comparison.mp4";
    video.load();
  }
  choices.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.example === current)));
  description.textContent = info.description;
  seek.max = info.duration;
  status.hidden = true;
  promptNav.replaceChildren();
  info.prompts.forEach(([time, text]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = formatTime(time) + " · " + text;
    button.addEventListener("click", () => jump(time));
    promptNav.append(button);
  });
  displayTime(0);
  syncControl();
}

choices.forEach(button => button.addEventListener("click", () => {
  if (current !== button.dataset.example) selectExample(button.dataset.example);
}));
seek.addEventListener("input", () => jump(Number(seek.value)));
playButton.addEventListener("click", async () => {
  if (!video.paused) {
    video.pause();
    return;
  }
  status.hidden = true;
  const selected = current;
  try {
    await video.play();
  } catch (error) {
    if (current !== selected || error.name === "AbortError") return;
    status.textContent = "The video could not start. Try Play video again.";
    status.hidden = false;
  }
});
video.addEventListener("loadedmetadata", () => {
  if (pendingTime === null) return;
  const time = pendingTime;
  pendingTime = null;
  jump(time);
});
for (const event of ["play", "pause", "ended", "emptied"]) video.addEventListener(event, syncControl);
video.addEventListener("timeupdate", () => {
  if (pendingTime === null) displayTime(video.currentTime);
});
selectExample("corgi", true);
video.controls = false;
document.querySelector(".playback").hidden = false;
document.querySelector("#comparisons").addEventListener("toggle", event => {
  if (!event.currentTarget.open) video.pause();
});

function openLinkedSection() {
  const section = document.getElementById(location.hash.slice(1));
  if (section instanceof HTMLDetailsElement) section.open = true;
}
window.addEventListener("hashchange", openLinkedSection);
openLinkedSection();

const ranks = {
  "30": [[2.17, 1.50], [2.50, 1.83], [1.92, 1.75]],
  "60": [[2.67, 2.33], [3.08, 1.92], [3.17, 1.50]],
  "120": [[2.00, 2.17], [2.42, 1.17], [2.17, 1.33]],
};
const durations = [...document.querySelectorAll("[data-duration]")];
const rows = [...document.querySelector("#rank-rows").rows];
durations.forEach(button => button.addEventListener("click", () => {
  const duration = button.dataset.duration;
  durations.forEach(option => option.setAttribute("aria-pressed", String(option === button)));
  rows.forEach((row, index) => {
    const [baselineRank, potRank] = ranks[duration][index];
    row.cells[1].textContent = baselineRank.toFixed(2);
    const rank = row.cells[2].firstElementChild;
    rank.textContent = potRank.toFixed(2);
    rank.className = potRank < baselineRank ? "rank-good" : "rank-neutral";
  });
  const label = "Average rank for " + duration + "-second generation";
  document.querySelector("#rank-caption").textContent = label;
  document.querySelector("#rank-status").textContent = label;
}));
