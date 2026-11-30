function MedidorSuelo({ph = 7.0, conductividad = 0, humedadRaiz = 0}) {
  const esPhIdeal = ph >= 5.5 && ph <= 6.5;

  return (
    <section className="modulo-iot">
      <h3>🌱 Sustrato y Raíz</h3>
      <p>Nivel de pH: <strong>{ph}</strong></p>
      <p>Conductividad Eléctrica: <strong>{conductividad} dS/m</strong></p>
      <p>Humedad de Raíz: <strong>{humedadRaiz}%</strong></p>

      <hr />
      <p>
        Estado químico: <strong>{esPhIdeal ? "✅ Acidez Ideal" : "⚠️ Requiere corrección"}</strong>
      </p>
    </section>
  );
}

export default MedidorSuelo;