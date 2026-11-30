function PanelClima({temperatura = 0, humedadAire = 0, puntoRocio = 0, radiacionSolar = 0}) {
  return (
    <section className="modulo-iot">
      <h3>🌤️ Clima Ambiental</h3>
      <p>Temperatura: <strong>{temperatura} °C</strong></p>
      <p>Humedad Relativa: <strong>{humedadAire}%</strong></p>
      <p>Punto de Rocío: <strong>{puntoRocio} °C</strong></p>
      <p>Radiación Solar: <strong>{radiacionSolar} W/m²</strong></p>
      
      <hr />
      <p>
        {temperatura > 28 
          ? "🔥 ALERTA TÉRMICA: Activar ventilación" 
          : "✅ Temperatura Óptima"}
      </p>
    </section>
  );
}

export default PanelClima;