(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&l(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function l(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const g=[{icon:"⚡",title:"Landing pages that convert",body:"A single page built to sell one thing. Sharp copy, real hierarchy, a clear call to action and a page that loads in under a second."},{icon:"🧩",title:"React & Next.js apps",body:"Multi-page products with routing, forms, dashboards and a clean TypeScript codebase your next developer will thank you for."},{icon:"🤖",title:"AI web apps",body:"Chat interfaces, generators and assistants wired to a real model, with streaming answers, saved history and a usable backend."},{icon:"📱",title:"Pixel-perfect responsive",body:"Checked at 390px, 768px and 1440px. Nothing overlaps, nothing hides, nothing scrolls sideways on a phone."}],y=[{n:"01",title:"Brief",body:"You send the goal, the pages you need and any brand assets. Ten minutes is enough to start."},{n:"02",title:"Design",body:"I send a first screen and the type and colour system before writing a line of the final build."},{n:"03",title:"Build",body:"Real React or Next.js code, responsive at every width, tested in a browser — not a template."},{n:"04",title:"Ship",body:"Deployed to a live URL, source handed over, and one week of free fixes after delivery."}],b=[{img:"https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",tags:["Next.js","Landing"],title:"Northwind — SaaS launch page",body:"A dark, gradient-led product page with pricing, an interactive demo and a 0.9s load time on mobile."},{img:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",tags:["React","Dashboard"],title:"Pulse — analytics dashboard",body:"Charts, filters and saved views over a typed API layer, with keyboard navigation throughout."},{img:"https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80",tags:["TypeScript","AI"],title:"Scribe — AI writing studio",body:"Streaming answers, prompt presets and an export pipeline, built on a real model endpoint."}],m=[{name:"Starter",price:"$79",note:"One-page site, 3-day delivery",features:["1 responsive landing page","Up to 5 sections","Contact form","Basic SEO tags","2 rounds of revisions"]},{name:"Growth",price:"$189",note:"Multi-page site, 5-day delivery",features:["Up to 5 pages","Custom design system","Animations & interactions","Blog or CMS-ready","Speed & SEO pass","4 rounds of revisions"],featured:!0,badge:"Most popular"},{name:"Studio",price:"$399",note:"Web app, 7-day delivery",features:["React or Next.js app","Auth & database wiring","Dashboard or AI feature","TypeScript codebase","Deployment included","Unlimited revisions for 7 days"]}],w=[{text:"The page was live in four days and our sign-ups doubled in the first week. Clean code, no surprises.",name:"Daniel R.",role:"Founder, Northwind",initials:"DR"},{text:"I sent a rough sketch and got back something better than the mockup I had paid a designer for.",name:"Ayesha K.",role:"Marketing lead",initials:"AK"},{text:"Everything was responsive on the first try, and the handover notes meant our team could keep building.",name:"Marco T.",role:"CTO, Pulse",initials:"MT"}],S=[{q:"How fast can you deliver?",a:"A one-page site is usually ready in 3 days, a multi-page site in 5, and a full web app in 7. If you have a deadline, say it in the first message and I will confirm before you order."},{q:"Do I get the source code?",a:"Yes. Every delivery includes the full repository — TypeScript source, styles, assets and a README that explains how to run and deploy it."},{q:"Will it work on phones?",a:"Always. Every page is checked at 390px, 768px and 1440px before delivery, and I fix anything that overlaps or hides at any width."},{q:"What do you need from me to start?",a:"The goal of the site, the sections or pages you want, any logo or brand colours, and one reference site you like. If you have none of that, I will propose a direction."},{q:"What if I do not like the first version?",a:"You get revision rounds with every package. I would rather rebuild a section than ship something you are not proud to show."}],u=["React","Next.js","TypeScript","Tailwind","Node","Vite","Figma","Vercel","Cloudflare","Stripe"],h=document.querySelector("#app");if(!h)throw new Error("#app not found");const k=["Services","Work","Pricing","FAQ"],q=`
  <div class="aurora"></div>
  <div class="grid-lines"></div>

  <header class="nav" id="nav">
    <div class="wrap nav-inner">
      <a class="brand" href="#top">
        <span class="brand-mark">Z</span>
        <span>ZYRAXON<span style="color:var(--muted);font-weight:400"> Studio</span></span>
      </a>
      <nav class="nav-links" id="navLinks">
        ${k.map(e=>`<a href="#${e.toLowerCase()}">${e}</a>`).join("")}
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
        ${[...u,...u].map(e=>`<span>${e}</span>`).join("")}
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
          ${g.map(e=>`
            <article class="card reveal">
              <div class="card-icon">${e.icon}</div>
              <h3>${e.title}</h3>
              <p>${e.body}</p>
            </article>`).join("")}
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
          ${y.map(e=>`
            <div class="step reveal">
              <span class="step-num">${e.n}</span>
              <h4>${e.title}</h4>
              <p>${e.body}</p>
            </div>`).join("")}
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
          ${b.map(e=>`
            <article class="work reveal">
              <img src="${e.img}" alt="${e.title}" loading="lazy" />
              <div class="work-body">
                <div class="work-tags">${e.tags.map(a=>`<span class="tag">${a}</span>`).join("")}</div>
                <h3>${e.title}</h3>
                <p>${e.body}</p>
              </div>
            </article>`).join("")}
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
          ${m.map(e=>`
            <article class="plan ${e.featured?"featured":""} reveal">
              ${e.badge?`<span class="plan-badge">${e.badge}</span>`:""}
              <h3>${e.name}</h3>
              <div class="price">${e.price} <small>USD</small></div>
              <p style="color:var(--muted);font-size:14.5px">${e.note}</p>
              <ul>${e.features.map(a=>`<li>${a}</li>`).join("")}</ul>
              <a class="btn ${e.featured?"btn-primary":"btn-ghost"} btn-block" href="#contact">Choose ${e.name}</a>
            </article>`).join("")}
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
          ${w.map(e=>`
            <figure class="quote reveal">
              <div class="stars">★★★★★</div>
              <p>“${e.text}”</p>
              <div class="who">
                <span class="avatar">${e.initials}</span>
                <span><b>${e.name}</b><span>${e.role}</span></span>
              </div>
            </figure>`).join("")}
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
          ${S.map((e,a)=>`
            <div class="faq-item reveal" data-faq="${a}">
              <button class="faq-q" type="button" aria-expanded="false">
                <span>${e.q}</span><i>+</i>
              </button>
              <div class="faq-a"><p>${e.a}</p></div>
            </div>`).join("")}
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
        <span>© ${new Date().getFullYear()} ZYRAXON Studio. All rights reserved.</span>
        <span>Built with React, TypeScript and too much attention to spacing.</span>
      </div>
    </div>
  </footer>
`;h.innerHTML=q;const d=document.querySelector("#nav"),v=()=>d==null?void 0:d.classList.toggle("is-stuck",window.scrollY>12);v();window.addEventListener("scroll",v,{passive:!0});const c=document.querySelector("#burger"),o=document.querySelector("#navLinks");c==null||c.addEventListener("click",()=>o==null?void 0:o.classList.toggle("open"));o==null||o.querySelectorAll("a").forEach(e=>e.addEventListener("click",()=>o.classList.remove("open")));const x=document.querySelectorAll(".reveal"),f=new IntersectionObserver(e=>{e.forEach(a=>{a.isIntersecting&&(a.target.classList.add("in"),f.unobserve(a.target))})},{threshold:.14,rootMargin:"0px 0px -60px 0px"});x.forEach(e=>f.observe(e));document.querySelectorAll(".faq-item").forEach(e=>{const a=e.querySelector(".faq-q"),t=e.querySelector(".faq-a");a==null||a.addEventListener("click",()=>{const l=e.classList.contains("open");document.querySelectorAll(".faq-item.open").forEach(s=>{var n;s.classList.remove("open"),(n=s.querySelector(".faq-q"))==null||n.setAttribute("aria-expanded","false");const i=s.querySelector(".faq-a");i&&(i.style.maxHeight="0px")}),l||(e.classList.add("open"),a.setAttribute("aria-expanded","true"),t&&(t.style.maxHeight=`${t.scrollHeight}px`))})});const r=document.querySelector("#briefForm"),p=document.querySelector("#formOk");r==null||r.addEventListener("submit",e=>{e.preventDefault();const a=r.querySelector("#fName"),t=r.querySelector("#fEmail");if(!(a!=null&&a.value.trim())){a==null||a.focus(),a==null||a.style.setProperty("border-color","#f472b6");return}if(!(t!=null&&t.value.includes("@"))){t==null||t.focus(),t==null||t.style.setProperty("border-color","#f472b6");return}p==null||p.classList.add("show"),r.reset()});
