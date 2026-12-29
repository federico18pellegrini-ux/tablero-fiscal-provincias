"""Append verified debt observations without overwriting archived earlier vintages."""
import hashlib,json
from pathlib import Path
from openpyxl import load_workbook
ROOT=Path(__file__).resolve().parent

def verified_debt_monthly(previous):
 meta=json.loads((ROOT/'nacion/data/debt-latest.json').read_text(encoding='utf8'));source=meta['source'];p=ROOT/source['path'];raw=p.read_bytes();assert len(raw)==source['bytes'] and hashlib.sha256(raw).hexdigest()==source['sha256'];w=load_workbook(p,data_only=True)
 assert '/'.join(reversed(meta['cutoff'].split('-'))) in w['Indice']['B12'].value
 assert 'millones de U$S' in w['A.1']['B6'].value
 mapping={'stock_bruto':('A.1',10),'stock_situacion_normal':('A.3',12),'stock_moneda_local':('A.3',14),'stock_ajustable_cer':('A.3',21),'stock_moneda_extranjera':('A.3',25),'pagos_totales':('A.5',14),'capital_moneda_local':('A.5',17),'intereses_moneda_local':('A.5',18),'capital_moneda_extranjera':('A.5',21),'intereses_moneda_extranjera':('A.5',22),'stock_inicio':('A.4',16),'financiamiento_y_emisiones':('A.4',20),'transacciones_netas':('A.4',453),'ajustes_valuacion':('A.4',461),'ajustes_elegible':('A.4',467),'variacion_stock':('A.4',472),'stock_cierre':('A.4',474),'ajustes_avales':('A.4',455),'consolidacion_deudas':('A.4',457),'valuacion_tipo_cambio':('A.4',462),'valuacion_cer':('A.4',463),'capitalizacion_intereses':('A.4',464),'otros_ajustes':('A.4',465)}
 for key,(sheet,index) in list(mapping.items()):
  if sheet=='A.4' and index>=453:mapping[key]=(sheet,index+7)
 assert 'Operaciones netas' in w['A.4']['B460'].value
 assert 'TOTAL VARIACIONES' in w['A.4']['B479'].value
 assert 'V - DEUDA BRUTA' in w['A.4']['B481'].value
 rows=list(previous);assert rows[-1]['periodo']=='2026-08';traces=[]
 for period,col,tag in [('2026-09','CQ','sep-26'),('2026-10','CR','oct-26'),('2026-11','CS','nov-26')]:
  assert tag in w['A.1'][col+'9'].value
  row={'periodo':period};trace={}
  for key,(sheet,index) in mapping.items():
   cell=f'{col}{index}';value=w[sheet][cell].value;assert isinstance(value,(float,int));row[key]=round(float(value),1);trace[key]=f'{sheet}!{cell}'
  row['capital_pagado']=round(row['capital_moneda_local']+row['capital_moneda_extranjera'],1);row['intereses_pagados']=round(row['intereses_moneda_local']+row['intereses_moneda_extranjera'],1)
  checks=[row['stock_inicio']+row['variacion_stock']-row['stock_cierre'],row['stock_bruto']-row['stock_cierre'],row['stock_moneda_local']+row['stock_moneda_extranjera']-row['stock_situacion_normal'],row['capital_pagado']+row['intereses_pagados']-row['pagos_totales'],sum(row[k] for k in ['transacciones_netas','ajustes_avales','consolidacion_deudas','ajustes_valuacion','ajustes_elegible'])-row['variacion_stock'],rows[-1]['stock_bruto']-row['stock_inicio']]
  assert all(abs(x)<=meta['rounding_tolerance_usd_millions'] for x in checks),(period,checks)
  rows.append(row);traces.append({'period':period,'cells':trace,'identity_residuals':checks})
 return rows,{**meta,'observations':traces}


def debt_csv(rows):
 import csv,io
 out=io.StringIO(newline='');fields=list(dict.fromkeys(k for r in rows for k in r));writer=csv.DictWriter(out,fieldnames=fields,lineterminator='\n');writer.writeheader();writer.writerows(rows);return out.getvalue()
