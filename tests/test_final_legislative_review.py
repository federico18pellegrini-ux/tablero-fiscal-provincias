import unittest,json,hashlib
from pathlib import Path
R=Path(__file__).resolve().parents[1]
class FinalReview(unittest.TestCase):
 def test_source_and_fiscal_identities(self):
  d=json.loads((R/'nacion/data/budget-final-review.json').read_text('utf8'))
  self.assertEqual(hashlib.sha256((R/d['source']['path']).read_bytes()).hexdigest(),d['source']['sha256'])
  for k in ['expenditure','resources']:
   self.assertEqual(d[k]['current']+d[k]['capital'],d[k]['total'])
  for k in ['current','capital','total']:self.assertEqual(sum(p[k] for p in d['purposes']),d['expenditure'][k])
  b=json.loads((R/'nacion/data/budget.json').read_text('utf8'))
  for p in d['purposes']:
   project=next(x for x in b['purposes'] if x['id']==p['id'])['project']
   self.assertLessEqual(abs(project-p['total']/1e6),0.5)
  u=d['universities'];self.assertEqual(u['base']+u['treasury_compensation'],u['total']);self.assertEqual(u['overall_expenditure_change'],0)
  self.assertFalse(d['promulgation_verified'])
 def test_pdf_includes_specific_allocation_with_scope(self):
  from pypdf import PdfReader
  for name in ['ficha-nacional-educacion-superior.pdf','informe-nacional-nominal-current.pdf','informe-nacional-real-current.pdf']:
   text=' '.join(' '.join(p.extract_text() for p in PdfReader(R/'nacion/reports'/name).pages).split())
   self.assertIn('$9,3 billones en pesos corrientes de 2027',text)
   self.assertIn('no equivale a todo el programa',text)

 def test_unverified_provinces_keep_october(self):
  import csv
  rows=list(csv.DictReader((R/'data/recaudacion_propia.csv').read_text('utf8').splitlines()))
  for province in ['Buenos Aires','CABA','Corrientes','La Pampa','Salta','Santa Fe','Tierra del Fuego']:
   self.assertEqual(max(x['period'] for x in rows if x['province']==province),'2026-10')
