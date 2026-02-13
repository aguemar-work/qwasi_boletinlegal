/**
 * State Management for Newsletter Builder
 */

export const initialState = {
  tituloBoletin: "Boletín Informativo Legal",
  saludo: "Estimados suscriptores, les presentamos las novedades legales de la semana.",
  bloques: [
    {
      id: Date.now(),
      areaNormativa: "SEGURIDAD Y SALUD EN EL TRABAJO",
      tipoDisposicion: "Resolución",
      tituloTema: "Nueva normativa sobre teletrabajo",
      descripcion: "Se han publicado los lineamientos para la implementación del teletrabajo en el sector privado.",
      textoBoton: "Leer más",
      url: "https://example.com"
    }
  ]
};

let state = { ...initialState };

// Load from localStorage if available
const saved = localStorage.getItem("newsletterDraft");
if (saved) {
  try {
    state = JSON.parse(saved);
  } catch (e) {
    console.error("Error loading saved state", e);
  }
}

export function getState() {
  return state;
}

export function saveState() {
  localStorage.setItem("newsletterDraft", JSON.stringify(state));
  window.dispatchEvent(new CustomEvent('stateUpdated', { detail: state }));
}

export function updateGlobal(key, value) {
  state[key] = value;
  saveState();
}

export function addBlock() {
  const newBlock = {
    id: Date.now(),
    areaNormativa: "SEGURIDAD Y SALUD EN EL TRABAJO",
    tipoDisposicion: "",
    tituloTema: "",
    descripcion: "",
    textoBoton: "Ver detalle",
    url: ""
  };
  state.bloques.push(newBlock);
  saveState();
}

export function updateBlock(index, data) {
  state.bloques[index] = { ...state.bloques[index], ...data };
  saveState();
}

export function deleteBlock(index) {
  state.bloques.splice(index, 1);
  saveState();
}

export function duplicateBlock(index) {
  const copy = { ...state.bloques[index], id: Date.now() };
  state.bloques.splice(index + 1, 0, copy);
  saveState();
}

export function moveUp(index) {
  if (index > 0) {
    const temp = state.bloques[index];
    state.bloques[index] = state.bloques[index - 1];
    state.bloques[index - 1] = temp;
    saveState();
  }
}

export function moveDown(index) {
  if (index < state.bloques.length - 1) {
    const temp = state.bloques[index];
    state.bloques[index] = state.bloques[index + 1];
    state.bloques[index + 1] = temp;
    saveState();
  }
}

export function clearState() {
  state = { ...initialState, bloques: [{ ...initialState.bloques[0], id: Date.now() }] };
  saveState();
}
