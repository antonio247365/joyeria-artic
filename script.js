// ⚠️ CAMBIA ESTE NÚMERO POR EL TUYO REAL (código de país + número, sin espacios ni +)
const numeroWhatsapp = "526641214691";

// El carrito guarda: nombre -> { cantidad, precio }
let carrito = {};

const elementoLista = document.getElementById("listaCarrito");
const textoVacio = document.getElementById("textoVacio");
const aviso = document.getElementById("aviso");

function formatoPrecio(numero) {
    return numero.toLocaleString("es-MX");
}

function mostrarAviso(mensaje) {
    aviso.textContent = mensaje;
    aviso.classList.add("visible");
}

function ocultarAviso() {
    aviso.classList.remove("visible");
}

// Dibuja el carrito completo cada vez que cambia algo
function actualizarCarrito() {
    elementoLista.innerHTML = "";
    let total = 0;
    let totalItems = 0;

    for (const nombreProducto in carrito) {
        const cantidad = carrito[nombreProducto].cantidad;
        const precioUnitario = carrito[nombreProducto].precio;
        const subtotal = cantidad * precioUnitario;
        total += subtotal;
        totalItems += cantidad;

        // Cada producto tiene botones − y + y un botón Quitar
        const li = document.createElement("li");
        li.innerHTML =
            '<span class="item-nombre">' + nombreProducto +
            '<small>$' + formatoPrecio(precioUnitario) + ' c/u · Subtotal: $' + formatoPrecio(subtotal) + '</small></span>' +
            '<span class="controles">' +
            '<button type="button" class="btn-cantidad" data-accion="restar" data-nombre="' + nombreProducto + '" aria-label="Quitar uno">−</button>' +
            '<span class="cantidad-num">' + cantidad + '</span>' +
            '<button type="button" class="btn-cantidad" data-accion="sumar" data-nombre="' + nombreProducto + '" aria-label="Agregar uno">+</button>' +
            '<button type="button" class="btn-quitar" data-accion="quitar" data-nombre="' + nombreProducto + '">Quitar</button>' +
            '</span>';
        elementoLista.appendChild(li);
    }

    textoVacio.style.display = totalItems === 0 ? "block" : "none";
    document.getElementById("totalPrecio").textContent = formatoPrecio(total);
    document.getElementById("contadorItems").textContent = totalItems;
}

// Botones "Agregar" de cada tarjeta
document.querySelectorAll(".btnAgregar").forEach(function (boton) {
    boton.addEventListener("click", function () {
        const nombre = this.dataset.nombre;
        const precio = Number(this.dataset.precio);

        if (carrito[nombre]) {
            carrito[nombre].cantidad += 1;
        } else {
            carrito[nombre] = { cantidad: 1, precio: precio };
        }
        ocultarAviso();
        actualizarCarrito();

        // Confirmación visual rápida en el botón
        const botonActual = this;
        const textoOriginal = botonActual.textContent;
        botonActual.textContent = "¡Agregado!";
        botonActual.classList.add("agregado");
        setTimeout(function () {
            botonActual.textContent = textoOriginal;
            botonActual.classList.remove("agregado");
        }, 1200);
    });
});

// Botones −, + y Quitar dentro de la lista (un solo listener para todos)
elementoLista.addEventListener("click", function (evento) {
    const boton = evento.target.closest("button");
    if (!boton) return;

    const nombre = boton.dataset.nombre;
    const accion = boton.dataset.accion;
    if (!carrito[nombre]) return;

    if (accion === "sumar") {
        carrito[nombre].cantidad += 1;
    } else if (accion === "restar") {
        carrito[nombre].cantidad -= 1;
        if (carrito[nombre].cantidad <= 0) {
            delete carrito[nombre];
        }
    } else if (accion === "quitar") {
        delete carrito[nombre];
    }
    actualizarCarrito();
});

// Vaciar todo el carrito
document.getElementById("botonVaciar").addEventListener("click", function () {
    carrito = {};
    ocultarAviso();
    actualizarCarrito();
});

// Enviar el pedido por WhatsApp
document.getElementById("botonEnvio").addEventListener("click", function () {
    if (Object.keys(carrito).length === 0) {
        // Antes esto era una ventana emergente; ahora el aviso se ve dentro de la página
        mostrarAviso("Primero agrega productos al carrito.");
        return;
    }

    // CORREGIDO: el mensaje se arma con saltos de línea normales (\n)
    // y al final se codifica TODO junto con encodeURIComponent().
    // Así los espacios y acentos de los nombres ya no rompen el link.
    let texto = "Hola! Quiero hacer mi pedido:\n";
    let sumaTotal = 0;

    for (const nombreProducto in carrito) {
        const cantidad = carrito[nombreProducto].cantidad;
        sumaTotal += cantidad * carrito[nombreProducto].precio;
        texto += nombreProducto + " x" + cantidad + "\n";
    }

    texto += "\nTotal: $" + formatoPrecio(sumaTotal);

    window.open("https://wa.me/" + numeroWhatsapp + "?text=" + encodeURIComponent(texto), "_blank");
});

// Link de WhatsApp en la sección de Contacto
document.getElementById("linkContacto").href =
    "https://wa.me/" + numeroWhatsapp + "?text=" +
    encodeURIComponent("Hola! Tengo una duda sobre un producto de Joyería Artic.");

// Dibujo inicial (carrito vacío)
actualizarCarrito();
