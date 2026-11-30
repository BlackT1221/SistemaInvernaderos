import PanelClima from './PanelClima';
import MedidorSuelo from './MedidorSuelo';
import ControlRiego from './ControlRiego';
import BitacoraAlertas from './BitacoraAlertas';

function CabinaControl({datosEstacion}) {
  const {nombreNave, clima, suelo, riego, alertas} = datosEstacion
  return (
    <div>
      <header style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h1>📡 Estación {nombreNave}</h1>
        <p>Estado del enlace: <strong>🟢 ONLINE</strong></p>
      </header>

      <main className="cabina-grid">
        <PanelClima 
          temperatura={clima.temperatura}
          humedadAire={clima.humedadAire}
          puntoRocio={clima.puntoRocio}
          radiacionSolar={clima.radiacionSolar}
          />
        <MedidorSuelo 
          ph={suelo.ph}
          conductividad={suelo.conductividad}
          humedadRaiz={suelo.humedadRaiz}
        />
        <ControlRiego
          presionBomba={riego.presionBomba}
          valvulaNorteAbierta={riego.valvulaNorteAbierta}
          valvulaSurAbierta={riego.valvulaSurAbierta}
          flujoLitrosMin={riego.flujoLitrosMin}
        />
      </main>

      <BitacoraAlertas registros={alertas}/>
    </div>
  );
}

export default CabinaControl;