/* Legislative progress does not silently replace the underlying budget vintage. */
fetch('data/legislative-status.json').then(r=>{if(!r.ok)throw Error('Estado legislativo');return r.json();}).then(status=>{
 const node=document.getElementById('project-legislative-status');if(!node)return;
 const date=v=>new Intl.DateTimeFormat('es-AR',{day:'2-digit',month:'2-digit',timeZone:'UTC'}).format(new Date(v+'T00:00:00Z'));
 node.textContent=`${status.stage} · ${date(status.event_date)}. Las cifras conservan el proyecto del ${date(status.figures_vintage)}; el texto aprobado sigue pendiente de conciliación. `;
 const link=document.createElement('a');link.href=status.source_url;link.textContent='Ver trámite ↗';link.target='_blank';link.rel='noopener';node.append(link);
 if(status.opc_review){const text=document.createElement('span');text.style.display='block';text.textContent='Antecedente de la media sanción: la OPC identificó $3,71 billones de créditos adicionales en los artículos aprobados, con $0,05 billones de financiamiento identificado. Los totales formales no cambian: falta conciliar las planillas.';const source=document.createElement('a');source.href=status.opc_review.source_url;source.textContent='Análisis de la OPC ↗';source.target='_blank';source.rel='noopener';text.append(' ',source);node.append(text);}
 if(status.new_industries_regime){const text=document.createElement('span');text.style.display='block';text.textContent=status.new_industries_regime.note;node.append(text);}
}).catch(error=>console.warn(error.message));
