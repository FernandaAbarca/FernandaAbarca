// ===== Configuración =====
// Número de WhatsApp donde llegan los pedidos (formato internacional, sin "+" ni espacios).
const WHATSAPP_NUMBER = "56912345678";
const FREE_SHIPPING_FROM = 25000;

// ===== Catálogo =====
// img: foto del producto (carpeta img/) · alt: descripción de la foto
const PRODUCTS = [
  {
    id: "ulmo",
    name: "Miel de Ulmo",
    category: "miel",
    tag: "Más vendida",
    description: "Miel monofloral del sur de Chile. Cremosa, de aroma intenso y notas a vainilla.",
    img: "img/producto-ulmo.jpg",
    alt: "Cucharón de madera sobre un frasco de miel",
    sizes: [{ label: "500 g", price: 8990 }, { label: "1 kg", price: 15990 }],
  },
  {
    id: "multifloral",
    name: "Miel Multifloral",
    category: "miel",
    description: "Néctar de flores silvestres del valle. Sabor suave y equilibrado, ideal para el día a día.",
    img: "img/producto-multifloral.jpg",
    alt: "Trozos de panal y cucharón de miel sobre una tabla de madera",
    sizes: [{ label: "500 g", price: 6490 }, { label: "1 kg", price: 11490 }],
  },
  {
    id: "quillay",
    name: "Miel de Quillay",
    category: "miel",
    description: "Clara y delicada, con un dulzor floral muy característico de la zona central.",
    img: "img/producto-quillay.jpg",
    alt: "Miel clara en frasco de vidrio junto a un panal",
    sizes: [{ label: "500 g", price: 7990 }, { label: "1 kg", price: 13990 }],
  },
  {
    id: "avellano",
    name: "Miel de Bosque",
    category: "miel",
    tag: "Nueva",
    description: "Oscura e intensa, de bosque nativo. Con notas a caramelo y madera.",
    img: "img/producto-bosque.jpg",
    alt: "Miel ámbar oscura cayendo de un cucharón",
    sizes: [{ label: "500 g", price: 8490 }, { label: "1 kg", price: 14990 }],
  },
  {
    id: "panal",
    name: "Panal de Miel",
    category: "especial",
    description: "Trozo de panal natural tal como sale de la colmena. Para comer con queso o pan tostado.",
    img: "img/producto-panal.jpg",
    alt: "Trozo de panal con miel",
    sizes: [{ label: "250 g", price: 9990 }],
  },
  {
    id: "propoleo",
    name: "Miel con Propóleo",
    category: "especial",
    description: "Miel multifloral enriquecida con extracto de propóleo. Perfecta para el invierno.",
    img: "img/producto-propoleo.jpg",
    alt: "Miel cayendo de un cucharón en una taza",
    sizes: [{ label: "250 g", price: 6990 }, { label: "500 g", price: 11990 }],
  },
  {
    id: "degustacion",
    name: "Pack Degustación",
    category: "pack",
    tag: "Ideal regalo",
    description: "4 frascos de 120 g: ulmo, quillay, multifloral y bosque, en caja de regalo.",
    img: "img/producto-degustacion.jpg",
    alt: "Tabla con queso, pan y miel",
    sizes: [{ label: "4 × 120 g", price: 14990 }],
  },
  {
    id: "familiar",
    name: "Pack Familiar",
    category: "pack",
    description: "3 frascos de 1 kg de miel multifloral. Para que nunca falte en casa.",
    img: "img/producto-familiar.jpg",
    alt: "Estantería con muchos frascos de miel",
    sizes: [{ label: "3 × 1 kg", price: 29990 }],
  },
];

// ===== Utilidades =====
const $ = (sel) => document.querySelector(sel);
const clp = (n) => "$" + n.toLocaleString("es-CL");

// ===== Productos =====
const productsEl = $("#products");
const selectedSize = {}; // id -> índice de tamaño

function renderProducts(filter = "all") {
  const list = PRODUCTS.filter((p) => filter === "all" || p.category === filter);
  productsEl.innerHTML = list
    .map((p, i) => {
      const s = selectedSize[p.id] ?? 0;
      return `
      <article class="product" style="animation-delay:${i * 60}ms">
        <div class="product__media">
          ${p.tag ? `<span class="product__tag">${p.tag}</span>` : ""}
          <img src="${p.img}" alt="${p.alt}" width="720" height="560" loading="lazy" />
        </div>
        <div class="product__body">
          <div class="product__top">
            <h3>${p.name}</h3>
            <span class="price">${clp(p.sizes[s].price)}</span>
          </div>
          <p>${p.description}</p>
          <div class="product__foot">
            ${p.sizes
              .map(
                (sz, idx) =>
                  `<button class="size ${idx === s ? "is-active" : ""}" data-id="${p.id}" data-size="${idx}">${sz.label}</button>`
              )
              .join("")}
            <button class="add-btn" data-add="${p.id}">Agregar</button>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

let currentFilter = "all";

productsEl.addEventListener("click", (e) => {
  const sizeBtn = e.target.closest(".size");
  if (sizeBtn) {
    selectedSize[sizeBtn.dataset.id] = Number(sizeBtn.dataset.size);
    const card = sizeBtn.closest(".product");
    const p = PRODUCTS.find((x) => x.id === sizeBtn.dataset.id);
    card.querySelectorAll(".size").forEach((b) => b.classList.toggle("is-active", b === sizeBtn));
    card.querySelector(".price").textContent = clp(p.sizes[sizeBtn.dataset.size].price);
    return;
  }
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) addToCart(addBtn.dataset.add, selectedSize[addBtn.dataset.add] ?? 0);
});

$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("is-active", b === btn));
  currentFilter = btn.dataset.filter;
  renderProducts(currentFilter);
});

// ===== Carrito =====
const CART_KEY = "trescolmenas-cart";
let cart = loadCart();

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    // Descarta productos que ya no existan en el catálogo
    return data.filter((it) => PRODUCTS.some((p) => p.id === it.id && p.sizes[it.size]));
  } catch {
    return [];
  }
}

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* sin almacenamiento */ }
}

function addToCart(id, size) {
  const existing = cart.find((it) => it.id === id && it.size === size);
  if (existing) existing.qty++;
  else cart.push({ id, size, qty: 1 });
  saveCart();
  renderCart();
  const p = PRODUCTS.find((x) => x.id === id);
  showToast(`${p.name} (${p.sizes[size].label}) agregado`);
  const btn = $("#cartOpen");
  btn.classList.remove("bump");
  void btn.offsetWidth;
  btn.classList.add("bump");
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
  renderCart();
}

function cartTotal() {
  return cart.reduce((sum, it) => {
    const p = PRODUCTS.find((x) => x.id === it.id);
    return sum + p.sizes[it.size].price * it.qty;
  }, 0);
}

function renderCart() {
  const itemsEl = $("#cartItems");
  const count = cart.reduce((n, it) => n + it.qty, 0);
  $("#cartCount").textContent = count;

  if (!cart.length) {
    itemsEl.innerHTML = `<div class="cart__empty"><svg><use href="#logo"/></svg>Tu carrito está vacío.<br/>Elige una miel para empezar.</div>`;
  } else {
    itemsEl.innerHTML = cart
      .map((it, i) => {
        const p = PRODUCTS.find((x) => x.id === it.id);
        const sz = p.sizes[it.size];
        return `
        <div class="cart-item">
          <img src="${p.img}" alt="" width="64" height="64" />
          <div>
            <div class="cart-item__name">${p.name}</div>
            <div class="cart-item__meta">${sz.label} · ${clp(sz.price)}</div>
            <div class="qty">
              <button data-qty="${i}" data-delta="-1" aria-label="Quitar uno">−</button>
              <span>${it.qty}</span>
              <button data-qty="${i}" data-delta="1" aria-label="Agregar uno">+</button>
            </div>
          </div>
          <div>
            <div class="cart-item__price">${clp(sz.price * it.qty)}</div>
            <button class="cart-item__remove" data-remove="${i}">Eliminar</button>
          </div>
        </div>`;
      })
      .join("");
  }

  const total = cartTotal();
  $("#cartSubtotal").textContent = clp(total);
  const missing = FREE_SHIPPING_FROM - total;
  $("#shippingNote").textContent = !cart.length
    ? ""
    : missing > 0
      ? `Te faltan ${clp(missing)} para despacho gratis en la RM`
      : "Tienes despacho gratis en la RM.";
  const checkout = $("#checkout");
  checkout.href = cart.length ? whatsappLink() : "#";
  checkout.classList.toggle("is-disabled", !cart.length);
  checkout.setAttribute("aria-disabled", String(!cart.length));
  $("#clearCart").hidden = !cart.length;
}

$("#cartItems").addEventListener("click", (e) => {
  const q = e.target.closest("[data-qty]");
  if (q) return changeQty(Number(q.dataset.qty), Number(q.dataset.delta));
  const r = e.target.closest("[data-remove]");
  if (r) {
    cart.splice(Number(r.dataset.remove), 1);
    saveCart();
    renderCart();
  }
});

$("#clearCart").addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

function whatsappLink() {
  const lines = cart.map((it) => {
    const p = PRODUCTS.find((x) => x.id === it.id);
    const sz = p.sizes[it.size];
    return `• ${it.qty} × ${p.name} (${sz.label}) — ${clp(sz.price * it.qty)}`;
  });
  const msg = `¡Hola! Quiero hacer el siguiente pedido:\n\n${lines.join("\n")}\n\nTotal: ${clp(cartTotal())}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// Abrir / cerrar carrito
function toggleCart(open) {
  $("#cart").classList.toggle("is-open", open);
  $("#overlay").classList.toggle("is-open", open);
  $("#cart").setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
}
$("#cartOpen").addEventListener("click", () => toggleCart(true));
$("#cartClose").addEventListener("click", () => toggleCart(false));
$("#overlay").addEventListener("click", () => toggleCart(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && toggleCart(false));

// ===== Menú móvil =====
const menuBtn = $("#menuBtn");
const nav = $("#nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// ===== Toast =====
let toastTimer;
function showToast(text) {
  const t = $("#toast");
  t.textContent = text;
  t.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2200);
}

// ===== Formulario de contacto =====
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const nombre = form.nombre.value.trim();
  $("#formMsg").textContent = `¡Gracias, ${nombre}! Te responderemos pronto.`;
  form.reset();
});

// ===== Sombra del encabezado al hacer scroll =====
const header = $("#header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Inicio =====
$("#year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
