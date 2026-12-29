import unittest,json,hashlib
from pathlib import Path
from openpyxl import load_workbook
from scripts_build_municipal_dashboard import apply_transparency
R=Path(__file__).resolve().parents[1]
def load(p):return json.loads((R/p).read_text('utf8'))
class December29Audit(unittest.TestCase):
 def test_debt_november_cells_and_preserved_vintage(self):
  meta=load('nacion/data/debt-latest.json');source=meta['source'];self.assertEqual(hashlib.sha256((R/source['path']).read_bytes()).hexdigest(),source['sha256'])
  w=load_workbook(R/source['path'],data_only=True);rows=load('nacion/data/gestion.json')['debt']['monthly'];nov=rows[-1]
  self.assertEqual(meta['cutoff'],'2026-11-30');self.assertEqual(nov['periodo'],'2026-11')
  for k,s,c in [('stock_bruto','A.1','CS10'),('stock_cierre','A.4','CS481'),('transacciones_netas','A.4','CS460'),('pagos_totales','A.5','CS14')]:self.assertAlmostEqual(nov[k],w[s][c].value,places=1)
  old=meta['previous_sources'][0]['source'];self.assertNotEqual(old['path'],source['path']);self.assertEqual(hashlib.sha256((R/old['path']).read_bytes()).hexdigest(),old['sha256'])
 def test_asap_source_and_homogeneous_comparison(self):
  audit=load('municipios/data/transparency_asap.json');source=audit['editions'][-1]['document'];self.assertEqual(hashlib.sha256((R/source['path']).read_bytes()).hexdigest(),source['sha256'])
  legacy=audit['legacy'];self.assertEqual(hashlib.sha256((R/legacy['path']).read_bytes()).hexdigest(),legacy['sha256'])
  data=load('municipios/data/dashboard.json');rows=data['municipalities'];self.assertEqual(len(rows),135)
  self.assertEqual(sum(m['transparency']['score'] for m in rows),9313);self.assertEqual(sum(m['transparency']['previousScore'] for m in rows),8302)
  self.assertEqual(sum(m['transparency']['score']==100 for m in rows),74);self.assertEqual(sum(m['transparency']['score']==0 for m in rows),16)
  before={x['id']:x for x in load(legacy['path'])['editions'][1]['records']}
  def convert(k,v):
   if k=='presupuesto':return 50 if v==30 else 0
   if k=='situacion_economico_financiera':return 15 if v>=25 else 5 if v==15 else 0
   if k=='gasto_finalidad_funcion':return 5 if v>=5 else 2 if v==3 else 0
   return 15 if v>=5 else 5 if v==3 else 0
  for m in rows:
   old=before[m['id']]['components'];expected={k:convert(k,v) for k,v in old.items() if k!='accesibilidad'}
   self.assertEqual(m['transparency']['history'][0]['components'],expected)
   self.assertEqual(m['transparency']['change'],m['transparency']['score']-sum(expected.values()))
 def test_execution_retains_observed_ipc_and_december_partial(self):
  d=load('nacion/data/execution-closed.json');self.assertEqual(d['source_cutoff'],'2026-12-27');st=d['latest_stages']
  self.assertAlmostEqual(st['credito_devengado'],160523666.42967108,places=5)
  self.assertAlmostEqual(st['credito_pagado'],149436022.33553064,places=5)
  self.assertAlmostEqual(st['credito_devengado']-st['credito_pagado'],st['devengado_menos_pagado'],places=5)
  dec=next(x for x in d['latest_snapshot']['execution'][0]['months'] if x['month']==12);self.assertTrue(dec['partial']);self.assertIsNone(dec['real'])

 def test_pdf_debt_month_and_direction_follow_observation(self):
  from pypdf import PdfReader
  for name in ['informe-nacional-nominal-current.pdf','informe-nacional-real-current.pdf']:
   text=' '.join(PdfReader(R/'nacion/reports'/name).pages[12].extract_text().split())
   self.assertIn('en noviembre.',text);self.assertIn('El stock bajó USD 7.045 millones',text)
   self.assertNotIn('En octubre se pagaron',text)
