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
  amytis: ["Amytis", "University project · Full case study planned"],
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
let picks = ["gifter", "aac", "gym"],
  main = document.querySelector("main");
function cards(arr) {
  return arr
    .map(
      (k) =>
        '<a class=card href="#' +
        k +
        '">' +
        art(k) +
        "<h3><span>↗</span>" +
        data[k][0] +
        "</h3><p>" +
        data[k][1] +
        "</p></a>",
    )
    .join("");
}
// Carousel motion, swiping and keyboard controls
let rotate,
  stop = () => {};
function mount() {
  stop();
  const el = document.querySelector(".featured");
  if (!el) return;
  const btn = document.querySelector("#motion"),
    reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let x = 0,
    to = 0,
    auto = !reduced,
    last = performance.now(),
    id,
    start = null,
    drag = false,
    hover = false;
  const all = [...el.children];
  function play(v) {
    auto = v;
    btn.textContent = v ? "Ⅱ" : "▶";
    btn.setAttribute("aria-label", v ? "Pause rotation" : "Play rotation");
  }
  play(auto);
  btn.onclick = () => play(!auto);
  rotate = (n) => {
    play(false);
    to = Math.round(to) + n;
  };
  function tick(now) {
    let dt = Math.min(50, now - last);
    last = now;
    if (auto && !hover && start === null) to += dt / 4200;
    x += (to - x) * (reduced ? 1 : 1 - Math.exp(-dt / 125));
    const width = el.clientWidth,
      unit = all[0].offsetWidth;
    all.forEach((card, i) => {
      let d = ((((i - x + 4.5) % 9) + 9) % 9) - 4.5,
        a = d * 0.57;
      let z = (Math.cos(a) - 1) * unit * 1.85;
      card.style.transform =
        "translate(-50%,-50%) perspective(" +
        unit * 3.7 +
        "px) translate3d(" +
        unit * 1.87 * Math.sin(a) +
        "px,0," +
        z +
        "px) rotateY(" +
        -a * 0.75 +
        "rad)";
      card.style.opacity = Math.max(
        0,
        1 - Math.abs(d) * 0.16 - Math.max(0, Math.abs(d) - 2) * 1.5,
      );
      card.style.zIndex = 100 - Math.round(Math.abs(d) * 20);
      card.style.pointerEvents = Math.abs(d) < 2.4 ? "auto" : "none";
      card.tabIndex = Math.abs(d) < 0.5 ? 0 : -1;
      card.setAttribute("aria-hidden", String(Math.abs(d) >= 1.5));
    });
    id = requestAnimationFrame(tick);
  }
  el.onpointerenter = (e) => (hover = e.pointerType === "mouse");
  el.onpointerleave = () => (hover = false);
  el.onfocusin = () => play(false);
  el.ondragstart = () => false;
  el.onpointerdown = (e) => {
    start = [e.clientX, x];
    drag = false;
  };
  el.onpointermove = (e) => {
    if (!start) return;
    let dx = start[0] - e.clientX;
    if (Math.abs(dx) > 6 || drag) {
      drag = true;
      play(false);
      el.setPointerCapture(e.pointerId);
      x = to = start[1] + dx / all[0].offsetWidth;
    }
  };
  el.onlostpointercapture =
    el.onpointercancel =
    el.onpointerup =
      () => {
        if (drag) to = Math.round(x);
        start = null;
      };
  el.onclick = (e) => {
    let i = all.indexOf(e.target.closest("a"));
    if (i < 0) return;
    let d = ((((i - x + 4.5) % 9) + 9) % 9) - 4.5;
    if ((drag && e.detail) || Math.abs(d) > 0.5) {
      e.preventDefault();
      if (!drag) {
        play(false);
        to = x + d;
      }
    }
  };
  function keys(e) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      rotate(e.key === "ArrowRight" ? 1 : -1);
      btn.focus({ preventScroll: true });
    }
  }
  window.addEventListener("keydown", keys);
  stop = () => {
    cancelAnimationFrame(id);
    window.removeEventListener("keydown", keys);
  };
  tick(last);
}
// Display the page selected in the URL.
function render() {
  let k = location.hash.slice(1) || "home",
    a = data[k],
    page = ["about", "club", "skills", "interests", "contact"].includes(k)
      ? "about"
      : ["home", "experience"].includes(k)
        ? "home"
        : "projects";
  document
    .querySelectorAll("nav a")
    .forEach((l) => l.classList.toggle("on", l.hash == "#" + page));
  main.innerHTML = document.querySelector("#" + page + "-page").innerHTML;
  if (page === "home") {
    // Repeat the projects to make the loop seamless.
    main.querySelector(".featured").innerHTML = cards([
      ...picks,
      ...picks,
      ...picks,
    ]);
  } else if (Object.hasOwn(data, k)) {
    main.innerHTML =
      '<article><a href="#projects">← All projects</a><h1>' +
      a[0] +
      "</h1><p>" +
      a[1] +
      "</p>" +
      art(k) +
      (a[2]
        ? "<small>" +
          a[2] +
          "</small><p>" +
          a[3] +
          "</p><h2>" +
          a[4] +
          "</h2><p>" +
          a[5] +
          "</p><h2>" +
          a[6] +
          "</h2><p>" +
          a[7] +
          "</p>"
        : "<p>Mock-up · Project details and screenshots to follow.</p>") +
      '<a href="#projects">Explore more projects →</a></article>';
  } else if (page === "projects") {
    for (const [id, list] of Object.entries(groups)) {
      main.querySelector("#" + id + " .grid").innerHTML = cards(list);
    }
  }
  mount();
  scrollTo(0, 0);
  document.getElementById(k)?.scrollIntoView();
}
window.onhashchange = render;
render();
