// 1. Somente letras
function somenteletras(texto) {
  return /^[a-zA-ZÀ-ÿ\s]+$/.test(texto);
}

// 2. CEP
function validarcep(texto) {
  return /^\d{5}-\d{3}$/.test(texto);
}

// 3. Celular
function validarcelular(texto) {
  return /^(\(?\d{2}\)?\s?)9\s?\d{4}-?\d{4}$/.test(texto);
}

// 4. Hashtags
function extrairhashtags(texto) {
  return texto.match(/#\w+/g) || [];
}

// 5. Máscara de cartão
function mascaracartao(texto) {
  return texto.replace(/\b(\d{4}\s){3}(\d{4})\b/g, "****-****-****-$2");
}
