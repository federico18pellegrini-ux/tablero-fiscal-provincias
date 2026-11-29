import hashlib,json,unittest
from decimal import Decimal
from pathlib import Path
from pypdf import PdfReader
ROOT=Path(__file__).resolve().parents[1]
def read(p):return json.loads((ROOT/p).read_text(encoding='utf8'))
class RecoveredMunicipalAccounts(unittest.TestCase):
 def test_pila_uses_published_caif_and_preserves_partial_predecessor(self):
  register=read('municipios/data/fiscal_verified.json');r=next(x for x in register['records'] if x['id']=='06630');a={k:Decimal(v) for k,v in r['amounts'].items()};doc=r['documents'][0];p=ROOT/doc['archive'];self.assertEqual(hashlib.sha256(p.read_bytes()).hexdigest(),doc['sha256']);text=PdfReader(p).pages[0].extract_text()
  for value in ['7.552.054.366,05','95.337.830,62','543.182.876,43']:self.assertIn(value,text)
  self.assertEqual(a['ingresos_totales']-a['gastos_totales'],a['resultado_financiero']);self.assertNotEqual(a['gastos_totales'],Decimal('8108901106.97'));self.assertEqual(len([x for x in register['previousBudgetExecutions'] if x['id']=='06630']),1);self.assertFalse(any(x['id']=='06630' for x in register['budgetExecutions']))
 def test_san_vicente_visual_transcription_reconciles_and_keeps_annual_scope(self):
  d=read('municipios/data/dashboard.json');m=next(x for x in d['municipalities'] if x['id']=='06778');f=m['fiscal'];self.assertAlmostEqual(f['ingresos_totales']-f['gastos_totales'],1537666398.91,places=2);b=m['annualBudget'];self.assertEqual(b['asOf'],'2026-06-30');self.assertAlmostEqual(sum(x['amount'] for x in b['components']),63272876691.58,places=2);self.assertNotEqual(b['current'],f['gastos_totales']);self.assertIsNotNone(m['fiscalOther']);doc=f['documents'][0];self.assertEqual(hashlib.sha256((ROOT/doc['archive']).read_bytes()).hexdigest(),doc['sha256'])
 def test_original_budgets_have_approved_year_and_preserve_history(self):
  d=read('municipios/data/annual_budgets_verified.json');by={x['id']:x for x in d['records']}
  for ident,amount in [('06238','28540000000.00'),('06700','38825459824.00')]:
   r=by[ident];self.assertEqual(r['year'],2026);self.assertEqual(r['original'],amount);self.assertIsNone(r['current']);doc=r['documents'][0];self.assertEqual(hashlib.sha256((ROOT/doc['archive']).read_bytes()).hexdigest(),doc['sha256'])
  self.assertTrue(any(x['id']=='06700' and x['year']==2025 for x in d['previousRecords']));self.assertIn('28.540.000.000,00',PdfReader(ROOT/by['06238']['documents'][0]['archive']).pages[0].extract_text());self.assertIn('38.825.459.824,00',(ROOT/by['06700']['documents'][0]['archive']).read_text(encoding='utf8'))
