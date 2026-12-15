function contact(n) {
  let d = document.querySelector("dialog");
  d.querySelector("p").innerText =
    n +
    " is a placeholder in this mock-up. The final link still needs to be added.";
  d.showModal();
}
// Edit project titles and descriptions here.
const data = {
  gifter: [
    "Gifter",
    "Personalised gift and date ideas inspired by the little things people mention.",
    "Hackathon winner · Preparing for beta",
    "I led concept development, coordinated the team and pitched our prototype. The original version used shared messages and calendar events to suggest thoughtful gifts and dates.",
    "From newsletter to app",
    "I wanted people to be able to update preferences and revisit good ideas. The app now centres on individual profiles, with likes, dislikes and a place to save suggestions. Manual entry also gives people a way to try Gifter without sharing a conversation.",
    "What I’d test next",
    "Can someone create a profile and find an idea worth saving? I’d measure the proportion of first-time recipients who save a suggestion, then ask what they’d actually buy.",
  ],
  aac: [
    "A voice of your own",
    "Can AI help people with aphasia express themselves in their own style?",
    "MSc dissertation · Queen Mary University of London",
    "I built a Python prototype that uses a local language model to turn short, fragmented input into a phrase. To personalise it, I retrieved five relevant examples of the writer’s previous messages.",
    "One input, two voices",
    "“no come tired...sleep” became “I am too tired to come and need to sleep.” With personalisation it became “I’m actually way too tired to come and just need to get some sleep.”",
    "What I found",
    "14 English-speaking adults compared three conditions across 42 trials. Personalised phrases scored highest for meaning, personalisation, liking and naturalness. Testing with people with aphasia would be an essential next step.",
  ],
  gym: [
    "Gym Bunny",
    "An adaptive workout companion for days when your energy changes.",
    "Hackathon winner · Team prototype",
    "A planned workout can feel very different after a poor night’s sleep. Our team explored how a workout tracker could accommodate that.",
    "The design decision",
    "A check-in lets people describe their energy before following a routine. They can tick off exercises and log how difficult each set felt. A pixel bunny celebrates the finish.",
    "What the demo could show",
    "We simulated wearable inputs for the demo. I’d test whether people find the check-in helpful or just want to start their routine.",
  ],
  haunted: ["Haunted Escape", "Hackathon project"],
  pika: ["Pika Dots", "A macOS menu-bar project with tiny desktop companions."],
  client: [
    "Client–server",
    "Exploring how Python clients exchange data with a server over sockets.",
  ],
  vote: [
    "Book club winner",
    "Ranked ballots and instant-runoff voting for our next read.",
  ],
  portfolio: [
    "This portfolio",
    "A way to explore my projects and the decisions behind them.",
  ],
  amytis: ["Amytis", "A shared project map for research teams."],
  measles: [
    "Measles dashboard",
    "Visualising published measles case data with Python and the UKHSA API.",
  ],
  tfl: ["TfL database", "University database project"],
};
const groups = {
  hackathon: ["gifter", "gym", "haunted", "pika"],
  personal: ["gifter", "client", "vote", "portfolio"],
  university: ["aac", "amytis", "measles", "tfl"],
};
function art(k) {
  if (['gym', 'amytis', 'gifter'].includes(k)) {
    const file = k === 'gym' ? 'gym-bunny-sharp.png' : k + '.webp';
    return `<div class="art brand ${k}"><img src="work/images/${file}" alt=""></div>`;
  }
  let i = Object.keys(data).indexOf(k);
  return (
    '<svg class=art viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="220" rx="20" fill="' +
    ["#ffd4cb", "#d2e4fd", "#cce7cb", "#e2d5fd"][i % 4] +
    '"/><g text-anchor="middle" fill="#34293d">' +
    ([
      '<g transform="rotate(-9 180 110)" stroke="#742840" stroke-width="3"><rect x="115" y="98" width="130" height="88" rx="6" fill="#ff737f"/><rect x="104" y="79" width="152" height="32" rx="5" fill="#ff999e"/><path d="M165 80h30v106h-30zM180 79C61 74 151 -20 180 79C215 -20 295 74 180 79Z" fill="#fff1cd"/></g>',
      '<path fill="#fff" d="M45 38h186v65H83l-28 22 4-22H45Z"/><text x="138" y="79" font-size="23">no come tired...</text><path fill="#5450a5" d="M105 115h210v63h-13l5 23-30-23H105Z"/><text x="210" y="154" font-size="22" fill="white">I’m way too tired.</text>',
      '<g transform="translate(100 16) scale(8)" fill="white" stroke="#34324b" stroke-width=".65"><path d="M4 9V1h4v7h4V1h4v8h2v2h1v7h-2v2H3v-2H1v-7h1V9Z"/><path stroke="#fb99ae" stroke-width="1.5" d="M6 3v5m8-5v5M3 16h2m10 0h2"/><path stroke-width="1.3" d="M6 13v2m8-2v2M9 16h2"/></g>',
    ][i] ||
      '<text x="180" y="135" font-size="76">' +
        ["☾", "✳", "⇄", "✓", "KO", "✿", "⌁", "◎"][i - 3] +
        "</text>") +
    '<text x="53" y="163" font-size="28">✦</text><text x="290" y="63" font-size="34">✧</text></g></svg>'
  );
}
// Choose the featured projects here.
let picks = ["gifter", "aac", "gym", "amytis"],
  main = document.querySelector("main");
function cards(arr) {
  return arr
    .map(
      (k) =>
        '<a class=card href="projects.html?project=' +
        k +
        '">' +
        art(k) +
        "<h3><span></span>" +
        data[k][0] +
        "</h3><p>" +
        data[k][1] +
        "</p></a>",
    )
    .join("");
}
// Only initialise the carousel on the home page.
const track = document.querySelector(".featured");
if (track) setupCarousel(track);

function setupCarousel(track) {
  // Keep the heading in place and move its arrows over the cards.
  const stage = document.createElement("div");
  stage.className = "project-stage";
  track.before(stage);
  const controls = document.querySelector(".line .controls") || document.createElement("div");
  controls.className = "controls";
  controls.innerHTML = `
    <button type="button" aria-label="Previous project"><</button>
    <button type="button" aria-label="Next project">></button>
  `;
  stage.append(controls, track);
  track.className = "project-track";
  track.innerHTML = cards(picks);

  const items = Array.from(track.children);
  const count = items.length;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const secondsPerCard = 5;
  let position = 0;
  let target = 0;
  let hovered = false;
  let drag = null;
  let moved = false;
  let resumeAt = 0;
  let lastTime = performance.now();

  function draw() {
    const width = items[0].offsetWidth;
    items.forEach((card, index) => {
      // Wrap the distance around the circle, even after many rotations.
      const offset = index - position;
      const distance = offset - count * Math.round(offset / count);
      const depth = Math.abs(distance);
      const centre = index === ((Math.round(position) % count) + count) % count;
      const x = width * distance * (1.05 - 0.22 * Math.min(depth, 1));
      const scale = 1 - 0.18 * depth;
      card.style.transform = `translateX(${x}px) scale(${scale})`;
      card.style.zIndex = Math.round(10 - depth * 5);
      card.style.setProperty("--wash", Math.min(0.92, depth * 0.62));
      card.tabIndex = centre ? 0 : -1;
      card.setAttribute("aria-hidden", String(!centre));
    });
  }

  function moveBy(step) {
    target = Math.round(target) + step;
    resumeAt = performance.now() + 5000;
  }

  controls.firstElementChild.onclick = () => moveBy(-1);
  controls.lastElementChild.onclick = () => moveBy(1);
  stage.onkeydown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const next = event.key === "ArrowRight";
      (next ? controls.lastElementChild : controls.firstElementChild).focus();
      moveBy(next ? 1 : -1);
    }
  };

  // Hold still while someone reads a card or uses the keyboard.
  stage.onpointerenter = event => { hovered = event.pointerType === "mouse"; };
  stage.onpointerleave = () => { hovered = false; };
  track.ondragstart = () => false;
  track.onpointerdown = event => {
    drag = { start: event.clientX, position };
    moved = false;
  };
  track.onpointermove = event => {
    if (!drag) return;
    const dx = drag.start - event.clientX;
    if (Math.abs(dx) < 6 && !moved) return;
    moved = true;
    track.setPointerCapture(event.pointerId);
    position = target = drag.position + dx / items[0].offsetWidth;
  };
  track.onpointerup = track.onpointercancel = track.onlostpointercapture = () => {
    if (drag && moved) moveBy(0);
    drag = null;
  };
  track.onclick = event => {
    const card = event.target.closest(".card");
    if (!card) return;
    if (moved && event.detail) {
      event.preventDefault();
    } else if (card.tabIndex !== 0) {
      event.preventDefault();
      moveBy(card.getBoundingClientRect().left < track.getBoundingClientRect().left + track.clientWidth / 2 - card.getBoundingClientRect().width / 2 ? -1 : 1);
    }
  };

  function animate(now) {
    const elapsed = Math.min(50, now - lastTime);
    lastTime = now;
    const reading = hovered || stage.matches(":focus-within");
    if (!reduced && !reading && !drag && now > resumeAt) {
      target += elapsed / (secondsPerCard * 1000);
    }
    position += (target - position) * (reduced ? 1 : 1 - Math.exp(-elapsed / 115));
    draw();
    requestAnimationFrame(animate);
  }
  animate(lastTime);
}

// Projects page: a link like projects.html?project=gym selects one project.
// Without a project in the URL, fill each category in projects.html.
const project = new URLSearchParams(window.location.search).get("project");

if (main && project && Object.hasOwn(data, project)) {
  showProject(project);
} else {
  for (const [category, projects] of Object.entries(groups)) {
    const grid = document.querySelector("#" + category + " .grid");
    if (grid) grid.innerHTML = cards(projects);
  }
}

// Show the selected project while leaving the header and footer in place.
function showProject(id) {
  const [title, summary, label, intro, heading1, text1, heading2, text2] = data[id];
  document.title = title + " | Kate Osborne";

   // Display the custom Gym Bunny project page
  const gymPage = document.querySelector("#gym-page");

  if (id === "gym" && gymPage) {
    main.replaceChildren(gymPage.content.cloneNode(true));
    return;
  }

  let details = "<p>Mock-up · Project details and screenshots to follow.</p>";
  if (label) {
    details = `
      <small>${label}</small>
      <p>${intro}</p>
      <h2>${heading1}</h2>
      <p>${text1}</p>
      <h2>${heading2}</h2>
      <p>${text2}</p>
    `;
  }

  main.innerHTML = `
    <article>
      <a href="projects.html">← All projects</a>
      <h1>${title}</h1>
      <p>${summary}</p>
      ${art(id)}
      ${details}
      <a href="projects.html">Explore more projects →</a>
    </article>
  `;
}
