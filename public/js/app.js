// Capturamos elementos del DOM (Document Object Model)
// El DOM es la representación del HTML en forma de objetos manipulables con JavaScript.

const form = document.getElementById("formProducto");
const tabla = document.getElementById("tablaProductos");


// Variable de control:
// false = estamos agregando
// true = estamos modificando

let editando = false;

// Mongo genera automáticamente un campo llamado _id.

// Guardamos temporalmente el _id de Mongo cuando editamos.

let idMongo = null;


// Función que consulta al backend y carga la tabla

async function cargarProductos() {

    const res = await fetch("/api");
    // Convertimos JSON a objeto JavaScript
    const productos = await res.json();
    // Mongo no necesita ordenar por id manual
    // porque usa _id automático
    tabla.innerHTML = "";
    productos.forEach(p => {
        tabla.innerHTML += `
        <tr>
            <!-- Mongo usa _id -->
            <td>${p._id}</td>
            <td>${p.nombre}</td>
            <td>${p.apellido}</td>
            <td>
                <!-- Botón editar -->
                <button onclick="editar(
                    '${p._id}',
                    '${p.nombre}',
                    '${p.apellido}'
                )">
                    Modificar
                </button>
                <!-- Botón eliminar -->
                <button onclick="eliminar('${p._id}')">
                    Eliminar
                </button>
            </td>
        </tr>`;
    });
}


// Evento submit del formulario

form.addEventListener("submit", async (e) => {
    // Evita recargar página
    e.preventDefault();
    // Mongo genera _id automáticamente
    const persona = {
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value
    };
    // Por defecto agregamos (POST)
    let metodo = "POST";
    let url = "/";
    // Si estamos editando usamos PUT
    if (editando) {
        metodo = "PUT";
        // Mongo usa _id
        url = `/${idMongo}`;
    }
    // Enviamos petición al backend
    await fetch(url, {
        method: metodo,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(persona)
    });

    // Limpiamos formulario
    form.reset();
    // Volvemos a modo alta
    editando = false;
    // Limpiamos id temporal
    idMongo = null;
    // Recargamos tabla
    cargarPersonas();
});


// Función editar:
// carga datos en formulario

function editar(id, nombre, apellido) {

    // Guardamos _id de Mongo
    idMongo = id;
    document.getElementById("nombre").value = nombre;
    document.getElementById("apellido").value = apellido;
    // Activamos modo edición
    editando = true;
}

// Función eliminar

async function eliminar(id) {

    // DELETE a MongoDB
    await fetch(`/personas/${id}`, {
        method: "DELETE"

    });

    form.reset();
    editando = false;
    idMongo = null;
    cargarPersonas();

}

// Al abrir la página cargamos datos

cargarPersonas();