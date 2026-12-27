/* Original project comparisons and verified legislative findings have separate scopes. */
Promise.all(['legislative-status.json','budget-final-review.json'].map(name=>fetch('data/'+name).then(r=>{if(!r.ok)throw Error('Estado legislativo');return r.json();}))).then(([status,review])=>{
 const node=document.getElementById('project-legislative-status');if(!node)return;
 const date=v=>new Intl.DateTimeFormat('es-AR',{day:'2-digit',month:'2-digit',timeZone:'UTC'}).format(new Date(v+'T00:00:00Z'));
 const money=v=>new Intl.NumberFormat('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2}).format(v/1e12);
 node.textContent=`${status.stage} · ${date(status.event_date)}. Las comparaciones conservan el proyecto del ${date(status.figures_vintage)}. `;
 const detail=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Qué verificamos del texto legislativo';detail.append(summary);
 const p=document.createElement('p');p.textContent=`Administración Nacional: $${money(review.expenditure.total)} billones de gasto y $${money(review.resources.total)} billones de recursos, en pesos corrientes de 2027. Los cinco grandes destinos coinciden con el proyecto al redondeo publicado.`;detail.append(p);
 const u=document.createElement('p');u.textContent=review.universities.reading;detail.append(u);
 const prior=document.createElement('p');prior.textContent='Antecedente OPC de la media sanción: $3,71 billones de créditos adicionales y $0,05 billones de financiamiento identificado; no se suman automáticamente al texto final.';detail.append(prior);
 const scope=document.createElement('p');scope.textContent='Control parcial: artículos 1, 2 y 11. Queda por conciliar el detalle de partidas y verificar la promulgación.';detail.append(scope);
 const link=document.createElement('a');link.href=review.source.url;link.textContent='Texto oficial del Senado ↗';link.target='_blank';link.rel='noopener';detail.append(link);node.append(detail);
}).catch(error=>console.warn(error.message));
