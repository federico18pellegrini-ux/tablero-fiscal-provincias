# Auditoría integral — 29 de noviembre de 2026

## Cambios y alcance

- Nación: caja del SPN a octubre, con originales de Hacienda y posiciones de celdas. Octubre: resultado primario $1.931.156,3 millones; intereses netos $352.529,5 millones; resultado financiero $1.578.626,8 millones. Enero-octubre: superávit financiero $4.892.420 millones. Se preservan septiembre, la historia mensual y la comparación real enero-agosto: no se extiende una comparación interanual sin su contraparte homogénea. Las series mensuales de septiembre y octubre usan su IPC observado, con base agosto; caja SPN no se suma al devengado APN.
- RIGI: 31 proyectos únicos. Resoluciones 1983/2026 (La Rinconada) y 2027/2026 (Argentina LNG). Los dos VPU de LNG cuentan como un proyecto. Nuevos activos computables: USD 218,287463 millones y USD 50.750 millones. La Rinconada distingue inversión total de USD 230,754206 millones. Las etapas declaradas de LNG suman USD 50.749 millones; se conserva el total legal de 50.750 y se documenta el residual. No se infiere costo fiscal ni inversión anual 2027 de estas aprobaciones.
- El agregado RIGI de USD 130.385,5700392 millones conserva la precisión y las fechas de cada fuente; el registro base redondeado no se vuelve artificialmente preciso. El cronograma sectorial archivado (2027: USD 7.827 millones) permanece como base explícita de sensibilidad aduanera. No es el cronograma actualizado de las 31 aprobaciones. Falta la base por impuesto y proyecto.
- Presupuesto 2027: media sanción de Diputados el 26/11. Se conservan cifras del proyecto del 15/09; las planillas del texto aprobado no se conciliaron. No se presenta como ley sancionada.
- Buenos Aires: APNF acumulada enero-septiembre, publicación provincial III trimestre, página 14. Ingresos $32.436.458 millones; gastos $33.153.891 millones; déficit financiero $717.433 millones (2,21%); superávit primario $646.491 millones (1,99%). Se agrega en la web y PDF, separado del ranking de doce meses a junio y del análisis real de capital del primer semestre. No se deflacta el flujo de nueve meses con el IPC del último mes.
- El comparativo 2025 del nuevo documento es definitivo y difiere de vintages trimestrales anteriores. Se preservan ambos con cobertura y fuente; no se sobreescribe una serie anterior sin conciliación.
- Se corrigió una referencia reproducible en meta.json: el enlace TOP 13/11 tenía un archivo/hash de octubre. Ahora corresponde al original de 13/11; no cambian cifras.
- PDF: se preservan 24 informes provinciales de tres páginas y ficha tributaria de dos páginas. Nación incorpora caja, RIGI y etapa legislativa. Se verifican datos y descarga; se inspeccionan visualmente páginas afectadas y cuatro tamaños de navegador (320, 390, 768, 1440 px).

## Cobertura comprobada y límites

Inventario completo: 24 jurisdicciones y 135 municipios. No es conciliación de cada registro contra una nueva publicación. Las pruebas de integridad cubren archivos incorporados; la búsqueda de novedades se concentra en faltantes y fuentes oficiales listadas en los JSON adjuntos.

Municipios: 140 registros de cuentas completas incorporadas, con tres identidades fiscales sin excepciones a $0,011 de tolerancia. 87 municipios comparables a junio, 36 con cuentas completas de otro período, dos parciales (Pila y San Miguel), diez sin cuenta conciliada. No se incorporó una cuenta o presupuesto municipal nuevo en esta pasada. Presupuestos 2026: 117/135; cuatro sólo históricos y catorce ausentes (18 faltantes del año objetivo).

IPC observado hasta octubre: original INDEC sin cambios frente al corte válido anterior. Noviembre no se trata como observado. RON octubre: original de las 24 jurisdicciones sin revisión detectada. TOP conocido 13/11: original sin revisión detectada; 16 jurisdicciones llegan a octubre y ocho a septiembre. No se afirma que no haya otra publicación: el índice actual devolvió 403 y varias rutas históricas 404.

Ejecución APN octubre por función, organismo, objeto y programa ya estaba incorporada antes de esta auditoría, con snapshot 17/11. No se anuncia como nueva. Los demás conjuntos de gestión conservan fechas diferentes: renovar caja no renueva deuda, metas físicas ni ingresos de todas las fuentes. El ranking provincial conserva el corte común junio y 23 jurisdicciones comparables; La Pampa permanece separada.

## Pendientes priorizados

1. Cuentas municipales sin conciliación: Cañuelas, Esteban Echeverría, General Paz, La Costa, Leandro N. Alem, Lomas de Zamora, Mar Chiquita, Merlo, Punta Indio, Tordillo. Completar Pila y San Miguel con clasificación económica; no convertir aplicaciones financieras o pasivos anteriores en gasto corriente.
2. Presupuestos 2026 pendientes: Almirante Brown, Cañuelas, Dolores, Esteban Echeverría, Ezeiza, General Arenales, Hurlingham, Ituzaingó, La Costa, Leandro N. Alem, Maipú, Marcos Paz, Navarro, Presidente Perón, Punta Indio, Saavedra, San Vicente y Tordillo. Portales y enlaces recuperados figuran en registros adjuntos. Ezeiza publica tesorería/sumas y saldos sin apertura fiscal suficiente; Brown devuelve 502, Ituzaingó error de certificado y Tordillo timeout. No se reemplazan por cero.
3. Octubre TOP: Buenos Aires, CABA, La Pampa, La Rioja, Salta, Santa Fe, Tierra del Fuego y Tucumán. No confundir el pendiente octubre con septiembre de La Pampa, ya incorporado.
4. Tierra del Fuego: se archivó ejecución de III trimestre del portal legislativo; conciliar alcance y clasificación antes de incorporarla a comparaciones comunes.
5. Planillas de media sanción 2027, costo RIGI por impuesto y cronograma anual por proyecto. Plan sectorial vigente inaccesible (403); escenarios conservan el original archivado y supuestos explícitos.
6. Actualizar deuda nacional, metas físicas y restantes conjuntos cuando haya cortes recuperables; no extender fechas por asociación. Apertura de inversión bonaerense por proyecto sigue sin ejecución conciliada: las aperturas verificadas son económicas, funcionales y por organismo del primer semestre.

## Evidencia y reproducción

Originales nuevos incorporados: data/pba_sources/execution-pba-q3-2026.pdf, nacion/data/management-sources/imig-octubre2026.xlsx, nacion/data/rigi-sources/bo-res-1983-2026.html.txt y bo-res-2027-2026.html.txt; hashes en sus metadatos y sources.json. El ZIP original de Hacienda y páginas de búsqueda quedan en outputs/audit-20261129/sources, fuera de publicación. Registros de consultas adjuntos conservan URL, respuesta, hash y tamaño cuando pudo recuperarse el archivo.

ASAP: se consultó el informe de cumplimiento LRF a septiembre publicado el 25/11. Se usa como pista de documentación; no como medida de gestión ni sustituto de los originales fiscales municipales.

Pruebas finales y navegación: ver verification.json. Ningún faltante se completó con una estimación no identificada. No se presentaron solicitudes de acceso ni comunicaciones externas.
