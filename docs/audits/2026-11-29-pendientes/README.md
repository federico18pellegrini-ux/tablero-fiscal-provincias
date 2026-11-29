# Cierre parcial de pendientes municipales — 29/11/2026

## Incorporado

| Municipio | Dato | Valor nominal | Fuente y ubicación |
|---|---|---:|---|
| Pila | Resultado financiero enero-junio 2026 | $95.337.830,62 | SEF oficial, CAIF p. 1; emitida el 21/10/2026, documento público id 23 del digesto |
| San Vicente | Resultado financiero enero-junio 2026 | $1.537.666.398,91 | SEF escaneada y firmada, CAIF p. 1; lectura visual, tres identidades al centavo |
| Dolores | Presupuesto original 2026 | $28.540.000.000,00 | Ordenanza 7962, art. 1 y 2, p. 1; aprobación 25/11/2025 en p. 7 |
| Saavedra | Presupuesto original 2026 | $38.825.459.824,00 | Ordenanza 7580, art. 1 y 2; sancionada 30/12/2025, digesto oficial del HCD |
| San Vicente | Presupuesto vigente anual al 30/06/2026 | $63.272.876.691,58 | SEF p. 1, columna Vigente de gastos por objeto; suma de siete componentes conciliada |

Fuentes originales nuevas conservadas con URL, tamaño, hash y ubicación en municipios/data/budget-sources/2026-11-29-followup. Saavedra: HTML original preservado byte a byte, incluido el importe numérico de $38.825.459.824,00; no se depende únicamente del texto en letras. Dolores: el buscador del HCD usa una API pública; su ordenanza se recuperó por el mismo enlace de descarga que usa la web. El documento 8008 de readecuación refiere a 2025 y NO se suma al presupuesto 2026.

Pila deja de ser ejecución parcial e ingresa al ranking semestral. Su gasto fiscal publicado es $7.552.054.366,05; el devengado presupuestario es $8.108.901.106,97. Se usa la CAIF y no se agregan aplicaciones financieras al gasto fiscal. El registro parcial anterior se conserva en previousBudgetExecutions.

San Vicente conserva su cuenta de otro período y suma el semestre común. El presupuesto vigente no se confunde con los $32.188.439.882,27 de gasto fiscal ejecutado. El presupuesto 2025 de Saavedra permanece archivado en previousRecords; no se borra su evidencia al destacar el nuevo ejercicio.

## Cobertura que cambia

- Cuentas comparables a junio: 87 → 89.
- Cuentas completas de algún período: 123 → 124 municipios. San Vicente ya tenía otro período; por eso dos incorporaciones semestrales no suman dos municipios a esta cobertura.
- Cuentas completas de otro período, sin semestre común: 36 → 35.
- Parciales: 2 → 1 (San Miguel).
- Diez municipios siguen sin cuenta completa verificada.
- Presupuesto 2026: 117 → 120; tres sólo históricos y doce sin presupuesto de algún año (15 pendientes del año objetivo).
- Ranking de presupuesto vigente con corte junio: 82 → 83; vigente con distintos cortes explícitos: 101 → 102; original: 33 → 35. No se mezclan estos grupos.

## Comprobaciones

218 pruebas Python y 169 Node aprobadas, incluido el control de tres identidades fiscales, exclusiones financieras, antigüedad de los antecedentes, hashes de originales y cobertura del ranking. Regenerados los 135 informes completos y las 135 versiones breves; revisión visual de páginas afectadas y controles de descarga y navegación a 320, 390, 768 y 1440 px. Evidencia local de ejecución y capturas: outputs/pendientes-20261129. No se afirma que todas las fuentes de los 135 municipios fueron conciliadas nuevamente.

## Búsqueda adicional y pendientes

Las consultas de los JSON adjuntos incluyen índices oficiales, enlaces alternativos y respuestas fallidas. Lomas: se recuperó por la consulta pública de la web el índice 2026 y boletines de decretos de junio, septiembre y octubre; no se tomó un decreto aislado como una cuenta fiscal. Maipú PBA: se recuperaron boletines de diciembre 2025, enero, febrero y junio 2026; el de enero no estaba enlazado en el índice. No se verificó en ellos un presupuesto anual 2026 utilizable. Se excluyó el homónimo Maipú de Mendoza. San Vicente Misiones también se excluye de las búsquedas del municipio bonaerense.

Cuentas completas pendientes: Cañuelas, Esteban Echeverría, General Paz, La Costa, Leandro N. Alem, Lomas de Zamora, Mar Chiquita, Merlo, Punta Indio y Tordillo. San Miguel: falta la clasificación económica; las planillas de objeto y programa no alcanzan para inventarla.

Presupuestos 2026 pendientes: Almirante Brown, Cañuelas, Esteban Echeverría, Ezeiza, General Arenales, Hurlingham, Ituzaingó, La Costa, Leandro N. Alem, Maipú, Marcos Paz, Navarro, Presidente Perón, Punta Indio y Tordillo. Brown: el PDF financiero sigue devolviendo 502; la cifra difundida por medios no se incorpora como presupuesto oficial. Marcos Paz: la publicación municipal describe una presentación del proyecto y un monto aproximado; no acredita por sí sola su sanción ni un total preciso.

Se mantienen los pendientes provinciales y nacionales del registro anterior. Este cambio no renueva sus fechas ni presenta como nuevo lo ya publicado. Sin solicitudes externas ni estimaciones para completar vacíos.
