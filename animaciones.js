{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TXT = {
    es: { pausa: "Pausar movimiento", sigue: "Reanudar movimiento", copiar: "Copiar correo", copiado: "Correo copiado", hoy: "hoy", ant: "Anterior", sig: "Siguiente", cerrar: "Cerrar", cinta: "Galería de redes sociales", menu: "Menú" },
    en: { pausa: "Pause motion", sigue: "Resume motion", copiar: "Copy email", copiado: "Email copied", hoy: "today", ant: "Previous", sig: "Next", cerrar: "Close", cinta: "Social media gallery", menu: "Menu" }
  };
  let idioma = "es", pausado = quieto;

  /* ---------- Galerías ---------- */
  const obra = p => `<button type="button" class="obra" data-i="${PROYECTOS.indexOf(p)}"><span class="marco"><img src="img/${p.img}.jpg" alt="" loading="lazy"></span><span class="rot"><b></b><span></span></span></button>`;
  const grupo = g => PROYECTOS.filter(p => p.grupo === g);
  const pinta = (id, lista) => $(id).innerHTML = lista.map(obra).join("");
  pinta("#marcas", grupo("marca"));
  const redes = grupo("redes"), mitad = Math.ceil(redes.length / 2);
  pinta("#cinta1", redes.slice(0, mitad));
  pinta("#cinta2", redes.slice(mitad));
  pinta("#sitios", grupo("web"));
  pinta("#muro", grupo("impreso"));
  pinta("#piezas", grupo("cevimed"));

  /* ---------- Videos ---------- */
  if (VIDEOS.length) {
    $("#cine").innerHTML = VIDEOS.map((v, i) => `<button type="button" class="obra ${v.forma || "horizontal"}" data-v="${i}"><span class="marco">${v.portada ? `<img src="img/${v.portada}" alt="" loading="lazy">` : ""}<span class="play"></span></span><span class="rot"><b></b><span></span></span></button>`).join("");
  } else { $("#videos").remove(); $('nav a[href="#videos"]').remove(); }

  /* ---------- Mosaico de rombos del inicio ---------- */
  const enRombos = ["yakari", "marlly", "omega", "wow-detailers", "sangfit", "bermellon", "cnx", "capones", "optica", "tic-energy"];
  const reserva = ["copa-futbol", "sierra-verde", "barf", "joy-kindergarten", "cevimed-revista", "doux", "nexo-point", "menu-cafe"];
  const indice = n => PROYECTOS.findIndex(p => p.img === n);
  const celda = n => `<button type="button" data-i="${indice(n)}"><img src="img/mini/${n}.jpg" alt=""></button>`;
  const cola = [...enRombos];
  $("#rombos").innerHTML = `<div class="foto"><img src="img/diana-rombo.jpg" alt="Diana Mapura"></div>` +
    Array.from({ length: 12 }, (_, i) => i === 8 ? `<div class="hueco"></div>` : i === 3 ? `<div class="lleno"></div>` : celda(cola.shift())).join("");

  if (!quieto) {
    // Entrada: los rombos nacen desde la foto hacia afuera
    [...$("#rombos").children].forEach((c, i) => c.animate(
      [{ transform: "scale(.35) rotate(-45deg)", opacity: .2 }, { transform: "none", opacity: 1 }],
      { duration: 1100, delay: i ? 180 + i * 55 : 0, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
    $$("h1 span").forEach((s, i) => s.animate(
      [{ transform: "translateY(.35em)", clipPath: "inset(0 0 100% 0)" }, { transform: "none", clipPath: "inset(-10% -10% -25% -10%)" }],
      { duration: 1000, delay: 120 + i * 140, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));

    // Cada pocos segundos un rombo cambia de proyecto
    let turno = 0;
    setInterval(() => {
      if (pausado || document.hidden || scrollY > innerHeight) return;
      const celdas = $$("#rombos button"), b = celdas[(turno += 3) % celdas.length], n = reserva.shift();
      reserva.push(PROYECTOS[b.dataset.i].img);
      const nueva = new Image();
      nueva.alt = "";
      nueva.onload = () => {
        const vieja = b.querySelector("img");
        b.append(nueva);
        b.dataset.i = indice(n);
        nombres();
        nueva.animate([{ clipPath: "inset(50%)" }, { clipPath: "inset(0)" }], { duration: 900, easing: "cubic-bezier(.2,.8,.2,1)" }).onfinish = () => vieja.remove();
      };
      nueva.src = `img/mini/${n}.jpg`;
    }, 2200);

    // El mosaico sigue suavemente al mouse
    if (matchMedia("(hover: hover)").matches) {
      const r = $("#rombos");
      r.style.transition = "transform .9s cubic-bezier(.2,.8,.2,1)";
      $("#inicio").addEventListener("pointermove", e => {
        r.style.setProperty("--mx", (e.clientX / innerWidth - .5) * -34 + "px");
        r.style.setProperty("--my", (e.clientY / innerHeight - .5) * -34 + "px");
      });
    }
  }

  /* ---------- Idioma ---------- */
  $$("[data-en]").forEach(e => e.dataset.es = e.textContent);
  function nombres() {
    $$("[data-i], [data-v]").forEach(b => {
      const [t, d] = (b.dataset.v ? VIDEOS[b.dataset.v] : PROYECTOS[b.dataset.i])[idioma];
      const r = b.querySelector(".rot");
      if (r) { r.firstChild.textContent = t; r.lastChild.textContent = d; }
      b.setAttribute("aria-label", `${t}. ${d}`);
    });
  }
  function frase() {
    const f = $("#frase");
    f.innerHTML = f.dataset[idioma].split(" ").map(p => `<span>${p}</span>`).join(" ");
    leer();
  }
  function leer() {
    const f = $("#frase"), c = f.getBoundingClientRect(), s = [...f.children];
    const a = quieto ? 1 : (innerHeight * .85 - c.top) / (innerHeight * .45 + c.height * .5);
    s.forEach((e, i) => e.classList.toggle("on", a >= (i + 1) / s.length));
  }
  function trayectoria() {
    $("#linea").innerHTML = TRAYECTORIA.map(t => {
      const [a, z] = t.anios, fin = z === a ? "" : `<small>– ${z || TXT[idioma].hoy}</small>`;
      return `<li class="${t.logo ? "con" : ""}"><p class="anio">${a}${fin}</p><span class="nodo"${t.logo ? ` style="--f:${t.fondo}"` : ""}>${t.logo ? `<img src="logos/${t.logo}.png" alt="">` : ""}</span><div><h3>${idioma === "en" && t.empresaEn || t.empresa}</h3><b>${t[idioma][0]}</b><p>${t[idioma][1]}</p></div></li>`;
    }).join("");
    recorre();
  }
  // La línea se dibuja con el scroll y enciende cada rombo al pasar
  function recorre() {
    const c = $(".tiempo").getBoundingClientRect(), y = quieto ? c.height : Math.max(0, Math.min(c.height, innerHeight * .62 - c.top));
    $(".hilo").style.setProperty("--p", y / c.height);
    $(".hilo").style.setProperty("--y", y + "px");
    $$("#linea li").forEach(l => l.classList.toggle("on", l.offsetTop + l.offsetHeight / 2 <= y + 4));
  }
  function pon(l) {
    idioma = l;
    document.documentElement.lang = l;
    $$("[data-en]").forEach(e => { if (e.id !== "frase") e.textContent = e.dataset[l]; });
    const t = TXT[l];
    $("#pausa").textContent = pausado ? t.sigue : t.pausa;
    $("#copiar").textContent = t.copiar;
    $("#vant").ariaLabel = t.ant; $("#vsig").ariaLabel = t.sig; $("#vcerrar").ariaLabel = t.cerrar;
    $$(".cinta").forEach(c => c.ariaLabel = t.cinta);
    $("#idioma").ariaLabel = l === "es" ? "Switch to English" : "Cambiar a español";
    $("#abre").ariaLabel = t.menu;
    nombres(); frase(); trayectoria();
    try { localStorage.setItem("idioma", l); } catch {}
  }
  let guardado; try { guardado = localStorage.getItem("idioma"); } catch {}
  pon(guardado === "en" ? "en" : "es");
  $("#idioma").onclick = () => pon(idioma === "es" ? "en" : "es");

  /* ---------- Menú del celular ---------- */
  const menu = si => { $("#barra").classList.toggle("abierta", si); $("#abre").ariaExpanded = si; };
  $("#abre").onclick = () => menu(!$("#barra").classList.contains("abierta"));
  $("#menu").addEventListener("click", e => e.target.closest("a") && menu(false));
  addEventListener("keydown", e => e.key === "Escape" && menu(false));
  $("main").addEventListener("pointerdown", () => menu(false));

  /* ---------- Cintas de redes que avanzan solas ---------- */
  const cintas = $$(".cinta").map((el, i) => ({ el, dir: i ? -1 : 1, x: null, manual: 0, encima: false }));
  cintas.forEach(c => {
    const toca = () => c.manual = performance.now() + 2500;
    c.el.addEventListener("pointerenter", e => c.encima = e.pointerType === "mouse");
    c.el.addEventListener("pointerleave", () => c.encima = false);
    ["touchstart", "touchmove", "wheel", "keydown"].forEach(n => c.el.addEventListener(n, toca, { passive: true }));
  });
  let antes = 0;
  function avanza(t) {
    const dt = Math.min(t - antes, 50); antes = t;
    if (!pausado) for (const c of cintas) {
      const max = c.el.scrollWidth - c.el.clientWidth, r = c.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight || max < 1) continue;
      if (c.encima || t < c.manual || c.el.contains(document.activeElement)) { c.x = c.el.scrollLeft; continue; }
      if (c.x === null) c.x = c.dir < 0 ? max : 0;
      c.x += c.dir * dt * .035;
      if (c.x >= max) { c.x = max; c.dir = -1; }
      if (c.x <= 0) { c.x = 0; c.dir = 1; }
      c.el.scrollLeft = c.x;
    }
    requestAnimationFrame(avanza);
  }
  requestAnimationFrame(avanza);
  $("#pausa").onclick = () => { pausado = !pausado; $("#pausa").textContent = TXT[idioma][pausado ? "sigue" : "pausa"]; };

  /* ---------- Aparición en forma de rombo ---------- */
  if (!quieto && "IntersectionObserver" in window) {
    document.documentElement.classList.add("anima");
    const mira = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.remove("oculta"); e.target.classList.add("lista");
      mira.unobserve(e.target);
      setTimeout(() => e.target.classList.remove("lista"), 2000);
    }), { rootMargin: "0px 0px -8% 0px" });
    $$("#marcas .obra, #sitios .obra, #muro .obra, #piezas .obra").forEach((o, i) => {
      if (o.getBoundingClientRect().top < innerHeight) return;
      if (o.classList.contains("obra")) o.style.setProperty("--d", (i % 4) * .09 + "s");
      o.classList.add("oculta"); mira.observe(o);
    });
  }
  const alBajar = () => { leer(); recorre(); };
  addEventListener("scroll", alBajar, { passive: true });
  addEventListener("resize", alBajar);
  alBajar();

  /* ---------- Visor a pantalla completa ---------- */
  const visor = $("#visor"), caja = $("#vcaja"), vimg = $("#vimg");
  let lista = PROYECTOS, actual = 0;
  const muestra = i => {
    actual = (i + lista.length) % lista.length;
    const p = lista[actual], [t, d] = p[idioma];
    $("#vtitulo").textContent = t; $("#vtexto").textContent = d;
    if (lista === VIDEOS) return caja.replaceChildren(reproductor(p, t));
    caja.replaceChildren(vimg);
    vimg.src = `img/${p.img}.jpg`; vimg.alt = `${t}. ${d}`;
    if (!quieto) vimg.animate([{ clipPath: "polygon(50% 20%,80% 50%,50% 80%,20% 50%)" }, { clipPath: "polygon(50% -50%,150% 50%,50% 150%,-50% 50%)" }], { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)" });
  };
  function reproductor(v, titulo) {
    if (v.youtube) {
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0&playsinline=1`;
      f.title = titulo; f.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.className = v.forma || "horizontal";
      return f;
    }
    if (!v.archivo) {
      const m = document.createElement("p");
      m.textContent = idioma === "es" ? "Aquí se reproducirá tu video" : "Your video will play here";
      return m;
    }
    const e = document.createElement("video");
    e.controls = e.playsInline = e.autoplay = true;
    if (v.portada) e.poster = `img/${v.portada}`;
    e.src = `videos/${v.archivo}`;
    return e;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-i], [data-v]");
    if (!b) return;
    lista = b.dataset.v ? VIDEOS : PROYECTOS;
    muestra(+(b.dataset.v || b.dataset.i));
    visor.showModal();
  });
  $("#vant").onclick = () => muestra(actual - 1);
  $("#vsig").onclick = () => muestra(actual + 1);
  $("#vcerrar").onclick = () => visor.close();
  vimg.onclick = () => visor.close();
  visor.addEventListener("close", () => caja.replaceChildren(vimg)); // detiene el video al cerrar
  visor.addEventListener("keydown", e => {
    if (e.target.closest("video, iframe")) return;
    if (e.key === "ArrowLeft") muestra(actual - 1);
    if (e.key === "ArrowRight") muestra(actual + 1);
  });

  $("#copiar").onclick = async () => {
    const b = $("#copiar");
    try { await navigator.clipboard.writeText("dicatoma.design@gmail.com"); b.textContent = TXT[idioma].copiado; setTimeout(() => b.textContent = TXT[idioma].copiar, 2000); }
    catch { getSelection().selectAllChildren($(".correo")); }
  };
}
