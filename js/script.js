


// cambio de tema oscuro y claro
const btnTema = document.getElementById('btn-cambiar-color');

const iconoTema = btnTema?.querySelector('i');

// funcion auxiliar para actulizar icono (luna a sol y viceversa)
function actualizarIcono(esOscuro) {
   if (esOscuro) {
      iconoTema?.classList.remove('fa-moon');
      iconoTema?.classList.add('fa-sun');}
       else {
      iconoTema?.classList.remove('fa-sun');
      iconoTema?.classList.add('fa-moon');
   }
}
if (localStorage.getItem('tema') === 'oscuro') {
   document.body.classList.add('modo-oscuro');
   actualizarIcono(true);
}

btnTema?.addEventListener('click', () => {
   document.body.classList.toggle('modo-oscuro');
   console.log("El botón fue presionado");
   

// Verificacion  si quedó activo el modo oscuro y lo guardamos
   const modoOscuroActivo = document.body.classList.contains('modo-oscuro');
   
   if (modoOscuroActivo) {
      localStorage.setItem('tema', 'oscuro');
   } else {
      localStorage.setItem('tema', 'claro');
   }
   
   actualizarIcono(modoOscuroActivo);
});


//carrito de compras

const CLAVE = "styleEleganceCarrito";

const leerCarrito = () => JSON.parse(localStorage.getItem(CLAVE)) || [];
const escribirCarrito = (items) => localStorage.setItem(CLAVE, JSON.stringify(items));

const aNumero = (texto) => Number((texto || "").replace(/\D/g, "")) || 0;
const aPesos = (valor) => "$ " + valor.toLocaleString("es-AR");

function rutaImg(src) {
  if (!src) return "";
  const enSubcarpeta = location.pathname.includes("/pages/");
  return enSubcarpeta && !src.startsWith("../") && !src.startsWith("http") ? "../" + src : src;
}

function actualizarContador() {
  const icono = document.querySelector(".fa-shopping-cart");
  if (!icono) return;

  const enlace = icono.parentElement;
  enlace.style.position = "relative";
  enlace.style.display = "inline-block";

  let badge = icono.parentElement.querySelector(".contador-carrito");
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "contador-carrito";
    badge.style.cssText = `
      position: absolute;
      top: -8px;
      right: -10px;
      background-color: #0caf4b;
      color: white;
      font-size: 12px;
      font-weight: bold;
      font-style: normal;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    `;
      enlace.appendChild(badge);
     } 
      const totalItems = leerCarrito().reduce((acc, item) => acc + item.cantidad, 0);
  badge.textContent = totalItems;
  badge.style.display = totalItems > 0 ? "flex" : "none";
}
  

function renderCarrito() {
  const lista = document.getElementById("lista-carrito");
  const totalEl = document.getElementById("total-carrito");
  if (!lista || !totalEl) return;

  const carrito = leerCarrito();
  if (!carrito.length) {
    lista.innerHTML = "<p>Tu carrito está vacío por ahora.</p>";
    totalEl.textContent = aPesos(0);
    return;
  }

  let total = 0;
  lista.innerHTML = carrito
    .map((item, i) => {
      const subtotal = item.precio * item.cantidad;
      total += subtotal;
      const img = rutaImg(item.imagen);
      return `
        <article class="producto">
          <div class="productos">
            ${img ? `<img src="${img}" alt="${item.nombre}">` : ""}
          </div>
          <div class="descripcion">
            <h4>${item.nombre}</h4>
            <p>
              Cantidad: 
              <button type="button" class="restar-item" data-indice="${i}">-</button>
              <strong>${item.cantidad}</strong>
              <button type="button" class="sumar-item" data-indice="${i}">+</button>
            </p>
            <span class="precio">${aPesos(subtotal)}</span>
            <button type="button" class="eliminar-item boton-comprar" data-indice="${i}">
              ELIMINAR <i class="fas fa-trash"></i>
            </button>
          </div>
        </article>`;
    })
    .join("");

  totalEl.textContent = aPesos(total);
}

function refrescar(items) {
  escribirCarrito(items);
  actualizarContador();
  renderCarrito();
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarContador();
  renderCarrito();

  // Botones "agregar al carrito"
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".boton-comprar");
    if (!btn || btn.classList.contains("eliminar-item")) return;

    e.stopPropagation();

    const card = btn.closest(".producto");
    const nombre = card?.querySelector("h2, h4")?.textContent.trim() || "Producto";
    const precio = aNumero(card?.querySelector(".precio, .destacado, .precio-destacado")?.textContent);
    const imagen = card?.querySelector("img")?.getAttribute("src") || "";

    const carrito = leerCarrito();
    const existente = carrito.find((item) => item.nombre === nombre);
    if (existente) existente.cantidad++;
    else carrito.push({ nombre, precio, imagen, cantidad: 1 });

    refrescar(carrito);

    const original = btn.innerHTML;
    btn.textContent = "¡Agregado!";
    setTimeout(() => (btn.innerHTML = original), 900);
  });

  
  // Vaciar y finalizar compra
  document.getElementById("vaciar-carrito")?.addEventListener("click", () => {
    refrescar([]);
    if (mensaje) mensaje.textContent = "Se vació el carrito.";
  });

  document.getElementById("finalizar-compra")?.addEventListener("click", () => {
    if (!leerCarrito().length) {
      if (mensaje) mensaje.textContent = "Agregá algún producto antes de finalizar.";
      return;
    }
    refrescar([]);
    if (mensaje) mensaje.textContent = "¡Gracias por tu compra en STYLE ELEGANCE!";
  });


document.querySelector("#btn-bajar")?.addEventListener("click", (e) => {
    const destino = document.querySelector("footer");
    if (!destino) return;
    e.preventDefault();
    destino.scrollIntoView({ behavior: "smooth" });
  });
  

  // Envio del formulario de contacto y validacion de campos
  document.querySelector(".formulario-datos, .formulario")?.addEventListener("submit", (e) => {
    
    const nombre = e.target.querySelector('input[type="text"]')?.value.trim();
    const email = e.target.querySelector('input[type="email"]')?.value.trim();
    const mensaje = e.target.querySelector("textarea")?.value.trim();
    
    if (!nombre || !email || !email.includes("@") || !email.includes(".") || !mensaje) {
    e.preventDefault(); // detiene el envio del formulario si falta algo o el email no es valido
    alert("Por favor, completa todos los campos con un correo electrónico válido.");
    }
});

});


 