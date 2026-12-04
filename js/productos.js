  
  document.addEventListener("DOMContentLoaded", () => {
   const contenedorGrid = document.querySelector(".seccion-productos .contenedor-grid-productos");
   if (!contenedorGrid) return;

   const modal = document.getElementById("modal-producto");
   const btnCerrarModal = document.getElementById("cerrar-modal");
   const modalImg = document.getElementById("modal-img");
   const modalTitulo = document.getElementById("modal-titulo");
   const modalDesc = document.getElementById("modal-desc");
   const modalPrecio = document.getElementById("modal-precio");
  
  
  
  // mis productos
  const misProductos = [
      { nombre: "Jeans Wide Leg con Rosas Bordadas", precio: 150000, imagen: "../imagen/producto/jeans1.jpg", descripcion: "Pantalón de jeans con corte amplio tiro alto con estampados florales combinado con ojales metálicos. Ideal para un look casual y elegante." },
      { nombre: "Botas Cortas de Cuero Estilo Vintage", precio: 150000, imagen: "../imagen/producto/botas3.jpg", descripcion: "Botas de cuero genuino elegante y cómodo." },
      { nombre: "Botines de Cuero Estilo Militar Chic", precio: 150000, imagen: "../imagen/producto/botas5.jpg", descripcion: "Botas de cuero genuino." },
      { nombre: 'Bolso de Mano Ejecutivo "Elegance"', precio: 150000, imagen: "../imagen/producto/cartera1.jpg", descripcion: "Cartera de cuero genuino con diseño elegante y comodidad. Perfecta para ocasiones especiales o para complementar tu look diario." },
      { nombre: 'Conjunto Urbano "Esencia"', precio: 150000, imagen: "../imagen/producto/conjunto cielo.jpg", descripcion: "Diseño dos piezas elegante y cómodo. Perfecto para tu look diario." },
      { nombre: 'Conjunto Denim "Total Look"', precio: 150000, imagen: "../imagen/producto/falda jeans.jpg", descripcion: "Tu look diario con estilo." },
      { nombre: "Falda Maxi Denim con Tajo", precio: 150000, imagen: "../imagen/producto/falda misterio.jpg", descripcion: "Diseño elegante y comodidad. Perfecto para tu look diario." },
      { nombre: 'Falda Fluida de Noche "Misterio"', precio: 150000, imagen: "../imagen/producto/falda pasion.jpg", descripcion: "Diseño jeans con una combinación perfecta para toda ocasión." },
      { nombre: 'Pulsera Brazalete "Levity"', precio: 59990, imagen: "../imagen/producto/pulsera-levity-glimmer-cpu205.webp", descripcion: "Diseño elegante." },
      { nombre: "Pulsera Rígida Geométrica", precio: 59990, imagen: "../imagen/producto/pulsera-levity-glimmer-cpu206", descripcion: "Elegante y comodidad." },
      { nombre: "Pulsera Levity", precio: 59990, imagen: "../imagen/producto/pulsera-levity-calm-cpu204.webp", descripcion: "Diseño elegante." },
      { nombre: 'Zapatos de Vestir en Punta "Gala"', precio: 59990, imagen: "../imagen/producto/zapato.jpg", descripcion: "Diseño elegante y comodidad. Perfecto para tu look diario." },
      { nombre: "Stilettos Nude de Cuero", precio: 150000, imagen: "../imagen/producto/zapato2.jpg", descripcion: "Diseño elegante y comodidad. Perfecto para tu look diario." }
   ];


//  esta funcion dibuja cada tarjeta y conecta el modal emergente
   function agregarTarjetaAlGrid(prod) {
      const card = document.createElement("article");
      card.className = "producto";
      card.style.cursor = "pointer";
      const precioFormateado = "$ " + prod.precio.toLocaleString("es-AR");

      card.innerHTML = `
         <div class="productos">
            <img src="${prod.imagen}" alt="${prod.nombre}">
            <div class="descripcion">
               <h2>${prod.nombre}</h2>
               <p>${prod.descripcion}</p>
               <span class="precio">${precioFormateado}</span>
               <h4>ENVIO GRATIS</h4>
            </div>
            <button class="boton-comprar">
               Agregar al carrito <i class="fas fa-shopping-cart"></i>
            </button>
         </div>
      `;

      card.addEventListener("click", (e) => {
         if (e.target.closest(".boton-comprar")) return;

         if (!modal) return;
         modalImg.src = prod.imagen;
         modalImg.alt = prod.nombre;
         modalTitulo.textContent = prod.nombre;
         modalDesc.textContent = prod.descripcion;
         modalPrecio.textContent = precioFormateado;
         modal.classList.remove("modal-oculto");
         modal.classList.add("modal-visible");
      });

      contenedorGrid.appendChild(card);
   }

   // Dibujamos los productos
   misProductos.forEach(agregarTarjetaAlGrid);

   // Trae los productos de la API y los sumamos a la misma grilla
   fetch("https://fakestoreapi.com/products")
      .then((response) => {
         if (!response.ok) throw new Error("Error en la red");
         return response.json();
      })
      .then((data) => {
         const modaAPI = data.filter(
            (p) => p.category === "women's clothing" || p.category === "jewelery"
         );

         modaAPI.forEach((producto) => {
            agregarTarjetaAlGrid({
               nombre: producto.title,
               precio: Math.round(producto.price * 1000),
               imagen: producto.image,
               descripcion: producto.description
            });
         });
      })
      .catch((err) => console.error("Error cargando API:", err));

   // Cierra  modal
   btnCerrarModal?.addEventListener("click", () => {
      modal.classList.remove("modal-visible");
      modal.classList.add("modal-oculto");
   });

   modal?.addEventListener("click", (e) => {
      if (e.target === modal) {
         modal.classList.remove("modal-visible");
         modal.classList.add("modal-oculto");
      }
   });
});