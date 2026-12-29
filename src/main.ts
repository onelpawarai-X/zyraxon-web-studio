import "./styles.css";
import { services, steps, projects, plans, quotes, faqs, marquee } from "./data";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("#app not found");

const navLinks = ["Services", "Work", "Pricing", "FAQ"];

const html = /* html */ `
  <div class="aurora"></div>
  <div class="grid-lines"></div>

  <header class="nav" id="nav">
    <div class="wrap nav-inner">
      <a class="brand" href="#top">
        <span class="brand-mark">Z</span>
        <span>ZYRAXON<span style="color:var(--muted);font-weight:400"> Studio</span></span>
      </a>
      <nav class="nav-links" id="navLinks">
        ${navLinks.map((l) => `<a href="#${l.toLowerCase()}">${l}</a>`).join("")}
      </nav>
      <div class="nav-cta">
        <a class="btn btn-ghost" href="#contact">Get a quote</a>
        <a class="btn btn-primary" href="#pricing">Start a project</a>
        <button class="nav-burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <div class="wrap">
        <span class="pill"><span class="dot"></span> Available for new projects · 3 slots left this month</span>
        <h1>Websites that make people <span class="grad-text">stop scrolling</span>.</h1>
        <p class="hero-sub">
          I design and build fast, modern, responsive websites and AI web apps with React,
          Next.js and TypeScript — delivered in days, not months, with the source code included.
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#pricing">See packages →</a>
          <a class="btn btn-ghost" href="#work">View the work</a>
        </div>
        <div class="hero-meta">
          <div class="stat"><strong>4.9/5</strong><span>Average rating</span></div>
          <div class="stat"><strong>3–7 days</strong><span>Typical delivery</span></div>
          <div class="stat"><strong>100%</strong><span>Source code included</span></div>
          <div class="stat"><strong>390px → 1440px</strong><span>Tested at every width</span></div>
        </div>

        <div class="hero-visual">
          <div class="browser-bar">
            <i></i><i></i><i></i>
            <span class="browser-url">northwind.io</span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1600&q=80"
            alt="A modern website interface shown in a browser window"
            loading="eager"
          />
        </div>
      </div>
    </section>

    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        ${[...marquee, ...marquee].map((m) => `<span>${m}</span>`).join("")}
      </div>
    </div>

    <section class="section" id="services">
      <div class="wrap">
        <div class="section-head reveal">
          <span class="eyebrow">What I build</span>
          <h2>One developer, four things done properly.</h2>
          <p>No agency layers, no handoffs. You talk to the person writing the code.</p>
        </div>
        <div class="cards">
          ${services
            .map(
              (s) => `
            <article class="card reveal">
              <div class="card-icon">${s.icon}</div>
              <h3>${s.title}</h3>
              <p>${s.body}</p>
            </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" id="process" style="padding-top:0">
      <div class="wrap">
        <div class="section-head reveal">
          <span class="eyebrow">How it works</span>
          <h2>Four steps, no guesswork.</h2>
        </div>
        <div class="process">
          ${steps
            .map(
              (s) => `
            <div class="step reveal">
              <span class="step-num">${s.n}</span>
              <h4>${s.title}</h4>
              <p>${s.body}</p>
            </div>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" id="work">
      <div class="wrap">
        <div class="section-head reveal">
          <span class="eyebrow">Selected work</span>
          <h2>Built to be used, not just looked at.</h2>
          <p>Every project below shipped with real content, real interactions and a real deploy.</p>
        </div>
        <div class="work-grid">
          ${projects
            .map(
              (p) => `
            <article class="work reveal">
              <img src="${p.img}" alt="${p.title}" loading="lazy" />
              <div class="work-body">
                <div class="work-tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
                <h3>${p.title}</h3>
                <p>${p.body}</p>
              </div>
            </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" id="pricing" style="padding-top:0">
      <div class="wrap">
        <div class="section-head reveal">
          <span class="eyebrow">Packages</span>
          <h2>Fixed prices. Clear scope.</h2>
          <p>Pick a package and the price is final — no hourly surprises after the brief.</p>
        </div>
        <div class="pricing">
          ${plans
            .map(
              (p) => `
            <article class="plan ${p.featured ? "featured" : ""} reveal">
              ${p.badge ? `<span class="plan-badge">${p.badge}</span>` : ""}
              <h3>${p.name}</h3>
              <div class="price">${p.price} <small>USD</small></div>
              <p style="color:var(--muted);font-size:14.5px">${p.note}</p>
              <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
              <a class="btn ${p.featured ? "btn-primary" : "btn-ghost"} btn-block" href="#contact">Choose ${p.name}</a>
            </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" id="reviews" style="padding-top:0">
      <div class="wrap">
        <div class="section-head reveal">
          <span class="eyebrow">Clients</span>
          <h2>What people say afterwards.</h2>
        </div>
        <div class="quotes">
          ${quotes
            .map(
              (q) => `
            <figure class="quote reveal">
              <div class="stars">★★★★★</div>
              <p>“${q.text}”</p>
              <div class="who">
                <span class="avatar">${q.initials}</span>
                <span><b>${q.name}</b><span>${q.role}</span></span>
              </div>
            </figure>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" id="faq" style="padding-top:0">
      <div class="wrap">
        <div class="section-head reveal">
          <span class="eyebrow">Questions</span>
          <h2>Everything you might ask before ordering.</h2>
        </div>
        <div class="faq">
          ${faqs
            .map(
              (f, i) => `
            <div class="faq-item reveal" data-faq="${i}">
              <button class="faq-q" type="button" aria-expanded="false">
                <span>${f.q}</span><i>+</i>
              </button>
              <div class="faq-a"><p>${f.a}</p></div>
            </div>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" id="contact" style="padding-top:0">
      <div class="wrap">
        <div class="cta-box reveal">
          <div>
            <span class="eyebrow">Let’s build it</span>
            <h2>Tell me the goal. I’ll send back a plan.</h2>
            <p>
              Send the pages you need, the deadline and one site you like the look of.
              You get a scope, a price and a delivery date — usually within a few hours.
            </p>
            <div class="hero-meta" style="border-top:0;padding-top:24px">
              <div class="stat"><strong>Free</strong><span>First consultation</span></div>
              <div class="stat"><strong>Reply</strong><span>Within a few hours</span></div>
            </div>
          </div>
          <form class="form" id="briefForm" novalidate>
            <label for="fName">Your name</label>
            <input id="fName" name="name" type="text" placeholder="Jane Cooper" required />
            <label for="fEmail">Email</label>
            <input id="fEmail" name="email" type="email" placeholder="jane@company.com" required />
            <label for="fType">What do you need?</label>
            <select id="fType" name="type">
              <option>One-page landing site</option>
              <option>Multi-page website</option>
              <option>React / Next.js web app</option>
              <option>AI feature or chatbot</option>
              <option>Fix an existing site</option>
            </select>
            <label for="fMsg">A short brief</label>
            <textarea id="fMsg" name="message" placeholder="Pages, deadline, and one reference site…"></textarea>
            <button class="btn btn-primary btn-block" type="submit">Send the brief</button>
            <p class="form-note">No spam, no calls — just a scope and a price.</p>
            <div class="form-ok" id="formOk">Thanks — your brief is ready. Send it to the studio and you will have a reply the same day.</div>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a class="brand" href="#top" style="margin-bottom:16px">
            <span class="brand-mark">Z</span><span>ZYRAXON Studio</span>
          </a>
          <p>Modern websites and AI web apps, built in TypeScript and shipped fast.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Landing pages</a></li>
            <li><a href="#services">Web apps</a></li>
            <li><a href="#services">AI interfaces</a></li>
            <li><a href="#services">Bug fixes</a></li>
          </ul>
        </div>
        <div>
          <h4>Studio</h4>
          <ul>
            <li><a href="#work">Work</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Elsewhere</h4>
          <ul>
            <li><a href="https://github.com/onelpawarai-X" target="_blank" rel="noopener">GitHub</a></li>
            <li><a href="https://www.fiverr.com" target="_blank" rel="noopener">Fiverr</a></li>
            <li><a href="https://www.youtube.com/@ZYRAXONAI" target="_blank" rel="noopener">YouTube</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} ZYRAXON AI Ltd., Bangladesh. All rights reserved.</span>
        <span>Built with React, TypeScript and too much attention to spacing.</span>
      </div>
    </div>
  </footer>
`;

app.innerHTML = html;

/* ---------- interactions ---------- */

const nav = document.querySelector<HTMLElement>("#nav");
const onScroll = () => nav?.classList.toggle("is-stuck", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const burger = document.querySelector<HTMLButtonElement>("#burger");
const links = document.querySelector<HTMLElement>("#navLinks");
burger?.addEventListener("click", () => links?.classList.toggle("open"));
links?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

const revealables = document.querySelectorAll<HTMLElement>(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14, rootMargin: "0px 0px -60px 0px" },
);
revealables.forEach((el) => io.observe(el));

document.querySelectorAll<HTMLElement>(".faq-item").forEach((item) => {
  const btn = item.querySelector<HTMLButtonElement>(".faq-q");
  const panel = item.querySelector<HTMLElement>(".faq-a");
  btn?.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document.querySelectorAll<HTMLElement>(".faq-item.open").forEach((other) => {
      other.classList.remove("open");
      other.querySelector<HTMLButtonElement>(".faq-q")?.setAttribute("aria-expanded", "false");
      const p = other.querySelector<HTMLElement>(".faq-a");
      if (p) p.style.maxHeight = "0px";
    });
    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
    }
  });
});

const form = document.querySelector<HTMLFormElement>("#briefForm");
const ok = document.querySelector<HTMLElement>("#formOk");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.querySelector<HTMLInputElement>("#fName");
  const email = form.querySelector<HTMLInputElement>("#fEmail");
  if (!name?.value.trim()) {
    name?.focus();
    name?.style.setProperty("border-color", "#f472b6");
    return;
  }
  if (!email?.value.includes("@")) {
    email?.focus();
    email?.style.setProperty("border-color", "#f472b6");
    return;
  }
  ok?.classList.add("show");
  form.reset();
});
