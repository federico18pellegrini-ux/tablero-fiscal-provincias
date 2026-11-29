/* Provincial updates have their own period and never replace the common ranking. */
let pbaExecutionLatest=null,pbaExecutionRequest=null;
let pbaRecentExecution=null;
if(typeof Chart!=='undefined')Chart.defaults.font.size=14;
function renderLatestPbaUpdate(){
 let note=document.getElementById('pbaLatestSummary');
 if(currentProvince!=='Buenos Aires'){if(note)note.hidden=true;const recent=document.getElementById('pbaRecentExecution');if(recent)recent.hidden=true;return;}
 if(!pbaExecutionLatest){
  if(!pbaExecutionRequest)pbaExecutionRequest=Promise.all(['pba_execution_latest','pba_execution_q3'].map(file=>fetch(`data/${file}.json?v=20261129`).then(r=>{if(!r.ok)throw Error('PBA execution');return r.json();}))).then(([semester,recent])=>{pbaExecutionLatest=semester;pbaRecentExecution=recent;renderBudgetExecution();}).catch(()=>{pbaExecutionRequest=null;});
  return;
 }
 if(!note){note=document.createElement('p');note.id='pbaLatestSummary';note.className='latest-update';document.querySelector('#governorRoom > .profile-reading')?.after(note);}
 note.hidden=false;
 const row=pbaRecentExecution.rows.find(r=>r.year===2026);
 note.replaceChildren();const title=document.createElement('strong');title.textContent='Último dato · enero–septiembre 2026: ';
 const value=document.createElement('span');value.className='negative-value';value.textContent='déficit de '+fnum(Math.abs(row.financial_pct))+'% de los ingresos.';
 const link=document.createElement('button');link.type='button';link.className='text-action';link.textContent='Ver los nueve meses →';link.onclick=()=>{applyDashboardView('income');document.getElementById('pbaRecentExecution')?.scrollIntoView({behavior:'smooth',block:'start'});};
 note.append(title,value,document.createTextNode(' '),link);
 let host=document.getElementById('pbaRecentExecution');
 if(!host){host=document.createElement('section');host.id='pbaRecentExecution';host.className='national-section completion-card';document.getElementById('incomeView').prepend(host);}
 host.hidden=false;host.replaceChildren();const heading=document.createElement('h2');heading.textContent='Buenos Aires · avance a septiembre';host.append(heading);
 budgetParagraph(host,'Enero–septiembre 2026 · APNF · millones de pesos corrientes. No reemplaza el ranking común a junio.');
 budgetParagraph(host,`Antes de intereses quedaron $${fnum(row.primary/1e6)} billones (${fnum(row.primary_pct)}% de los ingresos). Los intereses fueron $${fnum(row.interest/1e6)} billones y el cierre terminó con un déficit de ${fnum(Math.abs(row.financial_pct))}%. El gasto de capital representa ${fnum(row.capital_pct)}% del gasto total.`,'profile-reading');
 host.append(completionTable('Nueve meses acumulados · pesos corrientes',['Concepto','2025','2026'],[['Ingresos','income'],['Gasto total','spending'],['Resultado primario','primary'],['Resultado financiero','financial'],['Gasto de capital','capital']].map(([label,key])=>[label,...pbaRecentExecution.rows.map(r=>fnum(r[key]))])));
 host.querySelectorAll('td').forEach(td=>{if(td.textContent.startsWith('-'))td.classList.add('negative-value');});
 const source=document.createElement('a');source.href=pbaRecentExecution.source.url+'#page=14';source.textContent='Ejecución oficial · cuadro de la página 14 ↗';source.target='_blank';source.rel='noopener';host.append(source);
}
