/*! WayFar · © 2026 joverig. Todos los derechos reservados. Prohibida su copia, modificación o reutilización sin autorización escrita. */
/* Configuración del viaje · VERSIÓN DEMO ATEMPORAL (rama `demo`).
 * Este archivo NO se mezcla con el de `main` (.gitattributes: merge=ours). Si en main se añade una opción nueva
 * a viaje.js, añadidla aquí a mano con su valor para la demo. */
window.VIAJE = {
  demo: true,
  prefijo: 'wayfar-demo-',             // no compartir nombre ni visitados con la app real (mismo dominio)
  nombreFijo: null,                    // la bienvenida pregunta el nombre (antes: saludo fijo «Hola Javier»)
  saludo: 'Hola, ',
  salida: null,
  salidaRelativaHoras: 3 * 24 + 16 + 14 / 60,   // siempre faltan 3 días y 16 horas al abrir la página
  diaInicialHoy: false,                // el itinerario abre siempre en el Día 1
  sufijoDia: '',
  personas: null,
  registro: 'https://script.google.com/macros/s/AKfycbyLLrlcPudFnKTtUbtzpXds8oCTJ-65Ldrc2ATxFBOWwyOhfVZMGGgy4X8qqniFzQJtRA/exec',   // misma hoja que la app real; las filas llegan con entorno = demo
  tiempo: { fijo: { time: ['1', '2', '3', '4', '5'], weather_code: [3, 71, 2, 1, 3], temperature_2m_max: [3, 1, 4, 5, 2],
    temperature_2m_min: [-3, -5, -4, -2, -1], precipitation_probability_max: [20, 70, 10, 5, 30] } },
  aterriza: {
    casa: { nombre: 'Tu alojamiento', direccion: 'Barrio de Vazrazhdane, cerca de la plaza Macedonia, 1303 Sofía', coord: [23.31025, 42.69675] },
    vuelos: [
      { sentido: 'Ida', codigo: 'FR6410', dia: 'Día 1', sale: '16:50', llega: '21:20', desde: 'Madrid-Barajas (MAD)', hasta: 'Sofía (SOF), Terminal 2',
        nota: 'Hora local de Sofía: una hora más que en España.' },
      { sentido: 'Vuelta', codigo: 'FR6409', dia: 'Día 5', sale: '17:25', llega: '20:10', desde: 'Sofía (SOF), Terminal 2', hasta: 'Madrid-Barajas (MAD)',
        nota: 'Salid hacia el aeropuerto a las 14:30. El alojamiento guarda las maletas después del check-out.' }
    ]
  },
  textos: {
    destino: 'Sofía · 5 días',
    'prep-vuelo': '<b>Aeropuerto con dos horas de margen.</b> El vuelo de ida sale el <b>día 1</b> a las 16:50 de la <b>Terminal 1</b> de Madrid-Barajas: estad allí a las 14:50. La vuelta, el <b>día 5</b> a las 17:25 desde la Terminal 2 de Sofía.',
    'card-itinerario': 'El plan del viaje día a día, cinco días con la excursión a Plovdiv: cada parada y cada camino en el mapa, con horarios, precios y una narración que lo cuenta todo.',
    dia1: '1', dia2: '2', dia3: '3', dia4: '4', dia5: '5',
    't-casa': 'Tu alojamiento',
    traslado: '<b>Lo más práctico:</b> en grupo, con maletas facturadas y aterrizando a las 21:20, lo más cómodo y rápido son los <b>taxis oficiales</b> desde el mostrador de la Terminal 2: unos 20 minutos y 13-14 € por taxi. Si preferís ahorrar, el metro M4 os deja a cinco minutos del alojamiento por 0,80 €.',
    'nota-gastos': 'Lo que cuesta cada plan del itinerario, <b>por persona</b>. Los restaurantes y bares van en rango. Los taxis, repartidos entre los que vayan en cada coche. No incluye vuelos ni alojamiento.',
    'itin-titulo': 'Itinerario · Sofía en 5 días',
    'itin-fechas': '5 días'
  }
};
(function () {
  const V = window.VIAJE;
  const despegue = V.salidaRelativaHoras != null ? Date.now() + V.salidaRelativaHoras * 3600e3 : Date.parse(V.salida);
  V.clave = (k) => (V.prefijo || '') + k;
  V.despegue = () => despegue;
  const aplicar = () => {
    const t = V.textos || {};
    document.querySelectorAll('[data-viaje]').forEach((e) => { const k = e.getAttribute('data-viaje'); if (t[k] != null) e.innerHTML = t[k]; });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aplicar); else aplicar();
})();
