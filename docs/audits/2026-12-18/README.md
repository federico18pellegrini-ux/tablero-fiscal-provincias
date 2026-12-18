# Presupuesto bonaerense 2027 · incorporación del 18/12/2026

## Alcance verificado

Se verificaron los comunicados oficiales de sanción del Senado (noticia 18609) y Diputados (7005). Ambos informan $58,65 billones de gasto y $4,05 billones de capital; el cociente calculado sobre montos redondeados es 6,9054%, mostrado a un decimal. No se calculan ingresos, déficit, variación real ni ejecución 2027 con esta evidencia. Número de ley y promulgación permanecen nulos.

El original del proyecto PE 1/26-27 (286 páginas escaneadas, SHA-256 en data/pba_budget_2027.json) se conserva localmente en outputs/research-20261218/proyecto.pdf del espacio de trabajo principal. Se revisaron páginas seleccionadas, no todas las partidas. La página 30 identifica $2.256.109 millones en Salud como gasto no salarial, coherente con el anuncio redondeado de $2,26 billones. La imagen de esa página y los HTML oficiales se archivan en data/pba_sources/budget-2027/. Los anexos del proyecto no se presentan como texto final sancionado.

## Cambios

- Bloque propio de 2027 al comienzo de Ingresos y gasto para Buenos Aires, con acceso desde Resumen. Se oculta al seleccionar cualquiera de las otras 23 jurisdicciones.
- Tres datos destacados: gasto, capital y participación del capital. Montos en pesos corrientes de 2027, separados de cuentas devengadas 2026 y del selector de precios para las series históricas.
- Tarjetas con los programas anunciados, identificando cobertura parcial. No se suman funciones con programas ni se interpreta el anuncio educativo como gasto educativo total.
- Cambios impositivos según comunicados oficiales: alícuotas y umbrales MiPyME, regularización de agentes de recaudación y diferencia entre alícuota y monto de la boleta.
- Referencia aproximada a alrededor de $20 billones reclamados a Nación. Se conserva el registro desagregado de $19,1 billones; no se actualizan ni se suman sus componentes para forzar un nuevo total.
- Informe bonaerense mantiene tres páginas, incorpora el presupuesto en página 2 y la nueva referencia a Nación en página 3. Los otros 23 PDF mantienen sus bytes.

## Verificación

Pruebas Python completas, Node, hashes de 24 PDF y revisión visual de las páginas afectadas. Navegador Edge a 320, 390, 768 y 1440 px: montos, navegación desde Resumen, cambio de provincia, descarga y ausencia de desborde horizontal. En 390 px se recorrieron las 24 selecciones para asegurar que el bloque exclusivo de PBA no se filtre a otras provincias. La publicación se verifica después de CI y Pages; los resultados de producción se guardan en el registro final.

## Pendientes

- Texto final sancionado, anexos, número de ley y promulgación.
- Tratamiento separado del financiamiento y los fondos extraordinarios municipales: no se los considera aprobados por el solo hecho de sancionar el Presupuesto.
- Partidas por función, programa, proyecto y municipio para comparaciones homogéneas y reales.
- La ejecución de inversión por proyecto de 2026 sigue pendiente; el presupuesto de obras 2027 no reemplaza esa información.
