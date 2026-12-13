// La lista de tareas: un arreglo de objetos.
let tareas = [];

async function cargarTareas() {
  try {
    const respuesta = await fetch("datos/actividades.json");
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar");
    }
    tareas = await respuesta.json();
    renderTareas();
  } catch (error) {
    aviso.textContent = "No se pudieron cargar las tareas. Intenta recargar.";
  }
}

cargarTareas();

// ¿Es válido el título? (entre 3 y 80 caracteres)
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

// Crear una tarea solo si el título es válido. Devuelve true o false.
function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }
  tareas.push({ titulo: titulo, prioridad: prioridad, estado: "pendiente" });
  return true;
}

// Contar las pendientes.
function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

// Listar todas en la consola.
function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}


// render tarea en los li

const lista = document.querySelector("#lista-tareas");

function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (const tarea of tareas) {
    const li = document.createElement("li");
    li.textContent = `${tarea.titulo} (${tarea.prioridad})`;
    li.classList.add("tarea");
    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }
    lista.append(li);
  }
}

renderTareas();

//Formulario crea validacion y aviso 

const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  aviso.textContent = "";

  const titulo = campoTitulo.value.trim();
  if (!esTituloValido(titulo)) {
    aviso.textContent = "El título debe tener entre 3 y 80 caracteres.";
    return;
  }

  tareas.push({ titulo: titulo, prioridad: campoPrioridad.value, estado: "pendiente" });
  renderTareas();
  campoTitulo.value = "";
});

//completar y delegacion 

function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (let i = 0; i < tareas.length; i++) {
    const tarea = tareas[i];
    const li = document.createElement("li");
    li.textContent = `${tarea.titulo} (${tarea.prioridad}) `;
    li.classList.add("tarea");
    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }
    li.dataset.indice = i;

    const completar = document.createElement("button");
    completar.textContent = "Completar";
    completar.classList.add("completar");

    const borrar = document.createElement("button");
    borrar.textContent = "Borrar";
    borrar.classList.add("borrar");

    li.append(completar, borrar);
    lista.append(li);
  }
}

//add oyente

//const lista = document.querySelector("#lista-tareas");

lista.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const indice = Number(li.dataset.indice);

  if (e.target.classList.contains("completar")) {
    tareas[indice].estado = "completada";
    renderTareas();
  }

  if (e.target.classList.contains("borrar")) {
    tareas.splice(indice, 1);   // quita una tarea del arreglo
    renderTareas();
  }
});