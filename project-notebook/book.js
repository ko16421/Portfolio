// Keep notebook styles and project IDs separate from the rest of the site.
(() => {
  const handwriting = new FontFace(
    "KateNotes",
    "url(project-notebook/notes.woff2)",
    { weight: "600" },
  );
  document.fonts.add(handwriting);
  handwriting.load().catch(() => {});
  const host = document.getElementById("project-notebook");
  if (!host || host.shadowRoot) return;
  const root = host.attachShadow({ mode: "open" });
  root.append(
    document.getElementById("notebook-pages").content.cloneNode(true),
  );
  // The names here match the template IDs in projects.html.
  const groups = {
    personal: ["gifter app", "client", "vote", "portfolio"],
    university: ["aac", "amytis", "measles", "tfl"],
    hackathon: ["gifter", "gym", "haunted", "pika"],
  };
  const labels = {
    personal: "Personal",
    university: "University",
    hackathon: "Hackathons",
  };
  const find = (selector) => root.querySelector(selector);
  const spread = find("#spread");
  const picker = find("select");

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let group, current;
  const title = (id) => root.getElementById(id).dataset.title;
  const link = (id, section) => "?project=" + id + "&section=" + section;

  function tab(label, url, selected) {
    const a = document.createElement("a");
    a.href = url;
    a.textContent = label;
    if (selected) a.setAttribute("aria-current", "true");
    return a;
  }

  function render() {
    const query = new URLSearchParams(location.search);
    const requested = query.get("project");
    const section = location.hash.slice(1) || query.get("section");
    group = Object.hasOwn(groups, section)
      ? section
      : Object.keys(groups).find((key) => groups[key].includes(requested)) ||
        "hackathon";
    const list = groups[group];
    current = list.includes(requested)
      ? requested
      : group === "hackathon"
        ? "gym"
        : list[0];
    find(".notebook").dataset.group = group;
    document.title = title(current) + " | Kate Osborne";
    find("#categories").replaceChildren(
      ...Object.keys(groups).map((key) =>
        tab(
          labels[key],
          link(key === "hackathon" ? "gym" : groups[key][0], key),
          key === group,
        ),
      ),
    );
    const column = document.createElement("div");
    picker.replaceChildren();
    for (const id of list) {
      column.append(tab(title(id), link(id, group), id === current));
      picker.add(new Option(title(id), id, false, id === current));
    }
    find("#tabs").replaceChildren(column);
    spread.replaceChildren(
      root.getElementById(current).content.cloneNode(true),
    );
    find("#counter").textContent =
      title(current) +
      " · " +
      (list.indexOf(current) + 1) +
      " / " +
      list.length;
    const video = find("video");
    if (video) {
      const play = find("#play");
      video.controls = false;
      play.onclick = () => {
        video.controls = true;
        video.play().catch(() => {
          play.hidden = true;
        });
      };
      video.onplay = () => {
        play.hidden = true;
        video.controls = true;
      };
      video.onended = () => {
        play.hidden = false;
        video.controls = false;
      };
    }
  }

  // Turn a temporary sheet across the centre fold. The links still work without motion.
  function turn(direction, opening = false) {
    if (reduced.matches) return;
    const narrow = matchMedia("(max-width:960px)").matches;
    const paper = find(".paper");
    paper.querySelector(".leaf")?.remove();
    const leaf = document.createElement("div");
    leaf.className = "leaf";
    leaf.setAttribute("aria-hidden", "true");
    if (direction < 0) leaf.classList.add("back");
    if (opening) {
      leaf.classList.add("cover");
      leaf.textContent = "Project notebook";
    }
    paper.append(leaf);
    const angle = narrow ? 94 : 177;
    const animation = leaf.animate(
      [
        { transform: "perspective(1500px) rotateY(0deg)" },
        {
          transform:
            "perspective(1500px) rotateY(" + -direction * angle + "deg)",
        },
      ],
      { duration: opening ? 750 : 440, easing: "ease-in-out" },
    );
    animation.onfinish = () => leaf.remove();
  }
  function navigate(url, direction) {
    if (url === location.search) return;
    const focused = root.activeElement;
    const focusGroup = focused?.closest("#categories, #tabs");
    history.pushState(null, "", url);
    render();
    window.scrollTo(0, 0);
    turn(direction);
    focusGroup?.querySelector("[aria-current]")?.focus({ preventScroll: true });
  }
  function step(direction) {
    const list = groups[group];
    const next =
      (list.indexOf(current) + direction + list.length) % list.length;
    navigate(link(list[next], group), direction);
  }
  for (const nav of root.querySelectorAll("#categories,#tabs")) {
    nav.onclick = (event) => {
      const a = event.target.closest("a");
      if (
        !a ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      event.preventDefault();
      const links = [...nav.querySelectorAll("a")];
      const selected = nav.querySelector("[aria-current]");
      if (a !== selected)
        navigate(a.search, links.indexOf(a) > links.indexOf(selected) ? 1 : -1);
    };
  }
  picker.onchange = () =>
    navigate(
      link(picker.value, group),
      picker.selectedIndex > groups[group].indexOf(current) ? 1 : -1,
    );
  find("#prev").onclick = find("#mobile button:first-child").onclick = () =>
    step(-1);
  find("#next").onclick = find("#mobile button:last-child").onclick = () =>
    step(1);
  root.addEventListener("keydown", (event) => {
    if (
      event.target.closest("select,video") ||
      event.altKey ||
      event.metaKey ||
      event.ctrlKey
    )
      return;
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  });
  let start;
  spread.ontouchstart = (e) => {
    start = e.target.closest("video,button,a") ? null : e.touches[0];
  };
  spread.ontouchend = (e) => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 65 && Math.abs(dx) > 2 * Math.abs(dy))
      step(dx < 0 ? 1 : -1);
    start = null;
  };
  // Closed cover for Projects. Existing project and section links open directly.
  // Reserve space for a scrollbar even when the closed cover fits the window.
  document.documentElement.style.scrollbarGutter = "stable";
  const notebook = find(".notebook");
  const coverStyle = document.createElement("link");
  coverStyle.rel = "stylesheet";
  coverStyle.href = "project-notebook/cover.css";
  root.append(coverStyle);

  const cover = document.createElement("section");
  cover.id = "front-cover";
  cover.innerHTML = `
    <nav aria-label="Open a notebook section"></nav>
    <span class="hint">Pick a tab<br>to open
      <svg aria-hidden="true" viewBox="0 0 150 88" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 73 C43 83 62 33 40 40 C22 47 42 72 65 46 Q101 8 146 13 M134 3 L147 13 L135 24"/>
      </svg>
    </span>
    <span class="pencil" aria-hidden="true"></span>
    <div class="binding">

      <div class="label">
        ✦
        <h1>Project<br><i>Notebook</i></h1>
        <span class="owner">Kate Osborne</span>
      </div>
      <span class="seal" aria-hidden="true">✳</span>
    </div>`;
  notebook.before(cover);

  for (const key of Object.keys(groups)) {
    const first = key === "hackathon" ? "gym" : groups[key][0];
    cover
      .querySelector("nav")
      .append(tab(labels[key], link(first, key), false));
  }

  function showPage() {
    find(".opening")?.remove();
    const params = new URLSearchParams(location.search);
    const section = location.hash.slice(1) || params.get("section");
    const direct =
      Object.hasOwn(groups, section) ||
      Object.values(groups).some((list) =>
        list.includes(params.get("project")),
      );
    cover.hidden = direct;
    notebook.hidden = !direct;
    if (direct) {
      render();
    } else {
      document.title = "Projects | Kate Osborne";
      spread.replaceChildren();
    }
  }

  cover.onclick = (event) => {
    const a = event.target.closest("a");
    if (!a || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    // Keep the original cover over the right page as the spread opens.
    const front = cover.querySelector(".binding");
    const bounds = front.getBoundingClientRect();
    const desk = host.getBoundingClientRect();
    const wide =
      getComputedStyle(cover.querySelector(".pencil")).display !== "none";
    history.pushState(null, "", a.search);
    showPage();
    find("#categories [aria-current]")?.focus({ preventScroll: true });
    if (reduced.matches) return;

    const overlay = cover.cloneNode(true);
    overlay.removeAttribute("id");
    overlay.classList.add("opening");
    overlay.inert = true;
    overlay.hidden = false;
    overlay
      .querySelectorAll("nav,.hint,.pencil")
      .forEach((node) => node.remove());
    Object.assign(overlay.style, {
      position: "absolute",
      top: bounds.top - desk.top + "px",
      left: bounds.left - desk.left + "px",
      width: bounds.width + "px",
      padding: "0",
      margin: "0",
      zIndex: "9",
      pointerEvents: "none",
    });
    root.append(overlay);
    const flap = overlay.querySelector(".binding");
    flap.style.height = bounds.height + "px";
    flap.style.transformOrigin = "left center";
    flap.style.backfaceVisibility = "hidden";
    const flip = flap.animate(
      [
        { transform: "perspective(1800px) rotateY(0deg)" },
        { transform: "perspective(1800px) rotateY(-96deg)" },
      ],
      { duration: 480, easing: "ease-in", fill: "forwards" },
    );
    flip.onfinish = () => overlay.remove();
    if (wide) {
      find(".paper").animate(
        [
          { clipPath: "inset(-50px -50px -60px 50%)", offset: 0 },
          { clipPath: "inset(-50px -50px -60px 50%)", offset: 0.54 },
          { clipPath: "inset(-50px -50px -60px -50px)", offset: 1 },
        ],
        { duration: 820, easing: "linear" },
      );
    }
  };

  cover.addEventListener("keydown", (event) => event.stopPropagation());
  window.addEventListener("popstate", showPage);
  showPage();
})();
