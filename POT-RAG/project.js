"use strict";

const examples = {
  corgi: {
    duration: 45,
    description: "A corgi walks on a sunny beach, passes behind a pine tree as snow begins, then wears a navy coat.",
    prompts: [[0, "Sunny beach"], [15, "Snow and pine tree"], [30, "Navy coat"]],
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
    const stamp = document.createElement("span");
    stamp.className = "prompt-time";
    stamp.textContent = formatTime(time);
    button.append(stamp, " ", text);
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

const sectionLinks = [...document.querySelectorAll(".toc a")];
const sectionTargets = sectionLinks.map(link => document.getElementById(link.hash.slice(1)));

function openSection(section) {
  for (let parent = section; parent; parent = parent.parentElement) {
    if (parent instanceof HTMLDetailsElement) parent.open = true;
  }
}

function updateCurrentSection() {
  const line = document.querySelector(".toc").getBoundingClientRect().top + 36;
  const activationLine = Math.max(112, Math.min(160, line));
  let active = 0;
  sectionTargets.forEach((section, index) => {
    if (sectionLinks[index].getClientRects().length && section.getBoundingClientRect().top <= activationLine) active = index;
  });
  const targetIndex = sectionLinks.findIndex(link => link.hash === location.hash);
  const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  if (atPageEnd && targetIndex >= 0) {
    // Near the footer, a section may be visible even if it cannot scroll to the top.
    const bounds = sectionTargets[targetIndex].getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) active = targetIndex;
  }
  sectionLinks.forEach((link, index) => {
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function openLinkedSection() {
  openSection(document.getElementById(location.hash.slice(1)));
  updateCurrentSection();
}
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener("click", () => {
  openSection(document.getElementById(link.hash.slice(1)));
}));
window.addEventListener("hashchange", openLinkedSection);
window.addEventListener("scroll", updateCurrentSection, {passive: true});
window.addEventListener("resize", updateCurrentSection);
document.addEventListener("toggle", updateCurrentSection, true);
openLinkedSection();

const durationOptions = document.querySelector(".duration-options");
const durationButtons = [...durationOptions.querySelectorAll("button")];
const rankPanels = [...document.querySelectorAll("[data-rank-panel]")];

function selectDuration(selected) {
  durationButtons.forEach(button => button.setAttribute("aria-pressed", String(button === selected)));
  rankPanels.forEach(panel => { panel.hidden = panel.dataset.rankPanel !== selected.dataset.duration; });
  updateCurrentSection();
}
durationButtons.forEach(button => button.addEventListener("click", () => selectDuration(button)));
selectDuration(durationButtons[0]);
durationOptions.hidden = false;
