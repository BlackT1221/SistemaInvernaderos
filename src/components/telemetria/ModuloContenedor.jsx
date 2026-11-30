
function ModuloContenedor({titulo, children}){
    return(
        <section className="modulo-iot">
            <h3>{titulo}</h3>
            <div className="contenido-modulo">
                {children}
            </div>
        </section>
    )
}

export default ModuloContenedor;