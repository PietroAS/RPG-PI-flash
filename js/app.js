import { iniciarAnatomia } from "./anatomia.js";
import { restaurarLocal } from "./storage.js";
import { bindInputs, atualizarTudo } from "./ui.js";
import { iniciarRegras } from "./rules.js?v=construtores2";
import { iniciarArquivos } from "./files.js";

document.addEventListener("DOMContentLoaded", () => {
  restaurarLocal();

  bindInputs();

  atualizarTudo();

  iniciarAnatomia(atualizarTudo);
  iniciarRegras();

  iniciarArquivos();
});
