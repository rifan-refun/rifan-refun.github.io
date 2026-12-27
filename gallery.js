// Add each supplied photo once. Paths are relative to the portfolio root.
// Entry fields: src, alt, title, caption, and optional href to related work.
const photos = [
  {
    "project": "mirrabase",
    "src": "mirrabase-prototype.png",
    "alt": "OI Manufacture prototype homepage showing the 3D model upload area",
    "title": "Mirrabase",
    "caption": "The OI Manufacture prototype shows where customers can upload a 3D model to request a quote.",
    "href": "index.html#mirrabase"
  },
  {
    "project": "head-ai-ml",
    "src": "gdg-workshop.png",
    "alt": "Workshop documentation showing a live code walkthrough.",
    "title": "Workshop session",
    "caption": "Workshop documentation showing a live code walkthrough.",
    "href": "index.html#head-ai-ml"
  },
  {
    "project": "head-ai-ml",
    "src": "gdg-online-session.jpeg",
    "alt": "Group screenshot from an online GDGoC session.",
    "title": "Online GDGoC session",
    "caption": "Group screenshot from an online GDGoC session.",
    "href": "index.html#head-ai-ml"
  },
  {
    "project": "head-ai-ml",
    "src": "gdg-first-meeting.jpeg",
    "alt": "Group photo from the GDGoC UIN Jakarta 2025–26 core team’s first meeting.",
    "title": "GDGoC core team first meeting",
    "caption": "Group photo from the GDGoC UIN Jakarta 2025–26 core team’s first meeting.",
    "href": "index.html#head-ai-ml"
  },
  {
    "project": "head-ai-ml",
    "src": "gdg-team.jpeg",
    "alt": "Rifan posing indoors with four teammates",
    "title": "With my GDGoC team",
    "caption": "With my team at GDGoC UIN Jakarta.",
    "href": "index.html#head-ai-ml"
  },
  {
    "project": "head-ai-ml",
    "src": "gdg-farewell.jpeg",
    "alt": "Decorated bags on chairs during the GDGoC core team farewell",
    "title": "GDGoC Core Team Farewell",
    "caption": "Attending the GDGoC core team farewell.",
    "href": "index.html#head-ai-ml"
  },
  {
    "project": "raisa",
    "src": "raisa-whatsapp.png",
    "alt": "RAISA prototype responding to roaming questions in WhatsApp",
    "title": "RAISA",
    "caption": "The RAISA prototype answers international roaming inquiries in WhatsApp.",
    "href": "index.html#raisa"
  },
  {
    "project": "roaming-dashboard",
    "src": "roaming-inbound-overview.png",
    "alt": "Power BI dashboard with inbound roaming charts across several countries",
    "title": "International Roaming Dashboard",
    "caption": "Power BI overview of inbound roaming traffic and subscribers across countries.",
    "href": "index.html#roaming-dashboard"
  },
  {
    "project": "roaming-dashboard",
    "src": "roaming-inbound-country.png",
    "alt": "Power BI dashboard showing inbound roaming charts filtered to one country",
    "title": "International Roaming Dashboard",
    "caption": "Country-filtered view of inbound roaming traffic, subscribers, and network performance.",
    "href": "index.html#roaming-dashboard"
  },
  {
    "project": "raisa",
    "src": "raisa-architecture.jpeg",
    "alt": "Diagram showing RAISA’s knowledge base, core system, and WhatsApp interface.",
    "title": "RAISA architecture slide",
    "caption": "Diagram showing RAISA’s knowledge base, core system, and WhatsApp interface.",
    "href": "index.html#raisa"
  },
  {
    "project": "roaming-dashboard",
    "src": "roaming-outbound.jpeg",
    "alt": "Power BI view of outbound roaming subscribers, traffic, and network performance.",
    "title": "Outbound roaming dashboard",
    "caption": "Power BI view of outbound roaming subscribers, traffic, and network performance.",
    "href": "index.html#roaming-dashboard"
  },
  {
    "project": "roaming-dashboard",
    "src": "roaming-blocked-calls.jpeg",
    "alt": "Related Indosat dashboard view showing blocked and rejected international calls by carrier.",
    "title": "Blocked international call records",
    "caption": "Related Indosat dashboard view showing blocked and rejected international calls by carrier.",
    "href": "index.html#roaming-dashboard"
  }
];

document.querySelectorAll("[data-gallery]").forEach(gallery => {
  const project = gallery.dataset.project;
  const slides = project ? photos.filter(photo => photo.project === project) : photos;
  if (!slides.length) return;

  const figure = gallery.querySelector("[data-photo]");
  const image = figure.querySelector("img");
  const title = figure.querySelector("[data-title]");
  const caption = figure.querySelector("[data-caption]");
  const link = figure.querySelector("[data-related]");
  const controls = gallery.querySelector("[data-controls]");
  const position = controls.querySelector("[data-position]");
  const prefix = gallery.dataset.prefix;
  let index = 0;

  function show(offset) {
    index = (index + offset + slides.length) % slides.length;
    const photo = slides[index];
    image.alt = photo.alt;
    image.src = prefix + photo.src;
    if (title) title.textContent = photo.title;
    caption.textContent = photo.caption;
    if (link) {
      link.hidden = !photo.href;
      if (photo.href) link.href = prefix + photo.href;
      else link.removeAttribute("href");
    }
    position.textContent = `${index + 1} / ${slides.length}`;
  }

  controls.querySelector("[data-previous]").addEventListener("click", () => show(-1));
  controls.querySelector("[data-next]").addEventListener("click", () => show(1));
  show(0);
  const empty = gallery.querySelector("[data-empty]");
  if (empty) empty.hidden = true;
  gallery.hidden = false;
  figure.hidden = false;
  controls.hidden = slides.length < 2;
});
