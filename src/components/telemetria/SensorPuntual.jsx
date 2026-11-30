function SensorPuntual({etiqueta, valor = 0, unidad = "N/A", activo = false}){
    return (
        <div className="modulo-iot">
            <h4>{etiqueta}</h4>
            <p>Lectura: {valor} {unidad}</p>
            <p>Estado: {activo ? "Operativo" : "Fuera de línea"}</p>
        </div>
    )
}

export default SensorPuntual;