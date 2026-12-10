// data/cargos.js
function gerarCargosTeste() {
  const sufixo = `${Date.now()}-${Math.floor(Math.random() * 1000)}`

  return {
    cargoPrincipal: `Database Developer ${sufixo}`,
    cargoExistente: `Cloud Specialist ${sufixo}`,
    cargoEditado: `Senior Architect ${sufixo}`
  }
}

module.exports = { gerarCargosTeste }