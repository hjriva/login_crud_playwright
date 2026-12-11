// data/cargos.js
function gerarCargosTeste() {
  const sufixo = `${Date.now()}-${Math.floor(Math.random() * 1000)}`

  return {
    cargoPrincipal: `AAA Database Developer ${sufixo}`,
    cargoExistente: `AAA Cloud Specialist ${sufixo}`,
    cargoEditado: `AAA Senior Architect ${sufixo}`,
    cargoDeletar: `AAA Archivist ${sufixo}`
  }
}

module.exports = { gerarCargosTeste }