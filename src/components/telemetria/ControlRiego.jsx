function ControlRiego({presionBomba = 0, valvulaNorteAbierta = false, valvulaSurAbierta = false, flujoLitrosMin = 0}) {
  return (
    <section className="modulo-iot">
      <h3>💧 Sistema Hidráulico</h3>
      <p>Presión de Bomba: <strong>{presionBomba} PSI</strong></p>
      <p>Flujo Actual: <strong>{flujoLitrosMin} L/min</strong></p>
      <p>Válvula Sector Norte: <strong>{valvulaNorteAbierta ? "🟢 ABIERTA" : "🔴 CERRADA"}</strong></p>
      <p>Válvula Sector Sur: <strong>{valvulaSurAbierta ? "🟢 ABIERTA" : "🔴 CERRADA"}</strong></p>
    </section>
  );
}

export default ControlRiego;