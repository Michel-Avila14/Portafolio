/* =========================================================
   Lógica del sitio: portadas, listados, detalle, video,
   formulario y animaciones. No requiere librerías extra.
   ========================================================= */

/* ---------- Portadas ilustradas (SVG) según el tipo de proyecto ---------- */
function portadaSVG(tipo) {
  const A = "#2f5bea", S = "#e8eefe", L = "#d0d7de", I = "#1f2328";
  const marco = (contenido) => `
    <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect width="400" height="250" fill="#f6f8fa"/>
      <rect x="30" y="24" width="340" height="210" rx="10" fill="#fff" stroke="${L}" stroke-width="1.5"/>
      <rect x="30" y="24" width="340" height="26" rx="10" fill="${S}"/>
      <circle cx="46" cy="37" r="4" fill="${A}"/><circle cx="60" cy="37" r="4" fill="${L}"/><circle cx="74" cy="37" r="4" fill="${L}"/>
      ${contenido}
    </svg>`;
  if (tipo === "tabla") {
    let filas = "";
    for (let i = 0; i < 6; i++) {
      const y = 92 + i * 22;
      filas += `<rect x="46" y="${y}" width="90" height="8" rx="4" fill="${L}"/>
                <rect x="160" y="${y}" width="60" height="8" rx="4" fill="${L}"/>
                <rect x="244" y="${y}" width="40" height="8" rx="4" fill="${i === 2 ? "#f87171" : L}"/>
                <rect x="310" y="${y - 3}" width="44" height="14" rx="7" fill="${i % 2 ? S : A}" opacity="${i % 2 ? 1 : .9}"/>`;
    }
    return marco(`<rect x="46" y="64" width="120" height="12" rx="6" fill="${I}"/>${filas}`);
  }
  if (tipo === "calendario") {
    let celdas = "";
    for (let f = 0; f < 4; f++) for (let c = 0; c < 7; c++) {
      const x = 52 + c * 44, y = 96 + f * 32, sel = (f === 1 && c === 3), libre = (f + c) % 3 === 0;
      celdas += `<rect x="${x}" y="${y}" width="36" height="24" rx="5" fill="${sel ? A : libre ? S : "#fff"}" stroke="${sel ? A : L}"/>`;
    }
    return marco(`<rect x="52" y="64" width="110" height="12" rx="6" fill="${I}"/><rect x="290" y="62" width="62" height="18" rx="9" fill="${A}"/>${celdas}`);
  }
  if (tipo === "graficas") {
    const alt = [50, 80, 64, 110, 92, 130, 118];
    let barras = alt.map((h, i) => `<rect x="${56 + i * 26}" y="${214 - h}" width="16" height="${h}" rx="3" fill="${i === 5 ? A : "#a9bdf7"}"/>`).join("");
    return marco(`
      <rect x="46" y="62" width="70" height="30" rx="6" fill="${S}"/><rect x="124" y="62" width="70" height="30" rx="6" fill="${S}"/>
      ${barras}
      <circle cx="300" cy="150" r="46" fill="none" stroke="${S}" stroke-width="18"/>
      <circle cx="300" cy="150" r="46" fill="none" stroke="${A}" stroke-width="18" stroke-dasharray="190 300" transform="rotate(-90 300 150)"/>`);
  }
  // navegador / sitio web
  return marco(`
    <rect x="46" y="66" width="40" height="10" rx="5" fill="${I}"/>
    <rect x="230" y="68" width="26" height="6" rx="3" fill="${L}"/><rect x="262" y="68" width="26" height="6" rx="3" fill="${L}"/><rect x="294" y="66" width="60" height="12" rx="6" fill="${A}"/>
    <rect x="46" y="104" width="150" height="16" rx="5" fill="${I}"/><rect x="46" y="126" width="120" height="16" rx="5" fill="${I}"/>
    <rect x="46" y="152" width="140" height="7" rx="3" fill="${L}"/><rect x="46" y="166" width="110" height="7" rx="3" fill="${L}"/>
    <rect x="46" y="186" width="70" height="20" rx="5" fill="${A}"/>
    <rect x="222" y="98" width="132" height="112" rx="8" fill="${S}"/>
    <path d="M250 180 l26 -30 l20 20 l14 -14 l30 24 z" fill="#a9bdf7"/><circle cx="326" cy="124" r="10" fill="#a9bdf7"/>`);
}

/* ---------- Tarjeta de proyecto ---------- */
function tarjetaProyecto(p) {
  return `
  <div class="col-md-6 col-lg-4 reveal" data-categoria="${p.categoria}">
    <a class="project-card" href="proyecto.html?id=${p.id}">
      <div class="cover">${portadaSVG(p.portada)}</div>
      <div class="body">
        <h3>${p.titulo}</h3>
        <p>${p.resumen}</p>
        <div class="mb-2">${p.tecnologias.slice(0, 3).map(t => `<span class="tag">${t}</span>`).join("")}</div>
        <span class="more">Ver caso →</span>
      </div>
    </a>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  /* Datos de contacto desde config.js */
  document.querySelectorAll("[data-correo]").forEach(el => { el.textContent = CONFIG.correo; if (el.tagName === "A") el.href = "mailto:" + CONFIG.correo; });
  document.querySelectorAll("[data-correo-mail]").forEach(el => el.href = "mailto:" + CONFIG.correo);
  document.querySelectorAll("[data-linkedin]").forEach(el => el.href = CONFIG.linkedin);
  document.querySelectorAll("[data-github]").forEach(el => el.href = CONFIG.github);
  document.querySelectorAll("[data-anio]").forEach(el => el.textContent = new Date().getFullYear());

  /* Proyectos destacados (inicio) */
  const destacados = document.getElementById("destacados");
  if (destacados) destacados.innerHTML = PROYECTOS.slice(0, 3).map(tarjetaProyecto).join("");

  /* Listado completo + filtros (proyectos.html) */
  const listado = document.getElementById("listado");
  if (listado) {
    listado.innerHTML = PROYECTOS.map(tarjetaProyecto).join("");
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("active"); btn.setAttribute("aria-pressed", "true");
        const f = btn.dataset.filtro;
        listado.querySelectorAll("[data-categoria]").forEach(c => {
          c.classList.toggle("d-none", f !== "todos" && c.dataset.categoria !== f);
        });
      });
    });
  }

  /* Detalle de proyecto (proyecto.html?id=...) */
  const detalle = document.getElementById("detalle");
  if (detalle) {
    const id = new URLSearchParams(location.search).get("id") || PROYECTOS[0].id;
    const i = Math.max(0, PROYECTOS.findIndex(p => p.id === id));
    const p = PROYECTOS[i];
    const ant = PROYECTOS[(i - 1 + PROYECTOS.length) % PROYECTOS.length];
    const sig = PROYECTOS[(i + 1) % PROYECTOS.length];
    document.title = p.titulo + " · Michel Avila";
    const nombreCat = { web: "Web", backend: "Backend", datos: "Datos" }[p.categoria];
    detalle.innerHTML = `
      <section class="page-hero pb-0">
        <div class="container">
          <nav class="crumbs mb-4" aria-label="Ruta"><a href="proyectos.html" class="fw-semibold">← Proyectos</a> / ${p.titulo}</nav>
          <p class="eyebrow">Caso de estudio · ${nombreCat}</p>
          <h1 class="mb-3">${p.titulo}</h1>
          <p class="lead" style="max-width:720px">${p.resumen}</p>
          <div class="row meta-grid g-3">
            <div class="col-6 col-md-3"><small>Rol</small>${p.rol}</div>
            <div class="col-6 col-md-3"><small>Duración</small>${p.duracion}</div>
            <div class="col-6 col-md-3"><small>Tecnologías</small>${p.tecnologias.slice(0, 2).join(" · ")}</div>
            <div class="col-6 col-md-3"><small>Año</small>${p.anio}</div>
          </div>
          <div class="detail-cover">${portadaSVG(p.portada)}</div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="row g-5">
            <div class="col-lg-6"><h2 class="mb-3">El reto</h2><p class="text-secondary">${p.reto}</p></div>
            <div class="col-lg-6"><h2 class="mb-3">La solución</h2><p class="text-secondary">${p.solucion}</p></div>
          </div>
        </div>
      </section>
      <section class="section section-alt">
        <div class="container">
          <div class="row g-5">
            <div class="col-lg-6">
              <h2 class="mb-3">Qué hace</h2>
              <ul class="feature-list text-secondary">${p.funciones.map(f => `<li>${f}</li>`).join("")}</ul>
            </div>
            <div class="col-lg-6">
              <h2 class="mb-3">Tecnologías</h2>
              <div>${p.tecnologias.map(t => `<span class="skill">${t}</span>`).join("")}</div>
              <a class="btn btn-outline-dark mt-3" data-github href="${CONFIG.github}" target="_blank" rel="noopener">Ver código en GitHub ↗</a>
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <h2 class="mb-4">Resultados</h2>
          <div class="row g-4">${p.resultados.map(r => `<div class="col-md-4"><div class="result-num">${r[0]}</div><p class="text-secondary mb-0">${r[1]}</p></div>`).join("")}</div>
        </div>
      </section>
      <div class="container">
        <nav class="d-flex justify-content-between flex-wrap gap-3 py-4 border-top" aria-label="Otros proyectos">
          <a class="fw-semibold" href="proyecto.html?id=${ant.id}">← ${ant.titulo}</a>
          <a class="fw-semibold" href="proyectos.html">Todos los proyectos</a>
          <a class="fw-semibold" href="proyecto.html?id=${sig.id}">${sig.titulo} →</a>
        </nav>
      </div>`;
  }

  /* Video de la demostración */
  const video = document.getElementById("video");
  if (video) {
    if (CONFIG.videoYoutubeId) {
      video.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${CONFIG.videoYoutubeId}" title="Video: así construí este sitio"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;
    } else {
      video.innerHTML = `<div class="video-empty"><div><div class="play">▶</div><p class="mb-1 fw-semibold">El video de la demostración aparecerá aquí</p>
        <p class="small mb-0">Agrega el ID de YouTube en <code>js/config.js</code></p></div></div>`;
    }
  }

  /* Formulario de contacto con validación de Bootstrap */
  const form = document.getElementById("form-contacto");
  if (form) {
    form.addEventListener("submit", (e) => {
      if (!form.checkValidity()) {
        e.preventDefault(); e.stopPropagation();
        form.classList.add("was-validated");
        form.querySelector(":invalid")?.focus();
        return;
      }
      // Si el formulario no tiene servicio de envío configurado (action vacío),
      // se guarda el nombre y se lleva a la página de confirmación.
      if (!form.getAttribute("action")) {
        e.preventDefault();
        try { sessionStorage.setItem("nombreContacto", form.nombre.value.trim()); } catch (_) {}
        location.href = "gracias.html";
      }
    });
  }
  const saludo = document.getElementById("saludo");
  if (saludo) {
    try { const n = sessionStorage.getItem("nombreContacto"); if (n) saludo.textContent = "¡Gracias por escribir, " + n.split(" ")[0] + "!"; } catch (_) {}
  }

  /* Aparición suave de elementos al hacer scroll */
  const obs = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
  }), { threshold: .12 }) : null;
  document.querySelectorAll(".reveal").forEach(el => obs ? obs.observe(el) : el.classList.add("visible"));
});
