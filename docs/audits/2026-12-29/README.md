# Auditoría integral · 29/12/2026

## Cambios verificables incorporados

- Nación: nueva edición de Presupuesto Abierto con fecha interna **27/12/2026**, descargada el 29/12. La fecha del ZIP es 29/12 y no reemplaza el corte que informa su contenido. Vigente $167.821.880,300 millones, devengado $160.523.666,430 millones y pagado $149.436.022,336 millones. Conciliadas cinco aperturas, etapas y total oficial. Diciembre sigue parcial y sin conversión con un IPC proyectado; enero–noviembre mantiene su comparación real observada.
- Deuda de Administración Central: boletín al 30/11/2026, USD millones equivalentes. Stock bruto 482.589; pagos 24.096,8 (capital 22.798,2 e intereses 1.298,6). Deuda en situación normal 480.122,6: es el denominador de la composición por moneda. El libro agregó siete filas a A.4; el importador verifica las etiquetas de las filas desplazadas antes de leerlas. Se conserva el original de octubre y se registran sus cuatro revisiones de 0,1 millón, sin alterar la serie anterior a septiembre.
- Municipios: ASAP Informe 29, publicación de diciembre, datos al 30/09 y relevamiento de octubre. Se conciliaron **135 municipios**: 9.313 puntos, 74 con 100 y 16 con cero. La metodología pasa a cinco atributos (50/15/15/15/5); acceso web deja de puntuar. La comparación usa mayo **recalculado**, 8.302 puntos, y no el índice original: 27 subas, 11 bajas y 97 sin cambio. Los 135 componentes de mayo fueron convertidos con la regla de página 16 y conciliados con los comparativos de páginas 18–20. El archivo histórico de la metodología anterior permanece intacto.
- La web y las descargas de ranking incorporan los nuevos puntajes. La transparencia se mantiene fuera del PDF municipal, conforme al criterio editorial aprobado. Se regeneraron los 135 informes y sus 135 versiones breves para mantener la trazabilidad del conjunto de entrada, sin incorporar un capítulo de transparencia ni cambiar sus cifras fiscales.
- Se regeneraron las doce versiones generales de Nación; los montos legislativos 2027 y la comparación original de septiembre se mantienen separados de la ejecución reciente.

## Cobertura comprobada y límites

**Provincias:** inventario de las 24 jurisdicciones y revisión del feed tributario y de RON. Los archivos actuales coinciden byte a byte con los incorporados el 27/12: 17 provincias a noviembre y siete a octubre; RON de las 24 a noviembre. Se comprobaron 30 enlaces de presupuesto/ejecución y documentos fiscales: 29 respondieron con los mismos hashes del control anterior y el perfil CABA siguió en 404. Es verificación de versiones, no nueva conciliación manual de todas las partidas. El candidato de ejecución APNF del tercer trimestre devuelve 404. El informe de PBA III trimestre también devuelve 404. La carpeta local de informes fiscales no tiene una edición posterior a Provincias 2T26.

**Municipios:** control estructural de los 135 registros y sus informes, con 89 cuentas comparables a junio, 35 de otros períodos, una ejecución presupuestaria parcial (San Miguel) y diez sin cuenta incorporada. Hay 123 presupuestos anuales (120 de 2026 y tres históricos); faltan doce. Se revisó una dirección registrada por municipio: **125 respondieron y diez tuvieron error**. Este control de disponibilidad no acredita que todas las cifras publicadas por esos portales hayan sido conciliadas. No se incorporaron nuevas cuentas a partir de un puntaje ASAP ni de títulos de archivos.

**Nación:** pruebas de identidades, fuente, unidad, escala, IPC, aperturas, intereses/amortizaciones, caja SPN frente a APN, presupuesto inicial/vigente, programas y correspondencias. Las 28 capas conservan cortes propios. No se actualizan metas físicas, prestaciones, obras, recursos o vencimientos sólo por haber avanzado el corte de ejecución.

## Fuentes sin novedades y bloqueos

- IPC INDEC noviembre: mismo hash que el ya incorporado; diciembre observado todavía no disponible. Se conserva el último ajuste real válido.
- Recaudación propia noviembre pendiente para Buenos Aires, CABA, Corrientes, La Pampa, Salta, Santa Fe y Tierra del Fuego. El XLSX de Economía PBA llega a octubre: noviembre y diciembre contienen fórmulas cero con componentes vacíos. Esos ceros no se importaron como recaudación observada.
- Índices de CABA y AREF siguen en octubre; La Pampa y Santa Fe muestran rezago local. Salta noviembre devuelve 404 y Corrientes mantiene error de certificado, sin desactivar la verificación TLS.
- Presupuesto nacional final ONP: 404. Se mantiene la revisión legislativa parcial ya incorporada; no se certifica promulgación ni conciliación de todos los anexos.
- OEDE municipal/sectorial: última fecha 202512, sin ampliación del período disponible. El enlace candidato de transferencias municipales de noviembre devuelve 404; no se usa una ruta supuesta como evidencia de ausencia general.
- RIGI: registro oficial con 42 filas territoriales y **32 proyectos únicos**, igual cobertura. No se convierten filas por provincia en aprobaciones adicionales. Los escenarios aduaneros mantienen su cronograma anual y sus supuestos; no se publica costo fiscal total nuevo.
- Almirante Brown: página candidata 2026 en 404; se preservan los antecedentes históricos. Escobar: sección de transparencia accesible, sin documento financiero nuevo recuperado en esa página. San Miguel: documentos y fechas anteriores conservan su alcance parcial.

## Pendientes prioritarios

1. Promulgación y planillas nacionales finales: conciliación por organismo, programa, obra y universidad antes de reemplazar la comparación del proyecto.
2. Noviembre de las siete provincias y nuevos cierres de APNF/deuda cuando sean recuperables.
3. Diez cuentas municipales no incorporadas, completar San Miguel y doce presupuestos anuales. Las 35 cuentas históricas no completan una comparación a junio de 2026.
4. Series mensuales homogéneas de caja, metas físicas recientes y aperturas por proyecto. Conservar separados deuda vencida, gasto pendiente de pago y caja libre.
5. Bases anuales por impuesto y proyecto para RIGI. Inversión comprometida no equivale al costo fiscal.

Los originales nuevos se archivan en las carpetas de ejecución, deuda y transparencia; los registros adjuntos conservan URLs, hashes y errores de las demás consultas. El control completo de fuentes originales de los 135 municipios sigue siendo parcial: no se declara una certificación exhaustiva.

## Controles de funcionamiento

171 pruebas Node aprobadas. Los controles Python afectados por las nuevas fechas, las fuentes y el PDF fueron aprobados después de regenerar las correspondencias. Se ejecutaron los catorce validadores y se completan las regresiones también en GitHub antes de publicar. Pruebas de navegador a 320, 390, 768 y 1440 px: las 24 provincias en cada ancho, las 135 selecciones municipales a 390 px y tres casos a los otros anchos; sin errores de página ni desbordes. Las descargas se probaron en los tres niveles. Se revisaron visualmente los originales y las páginas afectadas. Esa revisión detectó y corrigió dos textos del PDF de deuda que aún decían octubre y una lectura que decía «aumentó» para una variación negativa; ahora mes y dirección se obtienen del dato.

Los registros de ejecución y la comprobación de publicación real se conservan en `outputs/audit-20261229` del espacio de trabajo principal. No se envió ninguna comunicación ni pedido de acceso a información pública.
