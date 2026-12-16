const TEXTOS = {
  todas: "TODOS",
  agregar: "Agregar",
  sumar: "Sumar",
  agotado: "Agotado",
  sinResultados: "No encontramos productos con esa búsqueda.",
  categoriaVacia: (cat) => `Próximamente sumaremos productos en ${cat}.`,
  carritoVacio: "Tu carrito está vacío. ¡Agregá productos del catálogo!",
  minimoInicial: (min) => `Compra mínima: ${min} (agregá productos para empezar)`,
  minimoFaltante: (monto, min) => `Sumá ${monto} más para alcanzar el mínimo de ${min}`,
  minimoAlcanzado: (min) => `¡Mínimo de ${min} alcanzado! Ya podés enviar tu pedido`,
  ahorroBundle: (nombre, packs) => `${nombre} (${packs}x)`,
  copiado: "¡Copiado!",
  copiarOrden: "Copiar texto",
  saludoWsp: (tienda) => `¡Hola *${tienda}*! Te paso mi pedido desde tu tienda online:`,
  labelEntrega: "Entrega",
  labelNota: "Nota",
  labelDescuento: "Descuento promo",
  labelTotal: "TOTAL ESTIMADO"
};

let categoriaActiva = TEXTOS.todas;
let terminoBusqueda = "";
let ordenActivo = "destacados";
let carrito = {};
let slideActual = {};
let ultimoPedidoTexto = "";

const CLAVE_STORAGE = "mateluegoexisto_cart_es";

function formatearMoneda(valor) {
  return "$" + Math.round(valor).toLocaleString("es-AR");
}

function refrescarIconos() {
  if (window.lucide) window.lucide.createIcons();
}

function guardarCarrito() {
  try {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(carrito));
  } catch (_) {}
}

function cargarCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_STORAGE) || "{}");
    if (guardado && typeof guardado === "object") {
      carrito = guardado;
    }
  } catch (_) {
    carrito = {};
  }
}

function calcularTotalesCarrito() {
  let subtotal = 0;
  let totalUnidades = 0;
  const preciosElegiblesBundle = [];
  const promo = CONFIG_TIENDA.promoBundle;

  Object.entries(carrito).forEach(([id, qty]) => {
    const prod = PRODUCTOS.find((p) => p.id === id);
    if (!prod || qty <= 0) return;

    subtotal += prod.precio * qty;
    totalUnidades += qty;

    if (promo && promo.activa && prod.categoria === promo.categoria) {
      for (let i = 0; i < qty; i++) {
        preciosElegiblesBundle.push(prod.precio);
      }
    }
  });

  let descuento = 0;
  let packsAplicados = 0;

  if (promo && promo.activa && preciosElegiblesBundle.length >= promo.cantidadRequerida) {
    preciosElegiblesBundle.sort((a, b) => a - b);
    packsAplicados = Math.floor(preciosElegiblesBundle.length / promo.cantidadRequerida);

    for (let p = 0; p < packsAplicados; p++) {
      const inicio = p * promo.cantidadRequerida;
      const sumaGrupo = preciosElegiblesBundle
        .slice(inicio, inicio + promo.cantidadRequerida)
        .reduce((acc, val) => acc + val, 0);
      if (sumaGrupo > promo.precioPack) {
        descuento += sumaGrupo - promo.precioPack;
      }
    }
  }

  const total = Math.max(0, subtotal - descuento);
  return { subtotal, descuento, packsAplicados, total, totalUnidades };
}

function vaciarCarrito() {
  carrito = {};
  const inputNota = document.getElementById("input-nota");
  if (inputNota) inputNota.value = "";
  const postEnvioBox = document.getElementById("post-envio-box");
  if (postEnvioBox) postEnvioBox.classList.add("oculto");
  guardarCarrito();
  actualizarUI();
}

function cambiarCantidad(idProducto, delta) {
  const prod = PRODUCTOS.find((p) => p.id === idProducto);
  if (!prod || prod.agotado) return;

  const actual = carrito[idProducto] || 0;
  const siguiente = actual + delta;

  if (siguiente <= 0) {
    delete carrito[idProducto];
  } else {
    carrito[idProducto] = siguiente;
  }

  if (delta > 0) {
    const btnCarrito = document.getElementById("btn-abrir-carrito");
    btnCarrito.classList.remove("rebote");
    void btnCarrito.offsetWidth;
    btnCarrito.classList.add("rebote");
  }

  guardarCarrito();
  actualizarUI();
}

function obtenerImagenesProducto(prod) {
  if (Array.isArray(prod.imagenes) && prod.imagenes.length > 0) {
    return prod.imagenes;
  }
  return prod.imagen ? [prod.imagen] : [];
}

function cambiarImagenProducto(idProducto, delta) {
  const prod = PRODUCTOS.find((p) => p.id === idProducto);
  if (!prod) return;
  const fotos = obtenerImagenesProducto(prod);
  if (fotos.length <= 1) return;

  const actual = slideActual[idProducto] || 0;
  const siguiente = (actual + delta + fotos.length) % fotos.length;
  slideActual[idProducto] = siguiente;

  const imgEl = document.getElementById(`img-prod-${idProducto}`);
  const contadorEl = document.getElementById(`cnt-prod-${idProducto}`);
  if (imgEl) imgEl.src = fotos[siguiente];
  if (contadorEl) contadorEl.textContent = `${siguiente + 1}/${fotos.length}`;
}

function renderCategorias() {
  const categoriasConfig = Array.isArray(CONFIG_TIENDA.categorias) ? CONFIG_TIENDA.categorias : [];
  const categoriasUnicas = [TEXTOS.todas, ...new Set([...categoriasConfig, ...PRODUCTOS.map((p) => p.categoria)])];
  const contenedor = document.getElementById("filtros-categorias");

  contenedor.innerHTML = categoriasUnicas
    .map(
      (cat) => `
        <button type="button" class="filtro-btn ${cat === categoriaActiva ? "activo" : ""}" data-cat="${cat}">
          ${cat}
        </button>
      `
    )
    .join("");

  contenedor.querySelectorAll(".filtro-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      categoriaActiva = btn.dataset.cat;
      renderCategorias();
      renderProductos();
    });
  });
}

function renderProductos() {
  const grid = document.getElementById("grid-productos");
  const q = terminoBusqueda.trim().toLowerCase();
  const promo = CONFIG_TIENDA.promoBundle;

  const filtrados = PRODUCTOS.filter((prod) => {
    const coincideCat = categoriaActiva === TEXTOS.todas || prod.categoria === categoriaActiva;
    const coincideTexto =
      !q ||
      prod.nombre.toLowerCase().includes(q) ||
      prod.descripcion.toLowerCase().includes(q) ||
      prod.categoria.toLowerCase().includes(q);
    return coincideCat && coincideTexto;
  });

  if (ordenActivo === "precio-asc") {
    filtrados.sort((a, b) => a.precio - b.precio);
  } else if (ordenActivo === "precio-desc") {
    filtrados.sort((a, b) => b.precio - a.precio);
  }

  if (filtrados.length === 0) {
    const mensajeVacio =
      !q && categoriaActiva !== TEXTOS.todas
        ? TEXTOS.categoriaVacia(categoriaActiva)
        : TEXTOS.sinResultados;
    grid.innerHTML = `<div class="sin-resultados">${mensajeVacio}</div>`;
    return;
  }

  grid.innerHTML = filtrados
    .map((prod) => {
      const enCarrito = carrito[prod.id] || 0;
      const esPromo = promo && promo.activa && prod.categoria === promo.categoria && !prod.agotado;
      const esOferta = prod.etiqueta && /oferta|promo|%|descuento/i.test(prod.etiqueta);
      const fotos = obtenerImagenesProducto(prod);
      const idxFoto = (slideActual[prod.id] || 0) % Math.max(1, fotos.length);
      const fotoActiva = fotos[idxFoto] || prod.imagen;

      return `
        <article class="card ${prod.agotado ? "sin-stock" : ""}">
          <div class="card-img-wrap">
            ${
              esPromo
                ? `<span class="tag-promo"><i data-lucide="tag" class="icon-xs"></i> ${promo.etiquetaDescuento}</span>`
                : ""
            }
            ${
              prod.agotado
                ? `<span class="tag-estado agotado">${TEXTOS.agotado}</span>`
                : prod.etiqueta
                ? `<span class="tag-estado ${esOferta ? "oferta" : "nuevo"}">${prod.etiqueta}</span>`
                : ""
            }
            <img id="img-prod-${prod.id}" src="${fotoActiva}" alt="${prod.nombre}" loading="lazy" />
            ${
              fotos.length > 1
                ? `
                  <button type="button" class="card-img-nav prev" onclick="cambiarImagenProducto('${prod.id}', -1)" aria-label="Foto anterior">
                    <i data-lucide="chevron-left" class="icon-xs"></i>
                  </button>
                  <button type="button" class="card-img-nav next" onclick="cambiarImagenProducto('${prod.id}', 1)" aria-label="Foto siguiente">
                    <i data-lucide="chevron-right" class="icon-xs"></i>
                  </button>
                  <span id="cnt-prod-${prod.id}" class="card-img-contador">${idxFoto + 1}/${fotos.length}</span>
                `
                : ""
            }
          </div>
          <div class="card-body">
            <span class="card-cat">${prod.categoria}</span>
            <h3 class="card-titulo">${prod.nombre}</h3>
            <p class="card-desc">${prod.descripcion}</p>
            <div class="card-footer">
              <span class="card-precio">${formatearMoneda(prod.precio)}</span>
              ${
                prod.agotado
                  ? `<button type="button" class="btn-agregar" disabled>${TEXTOS.agotado}</button>`
                  : enCarrito > 0
                  ? `
                    <div class="stepper-card">
                      <button type="button" onclick="cambiarCantidad('${prod.id}', -1)" aria-label="Restar">
                        <i data-lucide="minus" class="icon-xs"></i>
                      </button>
                      <span>${enCarrito}</span>
                      <button type="button" onclick="cambiarCantidad('${prod.id}', 1)" aria-label="Sumar">
                        <i data-lucide="plus" class="icon-xs"></i>
                      </button>
                    </div>
                  `
                  : `
                    <button type="button" class="btn-agregar" onclick="cambiarCantidad('${prod.id}', 1)">
                      <i data-lucide="plus" class="icon-xs"></i>
                      <span>${TEXTOS.agregar}</span>
                    </button>
                  `
              }
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  refrescarIconos();
}

function renderSugerencias(totalActual, minimo) {
  const box = document.getElementById("sugerencias-box");
  const lista = document.getElementById("lista-sugerencias");

  if (totalActual <= 0 || totalActual >= minimo) {
    box.classList.add("oculto");
    return;
  }

  const candidatos = PRODUCTOS.filter((p) => !p.agotado && !(carrito[p.id] > 0)).slice(0, 2);
  if (candidatos.length === 0) {
    box.classList.add("oculto");
    return;
  }

  box.classList.remove("oculto");
  lista.innerHTML = candidatos
    .map(
      (prod) => `
        <div class="sug-item">
          <div class="sug-item-izq">
            <img src="${prod.imagen}" alt="${prod.nombre}" />
            <div>
              <div class="sug-nombre">${prod.nombre}</div>
              <div class="sug-precio">${formatearMoneda(prod.precio)}</div>
            </div>
          </div>
          <button type="button" class="btn-sug-sumar" onclick="cambiarCantidad('${prod.id}', 1)">
            <i data-lucide="plus" class="icon-xs"></i>
            <span>${TEXTOS.sumar}</span>
          </button>
        </div>
      `
    )
    .join("");
}

function actualizarUI() {
  renderProductos();

  const { subtotal, descuento, packsAplicados, total, totalUnidades } = calcularTotalesCarrito();
  document.getElementById("badge-carrito").textContent = totalUnidades;

  const btnVaciar = document.getElementById("btn-vaciar-carrito");
  if (btnVaciar) btnVaciar.classList.toggle("oculto", totalUnidades === 0);

  const minimo = CONFIG_TIENDA.minimoCompra || 0;
  const progresoBox = document.querySelector(".progreso-box");
  const textoMin = document.getElementById("texto-minimo");
  const btnEnviar = document.getElementById("btn-enviar-wsp");

  if (minimo <= 0) {
    if (progresoBox) progresoBox.classList.add("oculto");
    btnEnviar.disabled = totalUnidades === 0;
  } else {
    if (progresoBox) progresoBox.classList.remove("oculto");
    const pct = Math.min(100, (total / minimo) * 100);
    document.getElementById("barra-relleno").style.width = `${pct}%`;

    if (totalUnidades === 0) {
      textoMin.textContent = TEXTOS.minimoInicial(formatearMoneda(minimo));
      textoMin.classList.remove("cumplido");
      btnEnviar.disabled = true;
    } else if (total >= minimo) {
      textoMin.textContent = TEXTOS.minimoAlcanzado(formatearMoneda(minimo));
      textoMin.classList.add("cumplido");
      btnEnviar.disabled = false;
    } else {
      const faltante = minimo - total;
      textoMin.textContent = TEXTOS.minimoFaltante(formatearMoneda(faltante), formatearMoneda(minimo));
      textoMin.classList.remove("cumplido");
      btnEnviar.disabled = true;
    }
  }

  const lista = document.getElementById("lista-carrito");
  if (totalUnidades === 0) {
    lista.innerHTML = `<p class="carrito-vacio">${TEXTOS.carritoVacio}</p>`;
  } else {
    lista.innerHTML = Object.entries(carrito)
      .map(([id, qty]) => {
        const prod = PRODUCTOS.find((p) => p.id === id);
        if (!prod) return "";
        return `
          <div class="item-carrito">
            <img src="${prod.imagen}" alt="${prod.nombre}" />
            <div class="item-info">
              <div class="item-nombre">${prod.nombre}</div>
              <div class="item-precio">${formatearMoneda(prod.precio)} c/u</div>
            </div>
            <div class="item-controles">
              <button type="button" class="btn-qty" onclick="cambiarCantidad('${prod.id}', -1)" aria-label="Restar">
                <i data-lucide="minus" class="icon-xs"></i>
              </button>
              <span>${qty}</span>
              <button type="button" class="btn-qty" onclick="cambiarCantidad('${prod.id}', 1)" aria-label="Sumar">
                <i data-lucide="plus" class="icon-xs"></i>
              </button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  renderSugerencias(total, minimo);

  document.getElementById("monto-subtotal").textContent = formatearMoneda(subtotal);
  document.getElementById("monto-total").textContent = formatearMoneda(total);

  const filaDesc = document.getElementById("fila-descuento");
  if (descuento > 0) {
    filaDesc.classList.remove("oculto");
    document.getElementById("label-descuento").textContent = TEXTOS.ahorroBundle(
      CONFIG_TIENDA.promoBundle.etiquetaDescuento,
      packsAplicados
    );
    document.getElementById("monto-descuento").textContent = `-${formatearMoneda(descuento)}`;
  } else {
    filaDesc.classList.add("oculto");
  }

  refrescarIconos();
}

function abrirDrawerCarrito() {
  document.getElementById("overlay-carrito").classList.remove("oculto");
  document.getElementById("carrito-drawer").classList.add("abierto");
}

function cerrarDrawerCarrito() {
  document.getElementById("overlay-carrito").classList.add("oculto");
  document.getElementById("carrito-drawer").classList.remove("abierto");
}

function generarPedidoPreview() {
  const { subtotal, descuento, total } = calcularTotalesCarrito();
  const entrega = document.getElementById("select-entrega").value;
  const nota = document.getElementById("input-nota").value.trim();

  const lineas = [];
  lineas.push(TEXTOS.saludoWsp(CONFIG_TIENDA.nombre));
  lineas.push("");

  Object.entries(carrito).forEach(([id, qty]) => {
    const prod = PRODUCTOS.find((p) => p.id === id);
    if (!prod) return;
    lineas.push(`• ${qty}x ${prod.nombre} (${formatearMoneda(prod.precio * qty)})`);
  });

  lineas.push("");
  if (descuento > 0) {
    lineas.push(`Subtotal: ${formatearMoneda(subtotal)}`);
    lineas.push(`${TEXTOS.labelDescuento}: -${formatearMoneda(descuento)}`);
  }
  lineas.push(`*${TEXTOS.labelTotal}: ${formatearMoneda(total)}*`);
  lineas.push(`*${TEXTOS.labelEntrega}:* ${entrega}`);
  if (nota) {
    lineas.push(`*${TEXTOS.labelNota}:* ${nota}`);
  }

  ultimoPedidoTexto = lineas.join("\n");
  document.getElementById("texto-preview-wsp").textContent = ultimoPedidoTexto;
  document.getElementById("link-abrir-wsp").href =
    `https://wa.me/${CONFIG_TIENDA.whatsapp}?text=${encodeURIComponent(ultimoPedidoTexto)}`;

  const postEnvioBox = document.getElementById("post-envio-box");
  if (postEnvioBox) postEnvioBox.classList.add("oculto");

  document.getElementById("modal-preview").classList.remove("oculto");
  refrescarIconos();
}

document.addEventListener("DOMContentLoaded", () => {
  const esDemo = Boolean(CONFIG_TIENDA.esDemo);
  const bannerDemo = document.getElementById("banner-demo");
  const footerDemoCredit = document.getElementById("footer-demo-credit");
  const footerBajada = document.getElementById("footer-bajada");

  if (bannerDemo) bannerDemo.classList.toggle("oculto", !esDemo);
  if (footerDemoCredit) footerDemoCredit.classList.toggle("oculto", !esDemo);
  if (footerBajada) footerBajada.textContent = esDemo ? "Demo Tienda Merch" : "Tienda online";

  document.getElementById("tienda-nombre").textContent = CONFIG_TIENDA.nombre;
  document.getElementById("footer-nombre").textContent = CONFIG_TIENDA.nombre;
  document.getElementById("tienda-sub").textContent = `${CONFIG_TIENDA.ubicacion} • ${CONFIG_TIENDA.horario}`;

  const tiendaFrase = document.getElementById("tienda-frase");
  if (tiendaFrase) {
    if (CONFIG_TIENDA.fraseDestacada) {
      tiendaFrase.textContent = CONFIG_TIENDA.fraseDestacada;
      tiendaFrase.classList.remove("oculto");
    } else {
      tiendaFrase.classList.add("oculto");
    }
  }

  const barraPromo = document.getElementById("barra-promo");
  if (CONFIG_TIENDA.textoPromo) {
    document.getElementById("texto-promo").textContent = CONFIG_TIENDA.textoPromo;
    if (barraPromo) barraPromo.classList.remove("oculto");
  } else if (barraPromo) {
    barraPromo.classList.add("oculto");
  }

  document.getElementById("tienda-avatar").src = CONFIG_TIENDA.avatar;

  if (CONFIG_TIENDA.avatar && CONFIG_TIENDA.avatar.startsWith("data:image/svg+xml") && document.getElementById("favicon-tienda")) {
    document.getElementById("favicon-tienda").href = CONFIG_TIENDA.avatar;
  }

  const footerIg = document.getElementById("footer-instagram");
  const footerIgHandle = document.getElementById("footer-ig-handle");
  if (footerIg && footerIgHandle) {
    const handleLimpio = (CONFIG_TIENDA.instagram || "").replace(/^@+/, "").trim();
    if (handleLimpio) {
      footerIg.href = `https://instagram.com/${handleLimpio}`;
      footerIgHandle.textContent = `@${handleLimpio}`;
      footerIg.classList.remove("oculto");
    } else {
      footerIg.classList.add("oculto");
    }
  }

  document.querySelectorAll(".link-portfolio").forEach((el) => {
    const ancla = el.dataset.ancla || "";
    el.href = `${CONFIG_TIENDA.urlPortfolio}${ancla}`;
  });

  const selectEntrega = document.getElementById("select-entrega");
  selectEntrega.innerHTML = CONFIG_TIENDA.opcionesEntrega
    .map((op) => `<option value="${op}">${op}</option>`)
    .join("");

  document.getElementById("select-orden").addEventListener("change", (e) => {
    ordenActivo = e.target.value;
    renderProductos();
  });

  document.getElementById("input-busqueda").addEventListener("input", (e) => {
    terminoBusqueda = e.target.value;
    renderProductos();
  });

  document.getElementById("btn-abrir-carrito").addEventListener("click", abrirDrawerCarrito);
  document.getElementById("btn-cerrar-carrito").addEventListener("click", cerrarDrawerCarrito);
  document.getElementById("btn-vaciar-carrito").addEventListener("click", vaciarCarrito);
  document.getElementById("overlay-carrito").addEventListener("click", cerrarDrawerCarrito);

  document.getElementById("btn-enviar-wsp").addEventListener("click", generarPedidoPreview);

  const modalPreview = document.getElementById("modal-preview");
  document.getElementById("btn-cerrar-modal").addEventListener("click", () => modalPreview.classList.add("oculto"));
  modalPreview.addEventListener("click", (e) => {
    if (e.target === modalPreview) modalPreview.classList.add("oculto");
  });

  document.getElementById("link-abrir-wsp").addEventListener("click", () => {
    const postEnvioBox = document.getElementById("post-envio-box");
    if (postEnvioBox) postEnvioBox.classList.remove("oculto");
    refrescarIconos();
  });

  document.getElementById("btn-confirmar-vaciado").addEventListener("click", () => {
    vaciarCarrito();
    modalPreview.classList.add("oculto");
    cerrarDrawerCarrito();
  });

  document.getElementById("btn-copiar-pedido").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    await navigator.clipboard.writeText(ultimoPedidoTexto);
    btn.innerHTML = `<i data-lucide="check" class="icon-xs"></i><span>${TEXTOS.copiado}</span>`;
    refrescarIconos();
    setTimeout(() => {
      btn.innerHTML = `<i data-lucide="copy" class="icon-xs"></i><span>${TEXTOS.copiarOrden}</span>`;
      refrescarIconos();
    }, 2000);
  });

  cargarCarrito();
  renderCategorias();
  actualizarUI();
  refrescarIconos();
});
