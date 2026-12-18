/* The enacted 2027 envelope is distinct from accrued 2026 execution. */
let provincialBudget2027=null,provincialBudget2027Request=null;
function budget2027Share(d){return d&&Number.isFinite(d.spending)&&d.spending>0&&Number.isFinite(d.capital)?100*d.capital/d.spending:null;}
function budget2027Amount(v){return '$'+(v/1e6).toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2})+' billones';}
function renderBudget2027(){
 const province=typeof currentProvince==='undefined'?null:currentProvince;
 for(const id of ['budget2027','budget2027Summary']){const h=document.getElementById(id);if(h)h.hidden=province!=='Buenos Aires';}
 if(province!=='Buenos Aires')return;
 if(!provincialBudget2027){
  if(!provincialBudget2027Request)provincialBudget2027Request=fetch('data/pba_budget_2027.json?v=20261218').then(r=>{if(!r.ok)throw Error('Presupuesto 2027');return r.json();}).then(d=>{provincialBudget2027=d;renderBudget2027();}).catch(()=>{provincialBudget2027Request=null;});
  return;
 }
 const d=provincialBudget2027;
 let summary=document.getElementById('budget2027Summary');
 if(!summary){summary=document.createElement('p');summary.id='budget2027Summary';summary.className='federal-note';document.getElementById('summaryView')?.append(summary);}
 summary.hidden=false;summary.replaceChildren();const link=document.createElement('a');link.href='#income';link.textContent='Presupuesto 2027 sancionado · ver gasto previsto e inversión';summary.append(link);
 let host=document.getElementById('budget2027');
 if(!host){host=document.createElement('section');host.id='budget2027';host.className='national-section completion-card';document.getElementById('incomeView')?.prepend(host);}
 host.hidden=false;host.replaceChildren();
 const title=document.createElement('h2');title.textContent='Presupuesto 2027 · Buenos Aires';host.append(title);
 budgetParagraph(host,'Sancionado el 18/12/2026 · pesos corrientes de 2027.');
 const grid=document.createElement('div');grid.className='scenario-grid';host.append(grid);
 for(const [label,value] of [['Gasto previsto',budget2027Amount(d.spending)],['Inversión de capital',budget2027Amount(d.capital)],['Capital / gasto previsto',budget2027Share(d).toLocaleString('es-AR',{maximumFractionDigits:1})+'%']]){
  const card=document.createElement('div');const heading=document.createElement('p');heading.textContent=label;const amount=document.createElement('strong');amount.textContent=value;amount.style.fontSize='1.5rem';card.append(heading,amount);grid.append(card);
 }
 budgetParagraph(host,d.reading);
 budgetParagraph(host,'Es una autorización para gastar en 2027. La ejecución 2026 que se muestra abajo conserva su período y cobertura.');
 const allocations=document.createElement('h3');allocations.textContent='Qué incluyen los montos anunciados';host.append(allocations);
 const policies=document.createElement('div');policies.className='scenario-grid';
 for(const r of d.announced_allocations){const card=document.createElement('article');const h=document.createElement('h4');h.textContent=r.label;const amount=document.createElement('strong');amount.textContent=budget2027Amount(r.amount);card.append(h,amount);budgetParagraph(card,r.scope);policies.append(card);}host.append(policies);
 budgetParagraph(host,'Los importes anunciados tienen coberturas diferentes y no se suman entre sí.');
 const tax=document.createElement('h3');tax.textContent='Qué cambia en los impuestos';host.append(tax);const list=document.createElement('ul');for(const text of d.tax_changes){const item=document.createElement('li');item.textContent=text;list.append(item);}host.append(list);
 const claim=document.createElement('h3');claim.textContent='Reclamo a Nación · alrededor de $20 billones';host.append(claim);budgetParagraph(host,d.nation_claim.note+' Se incorpora el Fondo de Recupero de Deudas del Estado Nacional.');
 budgetParagraph(host,'Pendiente: número de ley, promulgación y conciliación de los anexos finales. El financiamiento y los fondos extraordinarios municipales se verifican por separado.');
 for(const s of d.sources)managementSource(host,s.url,s.label);managementSource(host,'data/pba_budget_2027.json','Datos, alcance y documentos de origen');
}
if(typeof module!=='undefined')module.exports={budget2027Share};
