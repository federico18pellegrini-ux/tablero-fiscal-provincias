/* All displayed money is stored in ARS millions. No figures from the reference site. */
(() => {
  'use strict';
  const M=window.BudgetMath, $=id=>document.getElementById(id);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const nf=(v,d=1)=>new Intl.NumberFormat('es-AR',{minimumFractionDigits:d,maximumFractionDigits:d}).format(v);
  const pct=v=>M.finite(v)?`${v>0?'+':''}${nf(v)}%`:'Sin comparación';
  const sign=v=>!M.finite(v)?'':v<0?'negative':v>0?'positive':'';
  const currency=v=>v<0?'−$':'$';
  const money=v=>!M.finite(v)?'Sin dato':Math.abs(v)>=1e6?`${currency(v)}${nf(Math.abs(v)/1e6)} billones`:Math.abs(v)>=1000?`${currency(v)}${nf(Math.abs(v)/1000)} mil millones`:`${currency(v)}${nf(Math.abs(v),0)} ${Math.abs(v)===1?'millón':'millones'}`;
  const short=v=>!M.finite(v)?'—':Math.abs(v)>=1e6?`${currency(v)}${nf(Math.abs(v)/1e6)} bill.`:Math.abs(v)>=1000?`${currency(v)}${nf(Math.abs(v)/1000)} mil M`:`${currency(v)}${nf(Math.abs(v),0)} M`;
  const params=new URLSearchParams(location.search);
  const state={price:params.get('precios')==='nominal'?'nominal':'real',base:['law','current','closing'].includes((params.get('base')||params.get('referencia')))?(params.get('base')||params.get('referencia')):'current',lens:['topics','jurisdictions','functions','geographies'].includes(params.get('vista'))?params.get('vista'):'topics',rank:'jurisdictions',history:'amount',province:params.get('provincia')||'',programLimit:16};
  let D,E,G,dataHash,reportManifest;
  const openPrograms=new Set();
  if(params.get('programa'))openPrograms.add(params.get('programa'));
  $('program-search').value=params.get('buscar')||'';
  const baseLabel=()=>({law:'Inicial 2026',current:'Vigente 2026 · 15/09',closing:'Cierre estimado 2026'})[state.base];
  const unit=()=>state.price==='real'?'Pesos de agosto 2026 · escenario':'Pesos corrientes';
  const val=(v,year=2027)=>M.price(v,year,state.price,D.deflator.annual_factors);
  const ch=r=>M.change(val(r.project),val(r[state.base],2026));
  const diff=r=>M.delta(val(r.project),val(r[state.base],2026));
  const source=(name,page)=>{const s=[...D.sources,...(D.program_join?.sources||[])].find(s=>s.file===name);return s?`${s.url}${page?'#page='+page:''}`:'https://www.mecon.gob.ar/onp/presupuestos/2027';};
  const origin=(file,page,label='Documento oficial ↗')=>`<a href="${esc(source(file,page))}" target="_blank" rel="noopener">${label}</a>`;
  const byProject=a=>[...a].sort((a,b)=>(b.project??-1)-(a.project??-1));
  const width=(v,max)=>M.finite(v)&&max>0?Math.max(0,Math.min(100,v/max*100)):0;
  const comparisons=row=>`<div class="base-comparisons"><div class="comparison-head"><span>Base 2026</span><span>En pesos</span><span>Real</span></div>${M.comparisonRows(row,D.deflator.annual_factors).map(r=>`<button type="button" data-select-base="${r.base}" aria-pressed="${r.base===state.base}"><span>${({law:'Inicial',current:'Vigente · 15/09',closing:'Cierre estimado'})[r.base]}</span><span data-label="En pesos" class="${sign(r.nominal)}">${M.finite(r.nominal)?pct(r.nominal):'—'}</span><strong data-label="Real" class="${sign(r.real)}">${M.finite(r.real)?pct(r.real):'—'}</strong></button>`).join('')}</div>`;
  function readingControls(){
    const page=M.pageForAnchor(location.hash.slice(1));
    document.body.classList.toggle('management-active',page==='ejecucion');
    document.querySelector('.controls').hidden=location.hash==='#metodo';
    $('base-select').closest('label').hidden=!['resumen','presupuesto'].includes(page)||location.hash==='#carteras'||location.hash.startsWith('#politica-');
    $('base-select').value=state.base;
    $('unit-context').textContent=state.price==='real'?(location.hash==='#historia-ejecucion'?'Pesos de agosto 2026, con IPC promedio anual observado.':page==='ejecucion'?'Cambios reales con IPC observado. Las etapas del presupuesto conservan pesos corrientes.':'Pesos de agosto 2026 · escenario de inflación.'):'Montos de cada año, sin descontar inflación.';
    if(location.hash==='#provincias-nacion'&&state.price==='real')$('unit-context').textContent='Recursos nacionales a precios de agosto de 2026. Transferencias, gasto localizado y proyecto siguen en pesos corrientes.';
  }
  function sync(){
    document.querySelectorAll('[data-price],[data-base],[data-lens],[data-rank],[data-history]').forEach(b=>{const k=['price','base','lens','rank','history'].find(k=>b.dataset[k]);b.setAttribute('aria-pressed',String(state[k]===b.dataset[k]));});
    const u=new URL(location.href);
    // Keep default views at /nacion/ without losing explicit filters or anchors.
    u.searchParams.delete('referencia');
    for(const [key,value,defaultValue] of [['precios',state.price,'real'],['base',state.base,'current'],['vista',state.lens,'topics']]){
      if(value===defaultValue)u.searchParams.delete(key);
      else u.searchParams.set(key,value);
    }
    if(state.province)u.searchParams.set('provincia',state.province);else u.searchParams.delete('provincia');history.replaceState(null,'',u);
    readingControls();
    window.dispatchEvent(new CustomEvent('national:state',{detail:{price:state.price,base:state.base}}));
    document.querySelectorAll('.base-key').forEach(el=>el.textContent=baseLabel());
  }
  function pair(name,a,b,max,changeText='',changeClass='',unitType='money'){
    const format=v=>unitType==='share'?`${nf(v)}%`:short(v), title=v=>unitType==='share'?`${nf(v)}% del total`:money(v);
    return `<div class="bar-row"><div class="bar-heading"><span>${esc(name)}</span><span class="${changeClass}">${esc(changeText)}</span></div><div class="bar-pair"><div class="bar-line"><div class="plot"><div class="bar" style="width:${width(a,max)}%" title="${esc(baseLabel()+': '+(M.finite(a)?title(a):'Sin dato'))}"></div></div><span>${M.finite(a)?format(a):'—'}</span></div><div class="bar-line project"><div class="plot"><div class="bar" style="width:${width(b,max)}%" title="${esc('Proyecto 2027: '+(M.finite(b)?title(b):'Sin dato'))}"></div></div><span>${M.finite(b)?format(b):'—'}</span></div></div></div>`;
  }
  function hero(){
    const amount=val(D.total.project), change=ch(D.total);
    $('headline-total').innerHTML=`$${nf(amount/1e6)} <small>billones</small>`;
    $('headline-unit').textContent=`Proyecto 2027 · ${unit()}`;
    const o=M.budgetOverview(D.total,state.base,D.deflator.annual_factors);
    const comparisonLabel=({law:'el presupuesto inicial de 2026',current:'el presupuesto vigente de 2026 al 15/09',closing:'el cierre estimado de 2026'})[state.base];
    $('overview-title').textContent=o.realChange<0?'El presupuesto pierde poder de compra.':'El gasto crece. La inflación achica esa suba.';
    $('headline-reading').innerHTML=`Comparado con ${comparisonLabel}, el proyecto ${o.nominalChange<0?'baja':'sube'} <strong>${nf(Math.abs(o.nominalChange))}% en pesos</strong>. Al descontar la inflación del escenario, ${o.realChange<0?'la caída es':'el aumento queda en'} <strong>${nf(Math.abs(o.realChange))}%</strong>. La diferencia importa: una cosa es asignar más pesos y otra es cuánto permiten financiar.`;
    $('headline-change').textContent=pct(change);$('headline-change').className=sign(change);
    $('headline-base').textContent=`frente a ${baseLabel().toLowerCase()} · ${state.price==='real'?'variación real':'variación nominal'}`;
    const actualExecution=E.execution.find(r=>r.name==='Administración Nacional');
    const executionRatio=M.ratio(actualExecution.months.reduce((sum,r)=>sum+r.accrued,0),actualExecution.current);
    const social=D.functions.find(f=>f.name==='Seguridad Social');
    $('overview-stats').innerHTML=`<article class="overview-stat comparison-stat"><h3>Cómo cambia según la base</h3>${comparisons(D.total)}<p class="note">Real: ajustado por inflación. Inicial: al comenzar el año. Vigente: autorización al corte. Cierre: estimación para terminar 2026.</p></article>`+[['Seguridad social',`${nf(M.ratio(social.project,D.total.project))}%`,'','del gasto propuesto. Incluye jubilaciones, pensiones y otras prestaciones.','distribucion','Ver la distribución'],['Ejecución 2026',`${nf(executionRatio)}%`,'',`del presupuesto vigente devengado al ${E.cutoff.split('-').reverse().join('/')}. ${actualExecution.months.some(r=>r.partial)?'El último mes es parcial.':''}`,'ejecucion','Seguir la ejecución']].map(([label,value,cls,detail,anchor,link])=>`<article class="overview-stat"><h3>${label}</h3><span class="stat-value ${cls}">${value}</span><p>${detail}</p><a href="#${anchor}">${link} →</a></article>`).join('');
    $('real-note').hidden=state.price!=='real';
  }
  const topicText={t0:'Jubilaciones, pensiones y otras prestaciones de la seguridad social. Es el principal componente del gasto.',t1:'Atención, prevención y programas sanitarios de alcance nacional.',t2:'Incluye educación superior, políticas educativas y cultura. El gasto educativo de provincias queda fuera de este universo.',t3:'Transferencias sociales y políticas de empleo. Su alcance depende de los beneficiarios y las prestaciones financiadas.',t4:'Investigación, desarrollo y organismos del sistema científico.',t5:'Defensa nacional, seguridad interior, sistema penal e inteligencia.',t6:'Energía, combustibles y minería, incluidos los subsidios presupuestados en estas funciones.',t7:'Infraestructura, servicios y políticas de transporte.',t8:'Vivienda, agua, saneamiento y cuidado ambiental.',t9:'Políticas productivas, regulación económica y comunicaciones.',t10:'Administración de justicia. No incluye toda la política de seguridad.',t11:'Funciones legislativas, administración pública, relaciones interiores y exteriores y controles.',t12:'Intereses y gastos del servicio de la deuda. Las amortizaciones de capital son aplicaciones financieras y no integran este total.'};
  function detailsFor(r,lens=state.lens){
    let text='',items=[];
    if(lens==='topics'){text=topicText[r.id];items=D.functions.filter(f=>r.functions.includes(f.id));}
    if(lens==='jurisdictions'){text=r.note||'Las siguientes partidas pertenecen a esta jurisdicción en el proyecto 2027.';items=byProject(D.programs.filter(p=>p.jurisdiction===r.name));}
    if(lens==='functions'){text='La función clasifica el objetivo del gasto. Este mismo dinero también aparece agrupado por ministerio: son distintas lecturas, no importes que deban sumarse.';}
    if(lens==='geographies'){text='Gasto nacional localizado presupuestariamente en esta jurisdicción. No equivale a fondos transferidos al gobierno provincial.';items=byProject(D.works.filter(w=>w.province===r.name));}
    return `<p>${esc(text)}</p>${items.map(x=>`<div class="mini-row"><span>${esc(x.name)}</span><strong>${short(val(x.project))}</strong></div>`).join('')}${r.source?`<p class="note">${origin(r.source,r.page)}</p>`:''}`;
  }
  let budgetMetric='change',budgetSort='cuts';
  function budgetRows(rows,lens,metric){
    const values=rows.map(r=>metric==='change'?ch(r):metric==='share'?M.ratio(r.project,D.total.project):val(r.project));
    const max=Math.max(1,...values.filter(M.finite).map(Math.abs));
    return rows.map((r,i)=>{const v=values[i],signed=metric==='change',w=M.finite(v)?Math.abs(v)/max*(signed?50:100):0,left=signed?(v<0?50-w:50):0;
      const shown=metric==='change'?pct(v):metric==='share'?pct(v):money(v);
      return `<details class="budget-row"><summary><span class="budget-name">${esc(r.name)}</span><span class="budget-meter${signed?' signed':''}" aria-hidden="true"><i class="${v<0?'negative':''}" style="left:${left}%;width:${w}%"></i></span><span class="budget-value ${metric==='change'?sign(v):''}">${shown}<small>${metric==='change'?(state.price==='real'?'variación real':'variación nominal'):metric==='share'?'del total':'proyecto 2027'}</small></span></summary><div class="budget-row-content"><div class="budget-row-context"><span>Proyecto 2027: ${money(val(r.project))}</span><span>${nf(M.ratio(r.project,D.total.project))}% del total · ${esc(unit())}</span></div>${comparisons(r)}${detailsFor(r,lens)}</div></details>`;
    }).join('');
  }
  function distribution(){
    const lens=state.lens==='geographies'?'topics':state.lens;
    const rows=D[lens].filter(r=>M.finite(r.project)).slice();
    const sortable=r=>ch(r);
    rows.sort((a,b)=>budgetSort==='name'?a.name.localeCompare(b.name,'es'):budgetSort==='amount'?b.project-a.project:!M.finite(sortable(a))?1:!M.finite(sortable(b))?-1:budgetSort==='increases'?sortable(b)-sortable(a):sortable(a)-sortable(b));
    const up=rows.filter(r=>M.finite(ch(r))&&ch(r)>0).length,down=rows.filter(r=>M.finite(ch(r))&&ch(r)<0).length;
    const unavailable=rows.filter(r=>!M.finite(ch(r))).length;
    const label={topics:'temas',jurisdictions:'organismos',functions:'funciones'}[lens];
    $('distribution-title').textContent=`${up} de ${rows.length} ${label} suben ${state.price==='real'?'en términos reales':'en pesos'}`;
    $('distribution-note').textContent=`${down} bajan${unavailable?' · '+unavailable+' sin base comparable':''} · Base: ${baseLabel()} · ${state.price==='real'?'Variación real':'Variación en pesos'}`;
    $('composition').innerHTML=byProject(rows).map(r=>`<span style="width:${width(r.project,D.total.project)}%" title="${esc(r.name)}: ${nf(M.ratio(r.project,D.total.project))}%"></span>`).join('');
    $('cards').innerHTML=budgetRows(rows,lens,budgetMetric);
    window.NationalNavigation?.updateHeading();
    $('budget-metric').value=budgetMetric;$('budget-sort').value=budgetSort;
    $('geography-cards').innerHTML=budgetRows(byProject(D.geographies.filter(r=>M.finite(r.project))),'geographies','amount');
  }
  function buildMap(){
    const max=Math.max(...D.works_geographies.map(r=>r.project));
    // Keep all source polygons; remote South Atlantic islands occupy a labelled inset.
    const mapPath=f=>f.province!=='Tierra del Fuego'?f.path:(f.path.match(/M[^M]+/g)||[]).map(part=>Number(part.match(/^M([\d.]+)/)?.[1])>300?part.replace(/([ML])([\d.]+),([\d.]+)/g,(_,command,x,y)=>`${command}${(170+(Number(x)-350)*.6).toFixed(2)},${(602+(Number(y)-550)*.35).toFixed(2)}`):part).join('');
    $('map').innerHTML=`<svg viewBox="0 0 300 665" role="group" aria-label="Mapa de obras por provincia, con islas del Atlántico Sur en recuadro">${G.features.map(f=>{const r=D.works_geographies.find(r=>r.name===f.province);return `<path d="${esc(mapPath(f))}" data-province="${esc(f.province)}" tabindex="0" role="button" aria-label="${esc(f.province)}: ${r?money(val(r.project)):'sin partida localizada'}" style="fill-opacity:${r?.project?.toString()?0.28+0.72*Math.sqrt(r.project/max):.18}"><title>${esc(f.province)} · ${r?money(val(r.project)):'sin dato'}</title></path>`;}).join('')}<rect x="158" y="580" width="128" height="76" fill="none" stroke="var(--border)"/><text x="164" y="594" fill="var(--muted)" font-size="8">Islas del Atlántico Sur · recuadro</text></svg>`;
    $('map').querySelectorAll('[data-province]').forEach(p=>{p.addEventListener('click',()=>selectProvince(p.dataset.province));p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectProvince(p.dataset.province);}});});
  }
  function selectProvince(name){const matched=window.nationalManagementContext?.provinces.comparison.find(r=>r.provincia===name);const u=new URL(location.href);if(matched)u.searchParams.set('distrito',matched.provincia_id);else u.searchParams.delete('distrito');history.replaceState(null,'',u);state.province=name;$('province').value=name;sync();works();}
  function works(){
    const q=fold($('work-search').value),packageWorks=window.nationalDecisionContext?.works,byId=new Map(packageWorks?.rows.map(w=>[w.id,w.funding])||[]);$('work-funding').disabled=!packageWorks;const filter=$('work-funding').value;const rows=byProject(D.works.filter(w=>(!state.province||w.province===state.province)&&fold([w.name,w.entity,w.jurisdiction,w.province].join(' ')).includes(q)&&(filter==='all'||window.NationalDecisionMath.fundingMatches(byId.get(w.id),filter))));
    $('works-reading').innerHTML=`<strong>${D.works.length} partidas</strong> de proyectos de inversión por <strong>${money(val(D.works_total))}</strong> en el proyecto 2027. Buscá qué obras tienen presupuesto en cada provincia.`;
    const sum=rows.reduce((a,r)=>a+r.project,0);
    $('works-count').textContent=`${rows.length} partidas · ${money(val(sum))}${state.province?' · '+state.province:''}`;
    $('works-list').innerHTML=rows.length?rows.map(w=>`<details class="work"><summary><small>${esc(w.province)} · ${esc(w.entity)}</small><h3>${esc(w.name)}</h3><span class="amount">${money(val(w.project))}</span></summary><div class="work-detail">${byId.has(w.id)?`<p class="work-funding">${Object.entries(byId.get(w.id)).filter(([k,v])=>v>0&&!['total','internas','externas'].includes(k)).map(([k,v])=>`${esc(packageWorks.columns[k])}: ${money(val(v))}`).join('<br>')}</p>`:''}<small>${origin(w.source,w.page,'Ver partida ↗')}${w.id===packageWorks?.pilot?.project?.id?' · <a href="#obra-ra10">Ver ficha completa →</a>':''}</small></div></details>`).join(''):'<p class="empty">No hay partidas que coincidan con esta búsqueda.</p>';
    $('map').querySelectorAll('[data-province]').forEach(p=>{const active=p.dataset.province===state.province;p.classList.toggle('selected',active);p.setAttribute('aria-pressed',String(active));});
  }
  function programEvidence(p){
    const context=p.comparison_context;
    const reading=context?`<p class="program-context"><strong>Qué explica el cambio.</strong> ${esc(context.text)} ${origin(context.source,context.page,'Ver la apertura oficial ↗')}</p>`:'';
    const legal=(D.program_join.legal_evidence||[]).filter(e=>e.ids.includes(p.id)).map(e=>` · <a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.title)} ↗</a>`).join('');
    const evidence=p.match_note?`<p class="note program-link-note">${esc(p.match_note)} <a href="${esc(p.match_source.url)}#page=${p.match_source.page}" target="_blank" rel="noopener">Ver correspondencia ↗</a>${legal}</p>`:'';
    const review=p.review&&!p.matched?`<p class="program-context"><strong>${p.review.status==='new_opening'?'Nueva apertura presupuestaria.':'Cambió el contenido de la partida.'}</strong> ${esc(p.review.reason)}</p><p class="note">Para comparar por separado falta: ${esc(p.review.needed)} ${reviewSources(p.review)}</p>`:'';
    const group=D.program_join.groups?.find(g=>g.id===p.review?.group);
    return reading+evidence+review+(group?groupComparison(group):'');
  }
  function reviewSources(r){
    return [...r.evidence.map(e=>origin(e.source,e.pages[0],`${e.source.startsWith('D26')?'2026':'2027'} · p. ${e.pages[0]} ↗`)),...(D.program_join.legal_evidence||[]).filter(e=>e.ids.includes(r.id)).map(e=>`<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.title)} ↗</a>`)].join(' · ');
  }
  function groupComparison(g){
    return `<div class="program-group" data-program-group="${esc(g.id)}"><h4>${esc(g.name)}</h4><p>${esc(g.note)}</p><dl><dt>Vigente 2026 · 15/09</dt><dd>${short(val(g.current,2026))}</dd><dt>Proyecto 2027</dt><dd>${short(val(g.project))}</dd></dl>${comparisons(g)}<p class="note">${unit()}. Comparación del conjunto: incluye esta partida y no se suma a ella.</p></div>`;
  }
  function programs(){
    const q=$('program-search').value;const rows=byProject(D.programs.filter(p=>M.matchesSearch(p,q)));
    for(const p of openPrograms){const index=rows.findIndex(r=>r.id===p);if(index>=state.programLimit)state.programLimit=index+1;}
    $('program-count').textContent=`${rows.length} de ${D.programs.length} partidas programáticas · proyecto 2027`;
    $('program-list').innerHTML=rows.slice(0,state.programLimit).map(p=>{const slug=window.nationalDecisionContext?.policies.find(policy=>policy.program.id===p.id)?.slug;return `<details class="program" data-program-id="${esc(p.id)}" ${openPrograms.has(p.id)?'open':''}><summary><span class="program-name">${esc(p.name)}<small>${esc(p.entity)} · ${esc(p.jurisdiction)}${p.project_code?` · Programa ${p.project_code}`:''}</small></span><span class="program-amount">${short(val(p.project))}<small>Ver detalle +</small></span></summary><div class="program-detail"><p>El proyecto asigna <strong>${money(val(p.project))}</strong>. ${p.matched?'Las variaciones muestran tanto el cambio en pesos como su poder de compra.':'Su apertura cambió entre años; el detalle explica cómo leerla.'}</p>${programEvidence(p)}${p.matched?comparisons(p):''}<dl><dt>Inicial 2026</dt><dd>${short(val(p.law,2026))}</dd><dt>Vigente 2026 · 15/09</dt><dd>${short(val(p.current,2026))}</dd><dt>Proyecto 2027</dt><dd>${short(val(p.project))}</dd><dt>Ejecución 2026 · nominal</dt><dd>${M.ratio(p.accrued,p.current)===null?'—':nf(M.ratio(p.accrued,p.current))+'%'}</dd></dl><p class="note">${unit()}. — = sin comparación publicada. ${origin(p.source,p.page)}</p><div class="decision-links">${slug?`<a href="#politica-${slug}">Ver presupuesto, pagos y prestaciones →</a>`:''}<button class="button button-quiet" data-copy-program="${esc(p.id)}">Copiar enlace</button></div><p class="copy-status" role="status"></p></div></details>`;}).join('')||'<p class="empty">No encontramos coincidencias. Probá con otra palabra.</p>';
    $('program-list').querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{
      if(!el.isConnected)return;
      const id=el.dataset.programId;if(el.open)openPrograms.add(id);else openPrograms.delete(id);
    }));
    $('program-more').hidden=rows.length<=state.programLimit;
  }
  function scale(){
    const interest=D.functions.find(f=>f.name==='Servicio de la Deuda Pública (intereses y gastos)');
    const items=[['Intereses de la deuda',`${nf(M.ratio(interest.project,D.total.project))}%`,'del gasto propuesto. Son intereses y gastos de la deuda, sin devolución de capital.'],['Gasto de capital',`${nf(M.ratio(3768279,D.total.project))}%`,'del total. Incluye inversión real, transferencias de capital e inversión financiera.'],['Inflación prevista','18,0%','Diciembre de 2027 contra diciembre de 2026. Este supuesto influye en cuánto alcanza el presupuesto.']];
    $('scale').innerHTML=items.map(([a,b,c])=>`<article class="scale-item"><h3>${a}</h3><div class="metric">${b}</div><p>${c}</p></article>`).join('');
  }
  function comparison(){
    const rows=byProject(D.jurisdictions);const max=Math.max(...rows.flatMap(r=>[val(r.project)||0,val(r[state.base],2026)||0]));
    $('base-note').textContent=({law:'Inicial: crédito presupuestado que publica Presupuesto Abierto para 2026.',current:'Vigente: autorización actual, después de las modificaciones presupuestarias. Corte 15/09/2026.',closing:'Cierre estimado: base 2026 de los cuadros comparativos del proyecto 2027. No es el crédito vigente ni lo ejecutado.'})[state.base]+' · '+unit()+'.';
    $('comparison-chart').innerHTML=rows.map(r=>pair(r.name,val(r[state.base],2026),val(r.project),max,pct(ch(r)),sign(ch(r)))).join('');
    $('purpose-chart').innerHTML=byProject(D.purposes).map(p=>{const a=M.ratio(p[state.base],D.total[state.base]),b=M.ratio(p.project,D.total.project),delta=M.delta(b,a);return `<details class="purpose"><summary>${esc(p.name)}</summary>${D.functions.filter(f=>f.purpose===p.id).map(f=>`<div class="mini-row"><span>${esc(f.name)}</span><strong>${nf(M.ratio(f.project,D.total.project))}% del total</strong></div>`).join('')}</details>${pair('',a,b,100,delta===null?'Sin comparación':`${delta>0?'+':''}${nf(delta)} pp`,sign(delta),'share')}`;}).join('');
  }
  function changes(){
    const all=D[state.rank];const rows=all.filter(r=>M.finite(diff(r)));const up=[...rows].filter(r=>diff(r)>0).sort((a,b)=>diff(b)-diff(a)).slice(0,5);const down=[...rows].filter(r=>diff(r)<0).sort((a,b)=>diff(a)-diff(b)).slice(0,5);
    const list=(label,rows)=>`<div><h3>${label}</h3>${rows.length?rows.map(r=>`<article class="change-row"><strong class="${sign(diff(r))}">${diff(r)>0?'+':''}${short(diff(r))}</strong><p>${esc(r.name)}</p>${r.comparison_context?'<p class="note">El 99,3% del proyecto corresponde a actos electorales.</p>':''}<small>${pct(ch(r))} respecto de ${esc(baseLabel().toLowerCase())}</small></article>`).join(''):'<p class="empty">No hay variaciones en este sentido entre las partidas comparables.</p>'}</div>`;
    $('changes').innerHTML=list('Mayores subas',up)+list('Mayores bajas',down);
    $('ranking-note').textContent=`${unit()} · ${rows.length} partidas comparables de ${all.length}. ${state.rank==='programs'&&state.base==='closing'?'El anexo programático no publica una base de cierre 2026; elegí Inicial o Vigente en la sección V.':'Las partidas sin correspondencia verificada quedan fuera del ranking.'} Los colores indican aumento o reducción del monto; no califican la calidad del gasto.`;
  }
  function resources(){
    const rows=byProject(D.resources),max=Math.max(...rows.map(r=>val(r.project)));
    $('resources-reading').innerHTML=`El proyecto estima <strong>${money(val(D.resources_total))}</strong> de ingresos corrientes y de capital. Esta clasificación incluye rentas de la propiedad; por eso no coincide con el total consolidado que excluye rentas del FGS y del BCRA.`;
    $('resources-chart').innerHTML=rows.map(r=>`<div class="bar-row"><div class="bar-heading"><span>${esc(r.name)}</span><span>${nf(M.ratio(r.project,D.resources_total))}%</span></div><div class="bar-line project"><div class="plot"><div class="bar" style="width:${width(val(r.project),max)}%" title="${esc(money(val(r.project)))}"></div></div><span>${short(val(r.project))}</span></div></div>`).join('');
    const pension=D.functions.find(f=>f.name==='Seguridad Social'),contrib=rows.find(r=>r.name.startsWith('Aportes'));
    $('pension-reading').innerHTML=`<p><strong>Los aportes no son el único sostén de la seguridad social.</strong> El proyecto prevé ${money(val(contrib.project))} de aportes y contribuciones y ${money(val(pension.project))} de gasto en la función Seguridad Social. El resto se financia también con impuestos y otros recursos. Esta relación orienta sobre la escala; no mide por sí sola el déficit de ANSES.</p>`;
  }
  function macro(){
    $('macro-table').innerHTML=`<table><caption class="sr-only">Supuestos oficiales del Mensaje del presupuesto</caption><thead><tr><th>Variable</th><th>2025</th><th>2026</th><th>2027</th></tr></thead><tbody>${D.macro.map(r=>`<tr><td>${esc(r.name)}</td>${r.values.map((v,i)=>`<td class="${v<0?'negative':i===2?'project-col':''}">${r.unit==='ARS/USD'?'$':''}${nf(v)}${r.unit==='%'?'%':''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  function historyChart(){
    const rows=D.history,max=Math.max(...rows.map(r=>val(r.amount,r.year)));
    $('history-chart').innerHTML=rows.map(r=>{const v=val(r.amount,r.year);return `<div class="history-item"><div><strong>${r.year}</strong><small>${esc(r.stage)}</small></div><div><div class="bar-line ${r.year===2027?'project':''}"><div class="plot"><div class="bar" style="width:${width(v,max)}%"></div></div><span>${short(v)}</span></div></div></div>`;}).join('');
    $('history-note').textContent=`${unit()}. 2023–2025: ejecución observada, conciliada con los totales presupuestarios. 2026–2027: autorización y proyecto.${state.price==='real'?' El ajuste anual usa IPC promedio; 2026 y 2027 incluyen el escenario de inflación.':''}`;
  }
  function execution(){
    const months=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
    const r=E.execution.find(r=>r.name===$('execution-jurisdiction').value)||E.execution[0],cum=M.cumulative(r.months),total=cum.at(-1).cumulative,percent=M.ratio(total,r.current);
    const lastMonth=months[cum.at(-1).month-1],lastReal=cum.filter(m=>M.finite(m.real)).at(-1);
    $('execution-period-note').textContent=`Corte: ${E.cutoff.split('-').reverse().join('/')}. ${cum.at(-1).partial?lastMonth+' es parcial. ':''}El porcentaje compara gasto devengado nominal acumulado con el crédito vigente al corte. El ritmo no es uniforme durante el año.`;
    $('execution-reading').innerHTML=`<div class="metric">${nf(percent)}%</div><p>Se reconocieron gastos por <strong>${money(total)}</strong> sobre ${money(r.current)} de crédito vigente. Por cada $100 autorizados, se devengaron <strong>$${nf(percent)}</strong>.</p><p class="note">Corte ${E.cutoff.split('-').reverse().join('/')} · ${lastMonth}${cum.at(-1).partial?' parcial':''}. Importes nominales. Este porcentaje conserva su significado al cambiar el selector de precios.</p>`;
    const W=Math.max(320,Math.min(900,$('execution-chart').clientWidth||900)),H=280,L=40,R=20,T=25,B=42,ys=v=>T+(100-v)*(H-T-B)/100,xs=i=>L+i*(W-L-R)/Math.max(1,cum.length-1);
    const points=cum.map((m,i)=>`${xs(i)},${ys(M.ratio(m.cumulative,r.current))}`);
    const partial=cum.findIndex(m=>m.partial);
    $('execution-chart').innerHTML=`<svg class="execution-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gasto devengado acumulado como porcentaje del crédito vigente. Datos completos en la tabla siguiente.">${[0,25,50,75,100].map(v=>`<line class="gridline" x1="${L}" x2="${W-R}" y1="${ys(v)}" y2="${ys(v)}"/><text x="3" y="${ys(v)+4}">${v}%</text>`).join('')}<polyline class="line" points="${points.slice(0,partial<0?points.length:partial).join(' ')}"/><polyline class="line partial-line" points="${(partial<0?[]:points.slice(Math.max(0,partial-1))).join(' ')}"/>${cum.map((m,i)=>`<circle cx="${xs(i)}" cy="${ys(M.ratio(m.cumulative,r.current))}" r="5"><title>${months[m.month-1]}: ${nf(M.ratio(m.cumulative,r.current))}%${m.partial?' · mes parcial':''}</title></circle><text x="${xs(i)}" y="${H-12}" text-anchor="middle">${months[m.month-1]}</text>`).join('')}</svg>`;
    $('execution-table').innerHTML=`<table><caption class="sr-only">Detalle mensual 2026 de ${esc(r.name)}</caption><thead><tr><th>Mes</th><th>${state.price==='real'?'Mes · pesos ago. 2026':'Gasto del mes'}</th><th>Acumulado / vigente</th></tr></thead><tbody>${cum.map((m,i)=>`<tr><td>${months[m.month-1]}${m.partial?' · parcial':''}</td><td class="${sign(state.price==='real'?m.real:m.accrued)}">${short(state.price==='real'?m.real:m.accrued)}</td><td>${nf(M.ratio(m.cumulative,r.current))}%</td></tr>`).join('')}</tbody></table>${state.price==='real'?`<p class="note">Cada mes se ajusta con su propio IPC. Montos reales hasta ${lastReal?months[lastReal.month-1]:'el último mes verificable'}; los posteriores quedan sin monto real. No se usa inflación proyectada para medir gasto realizado.</p>`:''}`;
  }
  function methodology(){
    $('deflator-method').textContent=D.deflator.method;
    $('coverage-method').textContent=`Se extrajeron ${D.programs.length} partidas programáticas y ${D.works.length} partidas de proyectos. ${D.meta.program_join_matched} tienen correspondencia con 2026: ${D.meta.program_join_matched-D.program_join.documented_count} por nombre, entidad y jurisdicción, y ${D.program_join.documented_count} por códigos y documentos oficiales. Las ${D.programs.length-D.meta.program_join_matched} restantes tienen cambios de alcance identificados. Los 20 casos que estaban pendientes fueron revisados: ${D.program_join.new_links_count} se resolvieron individualmente. Hay además ${D.program_join.groups.length} comparaciones de conjuntos.`;
    $('program-reviews').innerHTML=[...D.program_join.reviews,...D.program_join.related_reviews].map(r=>`<article class="correspondence-review"><h4>${esc(r.name)}</h4><p><strong>${r.status==='comparable'?'Comparación incorporada':'Alcance reorganizado'}.</strong> ${esc(r.reason)}</p>${r.needed?`<p class="note">Falta para comparar la partida por separado: ${esc(r.needed)}</p>`:''}<p class="note">${reviewSources(r)} · <a href="?programa=${esc(r.id)}#programas">Ver partida →</a></p></article>`).join('');
    const links=[['mensaje2027.pdf','Mensaje del proyecto 2027'],['cap1cu02.pdf','Finalidades y funciones'],['cap1cu04.pdf','Jurisdicciones y comparación 2026'],['cap1cu06.pdf','Distribución geográfica'],['cap1pla7.pdf','Detalle de programas'],['cap1pl12.pdf','Obras por ubicación'],['cap1cu08.pdf','Recursos del presupuesto'],['credito-anual-2026.zip','Presupuesto y ejecución 2026 · anual'],['credito-mensual-2026.zip','Ejecución 2026 · mensual'],['totales-de-presupuesto.zip','Historia presupuestaria conciliada']];
    $('source-links').innerHTML=links.map(([f,t])=>origin(f,null,esc(t)+' ↗')).join('')+'<a href="../data/ipc_source.json">IPC INDEC · trazabilidad ↗</a>';
  }
  function download(){
    const header=['grupo','id','nombre','etapa_2027','unidad','proyecto_2027','inicial_2026','vigente_2026_2026-09-15','cierre_estimado_2026','devengado_2026_nominal','fuente','codigo_programa_2027','clave_2026','correspondencia','fuente_correspondencia'];
    const rows=[header];
    for(const group of ['jurisdictions','functions','geographies','programs','works','resources'])for(const r of D[group])rows.push([group,r.id||'',r.name,'Proyecto de ley','ARS millones · '+unit(),val(r.project),val(r.law,2026),val(r.current,2026),val(r.closing,2026),r.accrued,source(r.source,r.page),r.project_code??null,r.current_key?.join('/')||(r.current_parts?JSON.stringify(r.current_parts):null),r.match_note||r.review?.reason,r.match_source?`${r.match_source.url}#page=${r.match_source.page}`:null]);
    for(const g of D.program_join.groups)rows.push(['conjunto_no_sumar',g.id,g.name,'Proyecto de ley','ARS millones · '+unit(),val(g.project),val(g.law,2026),val(g.current,2026),null,g.accrued,'https://tablero.federicopellegrini.com.ar/nacion/data/program-sources/crosswalk.json',null,JSON.stringify(g.current_parts),g.note+' '+g.scope,null]);
    const blob=new Blob(['\ufeff'+rows.map(r=>r.map(M.csvCell).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`presupuesto-nacional-2027-${state.price}-ARS-millones.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function render(){sync();hero();distribution();buildMap();works();programs();scale();comparison();changes();resources();macro();historyChart();execution();}
  const header=document.querySelector('.site-header');
  const measureHeader=()=>document.documentElement.style.setProperty('--national-header-height',header.getBoundingClientRect().height+'px');
  new ResizeObserver(measureHeader).observe(header);measureHeader();
  $('theme').addEventListener('click',()=>{const light=document.documentElement.dataset.theme!=='light';document.documentElement.dataset.theme=light?'light':'dark';const label=light?'Cambiar a modo oscuro':'Cambiar a modo claro';$('theme').setAttribute('aria-label',label);$('theme').title=label;document.querySelector('meta[name="theme-color"]').content='#0A192F';});
  document.querySelectorAll('[data-price],[data-base],[data-lens],[data-rank],[data-history]').forEach(b=>b.addEventListener('click',()=>{const key=['price','base','lens','rank','history'].find(k=>b.dataset[k]);state[key]=b.dataset[key];if(D)render();else sync();}));
  function route(focus=false){
    let anchor=location.hash.slice(1)||'inicio';
    if(anchor==='prioridades'&&new URLSearchParams(location.search).get('lectura')==='project'){anchor='prioridades-2027';history.replaceState(null,'',location.pathname+location.search+'#'+anchor);}
    if(D){
      const query=new URLSearchParams(location.search);
      const next={price:query.get('precios')==='nominal'?'nominal':'real',base:['law','current','closing'].includes((query.get('base')||query.get('referencia')))?(query.get('base')||query.get('referencia')):'current',lens:['topics','jurisdictions','functions','geographies'].includes(query.get('vista'))?query.get('vista'):'topics',province:query.get('provincia')||''};
      if(!Array.from($('province').options).some(o=>o.value===next.province))next.province='';
      if(Object.entries(next).some(([key,value])=>state[key]!==value)){Object.assign(state,next);$('province').value=state.province;render();}
    }
    if(anchor==='distribucion'&&state.lens==='geographies'){anchor='geografia';history.replaceState(null,'',location.pathname+location.search+'#geografia');}
    const page=M.pageForAnchor(anchor);
    window.NationalNavigation?.route(anchor);
    readingControls();
    if(!D)return;
    if(page==='ejecucion')execution();
    window.dispatchEvent(new CustomEvent('national:state',{detail:{price:state.price,base:state.base}}));
    window.dispatchEvent(new CustomEvent('dashboard:view',{detail:{view:anchor}}));
    const target=document.getElementById(anchor)||$('inicio');
    const view=window.NationalNavigationModel.viewFor(anchor);
    const scrollTarget=view.anchor===anchor||!document.getElementById(anchor)?$('contenido'):target;
    requestAnimationFrame(()=>{scrollTarget.scrollIntoView({block:'start',behavior:'instant'});if(focus)(target.querySelector('h2[tabindex]')||target.querySelector('h1'))?.focus({preventScroll:true});});
  }
  window.addEventListener('hashchange',()=>route(true));
  window.addEventListener('popstate',()=>route(true));
  document.querySelectorAll('[data-page-link]').forEach(link=>link.addEventListener('click',event=>{if(link.dataset.pageLink==='presupuesto'&&state.lens==='geographies'){state.lens='topics';sync();}if(link.hash===location.hash){event.preventDefault();route(true);}}));
  document.addEventListener('click',e=>{const b=e.target.closest('[data-select-base]');if(b){state.base=b.dataset.selectBase;render();}});
  $('budget-metric').addEventListener('change',()=>{budgetMetric=$('budget-metric').value;distribution();});
  $('budget-sort').addEventListener('change',()=>{budgetSort=$('budget-sort').value;distribution();});
  $('base-select').addEventListener('change',()=>{state.base=$('base-select').value;if(D)render();else sync();});
  function restoreProvinceSelection(){if(!D||state.province)return;const id=Number(new URLSearchParams(location.search).get('distrito')),row=window.nationalManagementContext?.provinces.comparison.find(p=>p.provincia_id===id);if(row)selectProvince(row.provincia);}
  window.addEventListener('national:management-ready',restoreProvinceSelection);
  window.addEventListener('national:province-selected',e=>{if(e.detail.name!==state.province)selectProvince(e.detail.name);});
  $('province').addEventListener('change',()=>selectProvince($('province').value));$('work-search').addEventListener('input',works);$('work-funding').addEventListener('change',works);window.addEventListener('national:decisions-ready',()=>{if(D)works();});
  $('program-search').addEventListener('input',()=>{state.programLimit=16;const u=new URL(location.href);$('program-search').value?u.searchParams.set('buscar',$('program-search').value):u.searchParams.delete('buscar');u.searchParams.delete('programa');history.replaceState(null,'',u);programs();});$('program-more').addEventListener('click',()=>{state.programLimit+=24;programs();});
  $('program-list').addEventListener('click',async e=>{const button=e.target.closest('[data-copy-program]');if(!button)return;const u=new URL(location.href);u.searchParams.set('programa',button.dataset.copyProgram);u.hash='programas';const status=button.closest('.program-detail').querySelector('.copy-status');try{await navigator.clipboard.writeText(u.href);status.textContent='Enlace copiado.';}catch(_){history.replaceState(null,'',u);status.textContent='Copiá la dirección del navegador.';}});
  $('execution-jurisdiction').addEventListener('change',execution);$('download').addEventListener('click',download);
  function updateReport(){
    $('download-national-report').hidden=true;
    if(!$('report-province').options.length&&window.nationalManagementContext){
      $('report-province').innerHTML=window.nationalManagementContext.provinces.comparison.map(p=>`<option value="${p.provincia_id}">${esc(p.provincia)}</option>`).join('');
      $('report-province').value=6;
    }
    const focused=$('report-scope').value!=='general';$('report-province-label').hidden=$('report-scope').value!=='provincia';$('report-portfolio-label').hidden=$('report-scope').value!=='cartera';
    if(!$('report-portfolio').options.length&&window.nationalDecisionContext){$('report-portfolio').innerHTML=window.nationalDecisionContext.portfolios.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');$('report-portfolio').value=50;}document.querySelector('.report-options').hidden=focused;document.querySelector('.report-annex').hidden=focused;
    $('report-unit-note').textContent=$('report-price').value==='real'?'El ajuste anual usa IPC promedio. Para 2026 y 2027 incluye el escenario de inflación del tablero.':'Los montos corresponden a los precios de cada año. El análisis también muestra el cambio real, ajustado por inflación.';
    if(focused)$('report-unit-note').textContent=$('report-scope').value==='cartera'?'Informe ejecutivo en pesos corrientes. Incluye comparaciones reales frente al inicial, vigente y cierre estimado de 2026.':'Ficha breve en pesos corrientes, con comparaciones reales y los cortes propios de cada dato.';
    if(!reportManifest)return;
    try{
      if(['general','gasto-tributario'].includes($('report-scope').value)&&(!window.nationalTaxHash||reportManifest.inputs['nacion/data/tax-expenditures.json']!==window.nationalTaxHash))throw Error('El análisis fiscal se está actualizando. Recargá el tablero para descargar el informe actualizado.');
      const pdf=window.NationalReport.selectReport(reportManifest,{price:$('report-price').value,base:$('report-base').value,annex:$('report-annex').checked,scope:$('report-scope').value,provinceId:Number($('report-province').value),portfolioId:Number($('report-portfolio').value)},dataHash,window.nationalManagementHash,window.nationalDecisionHash);
      $('download-national-report').href=pdf.href;$('download-national-report').download=pdf.file;$('download-national-report').hidden=false;
      $('report-status').textContent=`${pdf.pages} ${pdf.pages===1?'página':'páginas'} · ${focused?($('report-scope').value==='cartera'?'Informe por cartera':'Ficha breve'):$('report-annex').checked?'Informe y anexo detallado':'Informe con todos los capítulos'} · Federico Pellegrini`;
    }catch(error){$('report-status').textContent=error.message;}
  }
  async function openReport(scope='general'){
    $('report-scope').value=scope;
    if(window.nationalDecisionContext){$('report-portfolio').innerHTML=window.nationalDecisionContext.portfolios.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');const requested=Number($('portfolio-select')?.value||new URLSearchParams(location.search).get('cartera')||50);$('report-portfolio').value=window.nationalDecisionContext.portfolios.some(p=>p.id===requested)?requested:50;}
    const provinceNames=window.nationalManagementContext?.provinces.comparison||[];
    $('report-province').innerHTML=provinceNames.map(p=>`<option value="${p.provincia_id}">${esc(p.provincia)}</option>`).join('');
    const mapProvince=window.nationalManagementContext?.provinces.comparison.find(p=>p.provincia===state.province);
    const selected=Number(mapProvince?.provincia_id||$('national-province')?.value||new URLSearchParams(location.search).get('distrito')||6);
    $('report-province').value=provinceNames.some(p=>p.provincia_id===selected)?selected:6;
    $('report-price').value=state.price;$('report-base').value=state.base;
    $('report-status').textContent='Preparando el informe…';$('download-national-report').hidden=true;
    $('report-dialog').showModal();updateReport();
    try{
      const response=await fetch('reports/manifest.json',{cache:'no-cache'});if(!response.ok)throw Error('No se pudo cargar el informe. Cerrá esta ventana y volvé a intentarlo.');
      reportManifest=await response.json();updateReport();
    }catch(error){$('report-status').textContent=error.message;}
  }
  $('export-report').addEventListener('click',()=>openReport());
  window.addEventListener('national:tax-ready',()=>{if($('report-dialog').open)updateReport();});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-export-focus]');if(b)openReport(b.dataset.exportFocus);});
  window.addEventListener('national:decisions-ready',()=>{updateReport();if(D)programs();});
  window.addEventListener('national:management-ready',updateReport);
  $('close-report').addEventListener('click',()=>$('report-dialog').close());
  ['report-price','report-base','report-annex','report-scope','report-province','report-portfolio'].forEach(id=>$(id).addEventListener('change',updateReport));
  window.addEventListener('resize',()=>{if(D)execution();});
  Promise.all([fetch('data/budget.json?v=20261119-close').then(async r=>{if(!r.ok)throw Error(r.status);const text=await r.text();dataHash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text.replace(/\r\n/g,'\n')))),b=>b.toString(16).padStart(2,'0')).join('');return JSON.parse(text);}),fetch('../data/province_geometry.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json();}),fetch('data/execution-latest.json?v=20261119-close').then(r=>{if(!r.ok)throw Error(r.status);return r.json();})]).then(([data,geo,latest])=>{
    D=data;G=geo;E=latest;
    window.nationalBudgetContext={data:D,hash:dataHash};window.dispatchEvent(new Event('national:budget-ready'));
    const locations=[...new Set([...D.works_geographies.map(r=>r.name),...G.features.map(f=>f.province)])].sort((a,b)=>a.localeCompare(b,'es'));
    $('province').innerHTML='<option value="">Todo el país</option>'+locations.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('');if(!locations.includes(state.province))state.province='';$('province').value=state.province;
    $('execution-jurisdiction').innerHTML=E.execution.map(r=>`<option value="${esc(r.name)}">${esc(r.name)}</option>`).join('');
    $('load-state').hidden=true;$('dashboard').hidden=false;$('export-report').disabled=false;render();methodology();
    route();restoreProvinceSelection();
  }).catch(error=>{console.error('No se pudo cargar el presupuesto',error);$('load-state').innerHTML='No se pudieron cargar los datos. <a href="">Reintentar</a> o consultar los <a href="https://www.mecon.gob.ar/onp/presupuestos/2027">documentos oficiales</a>.';});
})();
