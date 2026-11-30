import CabinaControl from './components/telemetria/CabinaControl';
import './App.css';

function App() {
  const invernaderoFresa = {
    nombreNave: "Invernadero #4 - Fresa Albión",
    clima: {
      temperatura: 22.5,
      humedadAire: 65,
      puntoRocio: 15.6,
      radiacionSolar: 610
    },
    suelo: {
      ph: 6.0,
      conductividad: 1.5,
      humedadRaiz: 55
    },
    riego: {
      presionBomba: 42,
      valvulaNorteAbierta: false,
      valvulaSurAbierta: false,
      flujoLitrosMin: 0
    },
    alertas: [
      "[08:00:00] INFO: Inicio de jornada. Sensores calibrados.",
      "[09:30:15] INFO: Condiciones climáticas dentro de rango óptimo."
    ]
  };

  const invernaderoTomate = {
    nombreNave: "Invernadero #7 — Tomate Chonto (Zona Sur)",
    clima: {
      temperatura: 31.8,
      humedadAire: 48,
      puntoRocio: 19.4,
      radiacionSolar: 890
    },
    suelo: {
      ph: 7.4,
      conductividad: 2.3,
      humedadRaiz: 28
    },
    riego: {
      presionBomba: 58,
      valvulaNorteAbierta: true,
      valvulaSurAbierta: true,
      flujoLitrosMin: 34.2
    },
    alertas: [
      "[13:10:05] WARN: Temperatura superó los 30°C. Estrés térmico detectado.",
      "[13:12:40] WARN: Nivel de pH alcalino (7.4). Revisar dosificador ácido.",
      "[13:13:00] ACTION: Apertura de emergencia en Válvulas Norte y Sur."
    ]
  };
  return (
    <>
      <CabinaControl datosEstacion={invernaderoFresa}/>
      <CabinaControl datosEstacion={invernaderoTomate}/>
    </>
  );
}

export default App;