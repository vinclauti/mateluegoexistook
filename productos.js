// Ilustraciones vectoriales en SVG puro (reemplazar por fotos reales en /img cuando tengas producto físico)
const ILUSTRACIONES_SVG = {
  logo: `
    <path d="M300 185 C255 185 225 220 225 268 C225 325 272 365 300 375 C328 365 375 325 375 268 C375 220 345 185 300 185 Z" fill="#fb7185"/>
    <path d="M300 185 C280 165 250 172 245 192 C265 196 285 195 300 185 Z" fill="#34d399"/>
    <path d="M300 185 C320 165 350 172 355 192 C335 196 315 195 300 185 Z" fill="#10b981"/>
    <path d="M300 188 L292 162 L308 162 Z" fill="#059669"/>
    <circle cx="272" cy="245" r="4" fill="#ffe4e6"/>
    <circle cx="328" cy="245" r="4" fill="#ffe4e6"/>
    <circle cx="300" cy="235" r="4" fill="#ffe4e6"/>
    <circle cx="282" cy="312" r="4" fill="#ffe4e6"/>
    <circle cx="318" cy="312" r="4" fill="#ffe4e6"/>
    <circle cx="278" cy="275" r="7" fill="#2d1f3d"/>
    <circle cx="322" cy="275" r="7" fill="#2d1f3d"/>
    <circle cx="276" cy="273" r="2.5" fill="#ffffff"/>
    <circle cx="320" cy="273" r="2.5" fill="#ffffff"/>
    <path d="M293 283 Q300 291 307 283" fill="none" stroke="#2d1f3d" stroke-width="4" stroke-linecap="round"/>
  `,
  gatito: `
    <polygon points="225,235 240,170 282,208" fill="#ffffff" stroke="#2d1f3d" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="375,235 360,170 318,208" fill="#ffffff" stroke="#2d1f3d" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="236,225 246,184 272,208" fill="#fda4af"/>
    <polygon points="364,225 354,184 328,208" fill="#fda4af"/>
    <ellipse cx="300" cy="272" rx="84" ry="70" fill="#ffffff" stroke="#2d1f3d" stroke-width="6"/>
    <circle cx="268" cy="268" r="8" fill="#2d1f3d"/>
    <circle cx="332" cy="268" r="8" fill="#2d1f3d"/>
    <circle cx="265" cy="265" r="3" fill="#ffffff"/>
    <circle cx="329" cy="265" r="3" fill="#ffffff"/>
    <ellipse cx="252" cy="284" rx="11" ry="6" fill="#fda4af" opacity="0.7"/>
    <ellipse cx="348" cy="284" rx="11" ry="6" fill="#fda4af" opacity="0.7"/>
    <path d="M288 282 Q294 290 300 282 Q306 290 312 282" fill="none" stroke="#2d1f3d" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M300 185 C288 185 280 196 280 208 C280 222 292 232 300 235 C308 232 320 222 320 208 C320 196 312 185 300 185 Z" fill="#fb7185" stroke="#2d1f3d" stroke-width="4"/>
    <path d="M288 188 Q300 196 312 188" fill="none" stroke="#10b981" stroke-width="5" stroke-linecap="round"/>
  `,
  ranita: `
    <circle cx="255" cy="212" r="28" fill="#86efac" stroke="#2d1f3d" stroke-width="6"/>
    <circle cx="345" cy="212" r="28" fill="#86efac" stroke="#2d1f3d" stroke-width="6"/>
    <ellipse cx="300" cy="276" rx="86" ry="66" fill="#86efac" stroke="#2d1f3d" stroke-width="6"/>
    <circle cx="255" cy="212" r="11" fill="#2d1f3d"/>
    <circle cx="345" cy="212" r="11" fill="#2d1f3d"/>
    <circle cx="251" cy="208" r="4" fill="#ffffff"/>
    <circle cx="341" cy="208" r="4" fill="#ffffff"/>
    <ellipse cx="248" cy="272" rx="12" ry="7" fill="#f472b6" opacity="0.65"/>
    <ellipse cx="352" cy="272" rx="12" ry="7" fill="#f472b6" opacity="0.65"/>
    <path d="M280 274 Q300 292 320 274" fill="none" stroke="#2d1f3d" stroke-width="5" stroke-linecap="round"/>
    <rect x="278" y="294" width="44" height="52" rx="8" fill="#fef3c7" stroke="#2d1f3d" stroke-width="4"/>
    <line x1="306" y1="274" x2="316" y2="305" stroke="#ec4899" stroke-width="6" stroke-linecap="round"/>
    <circle cx="290" cy="334" r="4" fill="#2d1f3d"/>
    <circle cx="302" cy="336" r="4" fill="#2d1f3d"/>
    <circle cx="312" cy="332" r="4" fill="#2d1f3d"/>
  `,
  fantasma: `
    <path d="M225 275 C225 215 258 180 300 180 C342 180 375 215 375 275 L375 342 C362 330 348 345 336 342 C324 338 312 328 300 342 C288 328 276 338 264 342 C252 345 238 330 225 342 Z" fill="#ffffff" stroke="#6366f1" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="276" cy="256" r="8" fill="#2d1f3d"/>
    <circle cx="324" cy="256" r="8" fill="#2d1f3d"/>
    <circle cx="273" cy="253" r="3" fill="#ffffff"/>
    <circle cx="321" cy="253" r="3" fill="#ffffff"/>
    <ellipse cx="260" cy="272" rx="10" ry="5" fill="#c4b5fd"/>
    <ellipse cx="340" cy="272" rx="10" ry="5" fill="#c4b5fd"/>
    <circle cx="300" cy="274" r="7" fill="#fb7185"/>
    <path d="M202 210 L207 222 L219 227 L207 232 L202 244 L197 232 L185 227 L197 222 Z" fill="#818cf8"/>
    <path d="M394 285 L398 294 L407 298 L398 302 L394 311 L390 302 L381 298 L390 294 Z" fill="#c084fc"/>
  `,
  zorro: `
    <polygon points="222,238 234,168 282,206" fill="#fb923c" stroke="#2d1f3d" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="378,238 366,168 318,206" fill="#fb923c" stroke="#2d1f3d" stroke-width="6" stroke-linejoin="round"/>
    <ellipse cx="300" cy="272" rx="86" ry="68" fill="#fb923c" stroke="#2d1f3d" stroke-width="6"/>
    <path d="M216 276 Q255 262 300 292 Q345 262 384 276 Q372 338 300 340 Q228 338 216 276 Z" fill="#fff7ed"/>
    <circle cx="268" cy="262" r="8" fill="#2d1f3d"/>
    <circle cx="332" cy="262" r="8" fill="#2d1f3d"/>
    <ellipse cx="300" cy="286" rx="10" ry="7" fill="#2d1f3d"/>
    <path d="M290 298 Q300 306 310 298" fill="none" stroke="#2d1f3d" stroke-width="4" stroke-linecap="round"/>
  `,
  conejito: `
    <ellipse cx="268" cy="182" rx="20" ry="56" transform="rotate(-10 268 182)" fill="#ffffff" stroke="#2d1f3d" stroke-width="6"/>
    <ellipse cx="332" cy="182" rx="20" ry="56" transform="rotate(10 332 182)" fill="#ffffff" stroke="#2d1f3d" stroke-width="6"/>
    <ellipse cx="268" cy="185" rx="9" ry="38" transform="rotate(-10 268 185)" fill="#fbcfe8"/>
    <ellipse cx="332" cy="185" rx="9" ry="38" transform="rotate(10 332 185)" fill="#fbcfe8"/>
    <ellipse cx="300" cy="278" rx="82" ry="66" fill="#ffffff" stroke="#2d1f3d" stroke-width="6"/>
    <circle cx="270" cy="270" r="7.5" fill="#2d1f3d"/>
    <circle cx="330" cy="270" r="7.5" fill="#2d1f3d"/>
    <ellipse cx="252" cy="285" rx="11" ry="6" fill="#f9a8d4" opacity="0.75"/>
    <ellipse cx="348" cy="285" rx="11" ry="6" fill="#f9a8d4" opacity="0.75"/>
    <path d="M292 284 L300 290 L308 284" fill="none" stroke="#2d1f3d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  `,
  invernadero: `
    <rect x="225" y="175" width="150" height="190" rx="14" fill="#ffffff" stroke="#2d1f3d" stroke-width="6"/>
    <rect x="242" y="192" width="116" height="156" rx="8" fill="#ecfdf5"/>
    <polygon points="268,318 332,318 322,348 278,348" fill="#f59e0b" stroke="#2d1f3d" stroke-width="4" stroke-linejoin="round"/>
    <path d="M300 318 L300 245" stroke="#059669" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="276" cy="278" rx="24" ry="13" transform="rotate(-28 276 278)" fill="#34d399" stroke="#2d1f3d" stroke-width="4"/>
    <ellipse cx="324" cy="264" rx="24" ry="13" transform="rotate(28 324 264)" fill="#10b981" stroke="#2d1f3d" stroke-width="4"/>
    <circle cx="300" cy="232" r="18" fill="#6ee7b7" stroke="#2d1f3d" stroke-width="4"/>
    <circle cx="334" cy="215" r="10" fill="#fde047"/>
  `,
  cafe: `
    <rect x="225" y="175" width="150" height="190" rx="14" fill="#1e1b4b" stroke="#2d1f3d" stroke-width="6"/>
    <path d="M312 204 A34 34 0 1 0 342 252 A26 26 0 1 1 312 204 Z" fill="#fde047"/>
    <circle cx="262" cy="216" r="3" fill="#ffffff"/>
    <circle cx="275" cy="242" r="2.5" fill="#c4b5fd"/>
    <path d="M262 288 L338 288 L330 336 C328 344 320 348 310 348 L290 348 C280 348 272 344 270 336 Z" fill="#ffffff"/>
    <path d="M336 298 C354 298 354 326 333 326" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
    <path d="M286 276 Q282 266 288 258" fill="none" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round"/>
    <path d="M306 276 Q302 266 308 258" fill="none" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round"/>
  `,
  pocion: `
    <circle cx="300" cy="176" r="14" fill="none" stroke="#eab308" stroke-width="5"/>
    <rect x="284" y="188" width="32" height="18" rx="4" fill="#d97706" stroke="#2d1f3d" stroke-width="4"/>
    <rect x="278" y="204" width="44" height="14" rx="6" fill="#ffffff" stroke="#2d1f3d" stroke-width="4"/>
    <circle cx="300" cy="282" r="68" fill="#f5d0fe" stroke="#2d1f3d" stroke-width="6"/>
    <path d="M236 286 A64 64 0 0 0 364 286 Q332 272 300 286 Q268 300 236 286 Z" fill="#e879f9"/>
    <path d="M300 256 L306 272 L322 278 L306 284 L300 300 L294 284 L278 278 L294 272 Z" fill="#fef08a"/>
  `,
  ballena: `
    <path d="M215 282 C215 232 256 205 308 205 C354 205 385 235 385 278 C385 314 354 334 306 334 L245 334 C225 334 215 312 215 282 Z" fill="#7dd3fc" stroke="#2d1f3d" stroke-width="6"/>
    <path d="M218 294 Q295 286 382 294 C374 322 346 334 306 334 L245 334 C228 334 220 318 218 294 Z" fill="#f0f9ff"/>
    <path d="M215 282 L186 254 L194 284 L182 310 Z" fill="#38bdf8" stroke="#2d1f3d" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="344" cy="272" r="7" fill="#2d1f3d"/>
    <path d="M302 204 Q292 176 276 182" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
    <path d="M308 204 Q318 176 334 182" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
  `
};

function escaparXML(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function crearMuestraMerchSVG(bg1, bg2, acento, claveIlustracion, textoBadge) {
  const dibujo = ILUSTRACIONES_SVG[claveIlustracion] || ILUSTRACIONES_SVG.logo;
  const badgeSeguro = escaparXML(textoBadge);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="600" height="600" fill="url(#g)"/>
    <circle cx="300" cy="270" r="154" fill="#ffffff" fill-opacity="0.78"/>
    <circle cx="300" cy="270" r="122" fill="${acento}" fill-opacity="0.18"/>
    ${dibujo}
    <rect x="145" y="485" width="310" height="40" rx="20" fill="rgba(45, 31, 61, 0.88)"/>
    <text x="300" y="510" font-family="sans-serif" font-size="15" font-weight="bold" fill="#ffffff" text-anchor="middle">${badgeSeguro}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const CONFIG_TIENDA = {
  idioma: "es",
  nombre: "Mochi & Ink Studio",
  bio: "Stickers de vinilo troquelados, llaveros acrílicos y prints ilustrados en papel de alto gramaje. Envíos a todo el país y puntos de retiro.",
  ubicacion: "CABA & Envíos a todo el país",
  horario: "Despachos martes y viernes",
  textoPromo: "Promo combinable: ¡Llevá 5 stickers por $3.000! (Ahorrás $2.000 automáticamente en el carrito)",
  minimoCompra: 10000,
  whatsapp: "5491100000000", // Reemplazá por tu número real
  instagram: "vkartes",
  urlPortfolio: "https://vkartes.com",
  avatar: crearMuestraMerchSVG("#ffd6e7", "#e9d5ff", "#ec4899", "logo", "MOCHI & INK"),
  promoBundle: {
    activa: true,
    categoria: "Stickers",
    cantidadRequerida: 5,
    precioPack: 3000,
    etiquetaDescuento: "Promo 5x$3.000"
  },
  opcionesEntrega: [
    "Envío por Correo Argentino a domicilio",
    "Retiro en punto de encuentro / Feria (Sin cargo)",
    "Moto mensajería CABA / GBA"
  ]
};

const PRODUCTOS = [
  {
    id: "stk-gatito-frutilla",
    nombre: "Sticker Gatito Mochi Frutilla",
    categoria: "Stickers",
    precio: 1000,
    etiqueta: "Nuevo",
    agotado: false,
    descripcion: "Sticker de vinilo matte resistente al agua (6 cm). Entra en la promo combinable 5x$3.000.",
    imagen: crearMuestraMerchSVG("#ffe4e6", "#fce7f3", "#fb7185", "gatito", "VINILO MATTE 6CM")
  },
  {
    id: "stk-ranita-matcha",
    nombre: "Sticker Ranita Matcha Boba",
    categoria: "Stickers",
    precio: 1000,
    etiqueta: "Más vendido",
    agotado: false,
    descripcion: "Vinilo laminado UV apto para termos, notebooks y fundas. Combinable con cualquier otro sticker.",
    imagen: crearMuestraMerchSVG("#dcfce7", "#fef9c3", "#22c55e", "ranita", "VINILO MATTE 6CM")
  },
  {
    id: "stk-fantasma-holo",
    nombre: "Sticker Fantasmita Holográfico",
    categoria: "Stickers",
    precio: 1000,
    etiqueta: "",
    agotado: false,
    descripcion: "Terminación tornasolada que brilla con la luz. También participa en el combo 5x$3.000.",
    imagen: crearMuestraMerchSVG("#e0e7ff", "#f3e8ff", "#818cf8", "fantasma", "VINILO HOLO")
  },
  {
    id: "stk-zorro-ramen",
    nombre: "Sticker Zorro Ramen Nocturno",
    categoria: "Stickers",
    precio: 1000,
    etiqueta: "Últimos",
    agotado: false,
    descripcion: "Vinilo brillante troquelado de 6 cm. Sumá 5 stickers cualquiera y pagá $3.000.",
    imagen: crearMuestraMerchSVG("#ffedd5", "#fee2e2", "#f97316", "zorro", "VINILO GLOSS 6CM")
  },
  {
    id: "stk-conejito-sakura",
    nombre: "Sticker Conejito Taiyaki",
    categoria: "Stickers",
    precio: 1000,
    etiqueta: "",
    agotado: false,
    descripcion: "Sticker pastel de vinilo impermeable. Combinable en la promo 5x$3.000.",
    imagen: crearMuestraMerchSVG("#fce7f3", "#fae8ff", "#e879f9", "conejito", "VINILO MATTE 6CM")
  },
  {
    id: "prt-invernadero",
    nombre: "Print Invernadero Soleado (A5)",
    categoria: "Prints",
    precio: 4500,
    etiqueta: "Firmado",
    agotado: false,
    descripcion: "Lámina ilustrada en papel texturado 300g (14,8 x 21 cm). Incluye firma al dorso.",
    imagen: crearMuestraMerchSVG("#d1fae5", "#e0f2fe", "#10b981", "invernadero", "PRINT A5 • 300G")
  },
  {
    id: "prt-cafe-estelar",
    nombre: "Print Cafetería Estelar (A4)",
    categoria: "Prints",
    precio: 6800,
    etiqueta: "",
    agotado: false,
    descripcion: "Lámina de arte tamaño A4 (21 x 29,7 cm) en papel ilustración matte 300g con cartón protector.",
    imagen: crearMuestraMerchSVG("#ede9fe", "#dbeafe", "#6366f1", "cafe", "PRINT A4 • 300G")
  },
  {
    id: "llav-pocion",
    nombre: "Llavero Acrílico Poción Estelar",
    categoria: "Llaveros y Pines",
    precio: 6500,
    etiqueta: "Nuevo",
    agotado: false,
    descripcion: "Llavero acrílico doble faz de 6 cm con mosquetón dorado en forma de estrella.",
    imagen: crearMuestraMerchSVG("#fae8ff", "#fce7f3", "#d946ef", "pocion", "ACRÍLICO DOBLE FAZ")
  },
  {
    id: "pin-ballena",
    nombre: "Pin Esmaltado Ballena Nube",
    categoria: "Llaveros y Pines",
    precio: 7500,
    etiqueta: "Agotado",
    agotado: true,
    descripcion: "Pin metálico esmaltado con baño dorado y doble traba de goma. ¡Reposición el próximo mes!",
    imagen: crearMuestraMerchSVG("#e0f2fe", "#f1f5f9", "#38bdf8", "ballena", "AGOTADO")
  }
];
