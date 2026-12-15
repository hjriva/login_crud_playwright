
function gerarCargosTeste() {
  const sufixo = `${Date.now()}-${Math.floor(Math.random() * 1000)}` 
  /*quantidade de ms desde 01/01/1970 e uma numeração aleatoria,
  gerando assim um valor único para evitar conflitos com dados já existentes na demo
  */

  return {
    cargoPrincipal: `AAA Database Developer ${sufixo}`,
    cargoExistente: `AAA Cloud Specialist ${sufixo}`,
    cargoEditado: `AAA Senior Architect ${sufixo}`,
    cargoDeletar: `AAA Archivist ${sufixo}`
  }
}

module.exports = { gerarCargosTeste }