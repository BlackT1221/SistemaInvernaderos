function BitacoraAlertas({registros = []}) {
  return (
    <section className="consola-logs">
      <h4>📟 Terminal de Eventos del Sistema</h4>
      <ul>
        {registros.map((log, index) => (
          <li key={index}>{log}</li>
        ))}
      </ul>
    </section>
  );
}

export default BitacoraAlertas;