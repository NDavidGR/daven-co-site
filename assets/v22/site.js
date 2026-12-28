"use strict";
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  body = document.body,
  pics = {
    "01": {
      name: "Exhibidor de piso",
      markup:
        '<div role="img" aria-label="Exhibidor de piso" class="pic studio" data-size="627 × 627" data-name="Exhibidor de piso" style="--position:0% 0%;--bg:#bca887"><div class="tile"></div></div>',
      ref: true,
    },
    "02": {
      name: "Exhibidor de acrílico",
      markup:
        '<div class="pic" style="--bg:#47494b" data-size="1400 × 1400" data-name="Exhibidor de acrílico"><img alt="Exhibidor de acrílico" src="assets/bento/02-counter-display-grafito.webp"><svg class="graphic" viewBox="0 0 1400 1400" aria-hidden="true"><defs><clipPath id="cardmask"><path d="M532 487L856 498L939 1038L614 1070Z"/></clipPath></defs><g clip-path="url(#cardmask)"><g transform="matrix(1,-.055,.148,1,545,526)"><image href="assets/logo-co.svg" x="25" y="45" width="251" height="48"/><g fill="#ff5c12" transform="translate(-133 162) scale(1.25 1.42)"><path id="angle" d="M0 0H65L203 138 65 276H0L138 138Z"/><use href="#angle" x="92"/><use href="#angle" x="184"/></g></g></g></svg></div>',
      ref: true,
    },
    "03": {
      name: "Stand de feria",
      markup:
        '<div role="img" aria-label="Stand de feria" class="pic studio" data-size="627 × 627" data-name="Stand de feria" style="--position:100% 0%;--bg:#356587"><div class="tile"></div></div>',
      ref: true,
    },
    "06": {
      name: "Aviso luminoso",
      markup:
        '<div role="img" aria-label="Aviso luminoso" class="pic studio" data-size="627 × 627" data-name="Aviso luminoso" style="--position:0% 100%;--bg:#9b4829"><div class="tile"></div></div>',
      ref: true,
    },
    10: {
      name: "Papelería corporativa",
      markup:
        '<div role="img" aria-label="Papelería corporativa" class="pic studio" data-size="627 × 627" data-name="Papelería corporativa" style="--position:100% 100%;--bg:#393633"><div class="tile"></div></div>',
      ref: true,
    },
    stand: {
      name: "PAVCO Wavin · Stand de feria",
      ref: false,
    },
    buho: {
      name: "Hábitat · Cerros orientales",
      ref: false,
    },
    colibri: {
      name: "Hábitat · Humedales",
      ref: false,
    },
    flota: {
      name: "Postobón · Flota",
      ref: false,
    },
    carro: {
      name: "Postobón · Carro móvil",
      ref: false,
    },
    chaqueta: {
      name: "plus+ · Chaqueta",
      ref: false,
    },
    camisas: {
      name: "plus+ · Camisas",
      ref: false,
    },
    kit: {
      name: "Kits corporativos",
      ref: true,
      details:
        "Combine libreta, esfero y termo en una caja de bienvenida o arme un kit para congresos con bolsa de tela, libreta y escarapela.",
    },
    termo: {
      name: "Termos y mugs",
      ref: true,
      details:
        "Elija el tipo de tapa, la capacidad y el acabado. Podemos preparar la marcación con su logo o el nombre de cada persona.",
    },
    agenda: {
      name: "Libretas y agendas",
      ref: true,
      details:
        "Personalice la cubierta y las páginas interiores. Puede incluir una hoja de bienvenida, el programa del evento o un calendario.",
    },
    bolsa: {
      name: "Bolsas de tela",
      ref: true,
      details:
        "Defina el tamaño según el contenido. Para ferias, tenga en cuenta las dimensiones de carpetas, catálogos y muestras.",
    },
    esfero: {
      name: "Esferos",
      ref: true,
      details:
        "Esferos para entregar en ferias o incluir en kits. La técnica de marcación depende del material y del área disponible.",
    },
    camiseta: {
      name: "Camisetas",
      ref: true,
      details:
        "Camisetas de cuello redondo para campañas y eventos. Defina las tallas, el color y la ubicación del estampado.",
    },
    gorra: {
      name: "Gorras",
      ref: true,
      details:
        "Gorras para equipos de trabajo y activaciones al aire libre. El logo puede ir en el frente o en un panel lateral.",
    },
    carga: {
      name: "Baterías portátiles",
      ref: true,
      details:
        "Para viajes y jornadas de trabajo fuera de la oficina. Indique la capacidad y los conectores que necesita para su equipo.",
    },
    polo: {
      name: "Camisetas tipo polo",
      ref: true,
      details:
        "Para ferias y equipos comerciales. Elija el color de la prenda, el acabado del cuello y la ubicación del bordado.",
    },
    chaquetaPop: {
      name: "Chaquetas",
      ref: true,
      details:
        "Para dotación y eventos al aire libre. Indique si necesita una chaqueta liviana o con forro, las tallas y dónde quiere el logo.",
    },
  };
function pressed(x, y) {
  x.setAttribute("aria-pressed", String(y));
}
const motion = matchMedia("(prefers-reduced-motion: reduce)");
function quiet(v) {
  body.classList.toggle("still", v);
  if (v) {
    auto(false);
    $(".top").classList.remove("lit");
  }
}

motion.addEventListener("change", (e) => quiet(e.matches));
function menu(show) {
  $(".head").classList.toggle("open", show);
  $(".mob").setAttribute("aria-expanded", show);
}
$(".mob").onclick = () => menu(!$(".head").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".mob")) menu(false);
});
// Reuse the product and project images already present in the document.
$$("main [data-zoom]").forEach((button) => {
  const keys = button.dataset.zoom.split(",");
  const images = button.querySelectorAll(".pic");
  images.forEach((item, i) => {
    pics[keys[i]].markup = item.outerHTML;
  });
});
let pos = 0,
  timer = 0,
  playing = false;
const ids = ["02", "kit", "01", "termo", "03", "gorra", "06", "10"],
  stage = $(".stage"),
  topArea = $(".top");
stage.innerHTML = ids
  .map(
    (k, i) => '<div class="shot" aria-hidden="true" data-key="' + k + '">' + pics[k].markup + "</div>",
  )
  .join("");
function slide(n) {
  pos = (n + ids.length) % ids.length;
  const k = ids[pos];
  $$(".shot").forEach((el, i) => {
    el.classList.toggle("on", i === pos);
    el.setAttribute("aria-hidden", String(i !== pos));
  });
  $("#piece").textContent = pics[k].name;
  $("#current").textContent = "0" + (pos + 1);
  $("#piece").classList.remove("in");
  void $("#piece").offsetWidth;
  $("#piece").classList.add("in");
  $$(".meter i").forEach((e, i) => e.classList.toggle("on", pos === i));
}
function auto(v) {
  clearInterval(timer);
  playing = v;
  pressed($("#play"), v);
  $("#play").setAttribute("aria-label", v ? "Pausar recorrido" : "Reproducir recorrido");
  $(".right").setAttribute("aria-live", v ? "off" : "polite");
  if (v)
    timer = setInterval(() => {
      if (!document.hidden && topArea.getBoundingClientRect().bottom > 100 && !$("dialog").open)
        slide(pos + 1);
    }, 4600);
}
function advance(d) {
  auto(false);
  slide(pos + d);
}
slide(0);
quiet(motion.matches);
$("#next").onclick = () => advance(1);
$("#prev").onclick = () => advance(-1);
$("#play").onclick = () => auto(!playing);
let touch = null;
$(".dark").addEventListener(
  "touchstart",
  (e) => {
    touch = e.touches.length === 1 ? e.touches[0] : null;
  },
  { passive: true },
);
$(".dark").addEventListener(
  "touchend",
  (e) => {
    if (!touch) return;
    let dx = e.changedTouches[0].clientX - touch.clientX,
      dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.5) advance(dx < 0 ? 1 : -1);
    touch = null;
  },
  { passive: true },
);
topArea.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || body.classList.contains("still") || motion.matches) return;
  const r = stage.getBoundingClientRect(),
    x = ((e.clientX - r.left) / r.width) * 100,
    y = ((e.clientY - r.top) / r.height) * 100;
  topArea.classList.toggle("lit", x > 15 && x < 90 && y > 15 && y < 90);
  stage.style.setProperty("--x", x + "%");
  stage.style.setProperty("--y", y + "%");
});
topArea.onpointerleave = () => topArea.classList.remove("lit");
$(".more").onclick = function () {
  const show = $(".extra").hidden;
  $(".extra").hidden = !show;
  this.setAttribute("aria-expanded", show);
  this.innerHTML = show
    ? "Ver menos ↑"
    : 'Ver los cuatro proyectos <svg class="icon down" aria-hidden="true"><use href="#arrow"/></svg>';
  if (!show) $("#proyectos").scrollIntoView();
};
let formats = [
  ["Punto de venta", "Exhibidores de piso, displays de mostrador y módulos móviles.", "01"],
  ["Ferias y eventos", "Stands, fondos para fotos y módulos para activaciones de marca.", "03"],
  ["Avisos y señalización", "Letras corpóreas, avisos luminosos y señalización de interiores.", "06"],
  ["Material de marca", "Carpetas, tarjetas, libretas y papelería corporativa.", "10"],
];
formats.forEach(([t, d, k], i) =>
  $("#choices").insertAdjacentHTML(
    "beforeend",
    '<button aria-controls="sample" class="choice"><span class="micro">0' +
      (i + 1) +
      "</span><span><b>" +
      t +
      '</b><span class="caption">' +
      d +
      '</span></span><svg class="icon next" aria-hidden="true"><use href="#arrow"/></svg></button>',
  ),
);
function choose(n) {
  const k = formats[n][2];
  $("#sample").innerHTML =
    '<button class="frame" aria-label="Ampliar ' +
    pics[k].name +
    '" data-zoom="' +
    k +
    '">' +
    pics[k].markup +
    '<span class="expand" aria-hidden="true"><svg class="icon up" aria-hidden="true"><use href="#arrow"/></svg></span></button>';

  $("#desc").textContent = pics[k].name;
  $$(".choice").forEach((el, i) => pressed(el, i === n));
}
$$(".choice").forEach((el, i) => (el.onclick = () => choose(i)));
choose(0);
let zooms = [],
  index = 0;
function show(d = 0) {
  index = (index + d + zooms.length) % zooms.length;
  const p = pics[zooms[index]];
  $(".viewer").innerHTML = p.markup;
  $("dialog p").textContent = (p.ref ? "Render de referencia · " : "Trayectoria del equipo · ") + p.name;
  $("#otro").hidden = zooms.length < 2;
  $("#quotePromo").hidden = !p.details;
  if (p.details) {
    const copy = document.createElement("small");
    copy.textContent = p.details;
    $("dialog p").appendChild(copy);
    $("#quotePromo").href =
      "mailto:david@daven.llc?subject=" +
      encodeURIComponent("Cotización · " + p.name) +
      "&body=" +
      encodeURIComponent(
        "Me interesa cotizar " +
          p.name.toLowerCase() +
          ".\n\nCantidad: \nMarcación: \nCiudad: \nFecha de entrega: ",
      );
  }
}
document.addEventListener("click", (e) => {
  let z = e.target.closest("[data-zoom]");
  if (z) {
    zooms = z.dataset.zoom.split(",");
    index = 0;
    auto(false);
    show();
    $("dialog").showModal();
  }
});
$("#otro").onclick = () => show(1);
$("#close").onclick = () => $("dialog").close();
$("dialog").onclick = (e) => {
  if (e.target === $("dialog")) $("dialog").close();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $(".head").classList.contains("open")) {
    menu(false);
    $(".mob").focus();
  }
  if (!["ArrowRight", "ArrowLeft"].includes(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
  let d = e.key === "ArrowRight" ? 1 : -1;
  if ($("dialog").open) {
    if (zooms.length > 1) show(d);
  } else if (topArea.getBoundingClientRect().bottom > 100) advance(d);
});

// Older digital cards and external links may still point to the previous section names.
function followLegacyLink() {
  const aliases = new Map([
    ["#trayectoria", "#proyectos"],
    ["#metodo", "#proceso"],
    ["#contacto", "#cotizar"],
    ["#contenido", "#inicio"],
  ]);
  const anchor = aliases.get(location.hash);
  if (anchor) $(anchor).scrollIntoView();
}
window.addEventListener("hashchange", followLegacyLink);
followLegacyLink();
