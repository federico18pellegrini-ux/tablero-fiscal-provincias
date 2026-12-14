# Auditoría quincenal — 14 de diciembre de 2026

## Actualizaciones verificadas

- TOP DNAP: noviembre de Córdoba, Entre Ríos, Jujuy y Neuquén. 20 registros de impuestos nuevos y 10 revisiones de importes anteriores. Se archiva top_mensual_2026_20261214.xlsx con SHA-256 4f7bba9e80b2e127693b3822bf0aa7ec6937d740cad980a48d1d9b1a44525e80. Las correcciones provinciales previas conservan su perímetro: pesca/tasas de Santa Cruz excluidas, agosto sin repetir abril y rubros ausentes sin ceros imputados.
- Cobertura TOP: 12 jurisdicciones a noviembre, diez a octubre y CABA/Salta a septiembre. RON conserva noviembre en las 24 jurisdicciones: el archivo descargado coincide byte a byte con el original ya incorporado. Los acumulados y gráficos se regeneran desde estas fuentes.
- IPC: la serie nacional oficial sigue terminando en octubre. Se conserva la comparación real hasta octubre, separada de noviembre nominal. No se usa una estimación privada ni un dato proyectado como observado.
- APN: revisión interna 08/12/2026 de los ZIP mensual, anual y totales. Se concilian devengado y pagado por función, organismo, objeto, territorio y programa. Noviembre completo: $142.348.168,756 millones devengados y $134.673.802,485 millones pagados. Hasta 8/12, incluido diciembre parcial: $143.300.881,872 millones devengados, $141.231.057,201 millones pagados y $2.069.824,671 millones de diferencia; ejecución 85,2759%. Se conserva la comparación real enero–octubre: −0,9413%. Noviembre sigue sin ajuste real por falta de IPC. El original previo se conserva en su carpeta de corte.
- Buenos Aires: nuevo stock oficial al 30/09/2026: $18.465.134,9 millones, equivalentes a USD 12.172,1 millones a $1.517/USD. Cuatro componentes de moneda suman el total con tolerancia de $0,11 millones; frente a junio sube $514.526,5 millones. No incluye intereses devengados e impagos. Se incorpora como actualización separada al tablero y al PDF. El ranking común y el calendario valuado en junio no se sustituyen por cifras de distinto corte. Fuente: informe provincial, cuadro 1, página 5 del PDF (página interna 2). Original y hash en latest_report_stock del perfil de deuda.
- Presupuesto 2027: se incorpora el resumen oficial de la OPC sobre la media sanción. Identifica $3,71 billones de créditos adicionales en artículos, con $0,05 billones de financiamiento identificado, y advierte que los totales formales no cambian. Se agrega la explicación y vínculo en web y PDF; no se suman mecánicamente esos créditos al total del proyecto ni se distribuyen entre programas sin planillas conciliadas. El enlace PDF de la OPC devuelve 410; se conserva el HTML oficial con hash como evidencia del resumen. Continúa siendo media sanción; la base de cifras sigue siendo el proyecto del 15/09.
- RIGI: registro detallado sin cambios de hash y cronogramas sectoriales sin cambios de contenido. Se conservan 31 proyectos documentados y la diferencia con 32 aprobaciones anunciadas. No se cambia inversión comprometida por costo fiscal ni se renuevan las fechas de resolución por la fecha de consulta.
- Deuda nacional: el índice oficial continúa enlazando octubre. No se anuncia un boletín de noviembre inexistente en el índice consultado. Metas físicas y otras fuentes mantienen sus cortes propios.

## Municipios

Inventario de 135 municipios controlado por validadores y consistencia de sus PDF. La búsqueda nueva se dirigió a 25 rutas con faltantes, incluyendo Brown, Escobar y San Miguel. No aparecieron enlaces fiscales nuevos suficientes para cerrar otra cuenta o presupuesto; esta revisión de portales no demuestra inexistencia de otros documentos. Brown sigue devolviendo 502; Ituzaingó error de certificado; Tordillo 522 e índice Navarro 404. ASAP: timeout en esta consulta. Se mantienen los originales recuperados en auditorías anteriores.

Cobertura conservada: 89 cuentas a junio comparables, 35 completas de otros períodos, San Miguel parcial y diez sin cuenta completa; 120 presupuestos 2026 y quince pendientes. No se modifican cifras municipales ni se regeneran documentos como si hubiera novedades.

## Pendientes priorizados

1. Cuentas: Cañuelas, Esteban Echeverría, General Paz, La Costa, Leandro N. Alem, Lomas de Zamora, Mar Chiquita, Merlo, Punta Indio y Tordillo. Completar clasificación económica de San Miguel.
2. Presupuestos 2026: Almirante Brown, Cañuelas, Esteban Echeverría, Ezeiza, General Arenales, Hurlingham, Ituzaingó, La Costa, Leandro N. Alem, Maipú, Marcos Paz, Navarro, Presidente Perón, Punta Indio y Tordillo.
3. TOP: octubre de CABA/Salta; noviembre de las doce jurisdicciones aún rezagadas. IPC de noviembre pendiente: conservar cortes separados.
4. PBA: conciliar y transcribir el calendario gráfico del informe de septiembre antes de sustituir el calendario de junio; el documento nuevo ya está recuperado, no se considera una fuente faltante. Ejecución de inversión por proyecto sigue pendiente; aperturas por función/organismo conservan su corte.
5. Texto y planillas de media sanción 2027, costo RIGI por impuesto y cronograma por proyecto. El resumen OPC no reemplaza las planillas. No se infieren nuevas aprobaciones del conteo de prensa.
6. Comparaciones homogéneas legadas de caja y RON de la sección nacional, ARCA/APN con distintos alcances, y fuentes de metas/obras con cortes anteriores. No se actualizan por asociación con un nuevo mes de ejecución presupuestaria.

## Controles y alcance

225 pruebas Python (222 de regresión y tres nuevas), 169 pruebas Node y 14 generadores/validadores. PDF: 24 provinciales de tres páginas, seis versiones nacionales principales de 24 páginas y seis con anexo, más fichas vinculadas; verificación de huellas y visualización de páginas afectadas. Navegador en 320, 390, 768 y 1440 px: navegación, ausencia de desborde horizontal, lectura legislativa, actualización bonaerense y descarga PDF. La publicación real se verifica después de la validación de GitHub.

La consulta oficial fue dirigida a los conjuntos y pendientes descritos; no certifica cada registro de las 24 jurisdicciones y 135 municipios contra una publicación nueva. Los archivos de consultas adjuntos registran URL, errores, hash y enlaces. No se enviaron solicitudes de acceso a información ni comunicaciones externas.
