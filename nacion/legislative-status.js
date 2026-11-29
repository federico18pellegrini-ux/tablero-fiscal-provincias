/* Legislative progress does not silently replace the underlying budget vintage. */
fetch('data/legislative-status.json').then(r=>{if(!r.ok)throw Error('Estado legislativo');return r.json();}).then(status=>{
 const node=document.getElementById('project-legislative-status');if(!node)return;
 const date=v=>new Intl.DateTimeFormat('es-AR',{day:'2-digit',month:'2-digit',timeZone:'UTC'}).format(new Date(v+'T00:00:00Z'));
 node.textContent=`Diputados dio media sanción el ${date(status.event_date)}. Las cifras conservan el proyecto del ${date(status.figures_vintage)}; el texto aprobado sigue pendiente de conciliación. `;
 const link=document.createElement('a');link.href=status.source_url;link.textContent='Ver trámite ↗';link.target='_blank';link.rel='noopener';node.append(link);
}).catch(error=>console.warn(error.message));
