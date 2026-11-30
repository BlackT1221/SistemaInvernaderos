# Laboratorio Práctico: Módulo de Respaldo Energético con React

## Objetivo

Desarrollar e integrar un componente hijo en React para representar el estado energético de diferentes invernaderos, aplicando conceptos de:

- Componentes reutilizables.
- Comunicación entre componentes mediante `props`.
- Desestructuración de propiedades.
- Valores por defecto.
- Operadores ternarios.
- Integración de componentes dentro de una estructura existente.

---

## Paso 1: Crear el componente hijo `EstadoEnergia.jsx`

<badge color="info">Duración: 15 minutos</badge>

Dentro de la siguiente ruta:

```text
src/components/telemetria/
```

Crea el archivo:

```text
EstadoEnergia.jsx
```

### 1.1. Recepción de propiedades

El componente debe recibir mediante **desestructuración** las siguientes tres propiedades, cada una con su respectivo valor por defecto:

| Propiedad | Tipo de dato | Valor por defecto |
|---|---|---|
| `redElectricaActiva` | Booleano | `true` |
| `porcentajeBateria` | Número | `100` |
| `voltaje` | Número | `110` |

Los valores por defecto deben permitir que el componente funcione correctamente incluso cuando no reciba alguna de estas propiedades.

### 1.2. Estructura visual

El componente debe renderizar una tarjeta utilizando la siguiente estructura:

```jsx
<section className="modulo-iot">
    <h3>⚡ Respaldo Energético</h3>
</section>
```

Dentro de esta sección se deben mostrar los tres indicadores del sistema energético.

### 1.3. Indicadores y operadores ternarios

Los tres datos deben representarse utilizando **operadores ternarios**.

**A. Fuente de energía**

Evaluar el valor de `redElectricaActiva`:

- Si es `true`, mostrar: `"🔌 Red Eléctrica Principal"`.
- Si es `false`, mostrar: `"🔋 Batería / Planta de Respaldo"`.

**B. Nivel de batería**

Mostrar el valor de `porcentajeBateria` seguido del símbolo `%`.

Además, utilizar un operador ternario para determinar el estado de la batería:

- Si el porcentaje es menor a `30`, mostrar `"⚠️ Carga Crítica"`.
- En caso contrario, mostrar `"✅ Carga Estable"`.

**C. Voltaje**

Mostrar el valor recibido mediante la propiedad `voltaje`, acompañado de la unidad `V`.

---

## Paso 2: Conectar el componente en `CabinaControl.jsx`

<badge color="info">Duración: 10 minutos</badge>

El componente creado debe integrarse en la cabina de control para que pueda visualizarse junto con los demás módulos de telemetría.

### 2.1. Importar el componente

Importa `EstadoEnergia` dentro del archivo:

```text
CabinaControl.jsx
```

### 2.2. Desestructurar los datos

Dentro de `CabinaControl.jsx`, extrae la propiedad `energia` desde el objeto `datosEstacion`.

La desestructuración debe quedar de la siguiente manera:

```jsx
const {
    nombreNave,
    clima,
    suelo,
    riego,
    alertas,
    energia
} = datosEstacion;
```

### 2.3. Renderizar el componente

Dentro del elemento:

```jsx
<main className="cabina-grid">
```

Renderiza el componente `<EstadoEnergia />` y pásale las tres propiedades correspondientes, obteniendo sus valores desde el objeto `energia`.

Las propiedades que deben enviarse son:

- `redElectricaActiva`
- `porcentajeBateria`
- `voltaje`

---

## Paso 3: Actualizar los datos en `App.jsx`

<badge color="info">Duración: 10 minutos</badge>

Ahora se deben actualizar los objetos de configuración de los invernaderos para proporcionar la información energética al componente.

### 3.1. Actualizar `invernaderoFresa`

Agrega un objeto `energia` con los siguientes valores:

| Propiedad | Valor |
|---|---|
| `redElectricaActiva` | `true` |
| `porcentajeBateria` | `98` |
| `voltaje` | `115` |

Este escenario representa un invernadero que cuenta con suministro eléctrico principal activo y una batería con carga estable.

### 3.2. Actualizar `invernaderoTomate`

Agrega un objeto `energia` con los siguientes valores:

| Propiedad | Valor |
|---|---|
| `redElectricaActiva` | `false` |
| `porcentajeBateria` | `22` |
| `voltaje` | `108` |

Este escenario debe simular un apagón, en el que el invernadero depende del sistema de respaldo energético y presenta un nivel de batería crítico.

### 3.3. Prueba de fuego: valores por defecto

<badge color="success">Duración: 5 minutos</badge>

Crea un tercer objeto denominado:

```javascript
invernaderoPrueba
```

En este objeto debes **omitir algunas propiedades de energía o proporcionar un objeto `energia` incompleto**.

El propósito es comprobar que los valores por defecto definidos en `EstadoEnergia.jsx` funcionan correctamente cuando alguna propiedad no es enviada.

Verifica que:

- El componente no genere errores por propiedades faltantes.
- Las propiedades omitidas utilicen sus valores por defecto.
- La información restante se visualice correctamente.
- La vista continúe funcionando sin interrupciones.

---

## Resumen de actividades

| Paso | Actividad | Duración |
|---|---|---:|
| 1 | Crear `EstadoEnergia.jsx` | 15 min |
| 2 | Integrar el componente en `CabinaControl.jsx` | 10 min |
| 3 | Actualizar los datos en `App.jsx` | 10 min |
| 4 | Realizar la prueba de valores por defecto | 5 min |
| | **Tiempo total** | **40 min** |

## Criterios de cumplimiento

Al finalizar el laboratorio, el aprendiz debe demostrar que puede:

- Crear componentes funcionales reutilizables en React.
- Recibir y desestructurar propiedades mediante `props`.
- Definir valores por defecto para las propiedades.
- Implementar condiciones utilizando operadores ternarios.
- Comunicar información entre componentes.
- Integrar nuevos módulos en una interfaz existente.
- Manejar diferentes escenarios de información.
- Comprobar el funcionamiento de un componente cuando recibe propiedades incompletas.

## Resultado esperado

La cabina de control debe mostrar un nuevo módulo de respaldo energético que represente correctamente el estado eléctrico de cada invernadero.

La implementación debe funcionar en los tres escenarios:

1. **Invernadero Fresa:** suministro eléctrico activo y batería al 98%.
2. **Invernadero Tomate:** apagón, funcionamiento con respaldo y batería al 22%.
3. **Invernadero Prueba:** propiedades incompletas, utilizando correctamente los valores por defecto del componente.