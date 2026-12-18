import hashlib,json,unittest
from pathlib import Path
from pypdf import PdfReader
ROOT=Path(__file__).resolve().parents[1]
class Budget2027Tests(unittest.TestCase):
 def test_official_archives_and_fiscal_boundaries(self):
  d=json.loads((ROOT/'data/pba_budget_2027.json').read_text('utf8'))
  for s in d['sources']:
   self.assertEqual(hashlib.sha256((ROOT/s['archive']).read_bytes()).hexdigest(),s['sha256'])
  self.assertEqual(d['legislative_status'],'sancionado')
  self.assertIsNone(d['law_number']);self.assertIsNone(d['promulgation_date'])
  self.assertAlmostEqual(d['capital_share_pct'],100*d['capital']/d['spending'])
  self.assertIsNone(d['financial_balance'])
 def test_pdf_preserves_execution_and_announced_scopes(self):
  pages=PdfReader(ROOT/'reports/informe-buenos-aires.pdf').pages
  self.assertEqual(len(pages),3)
  investment=pages[1].extract_text();nation=pages[2].extract_text()
  for text in ['Presupuesto 2027','58,65','4,05','6,9%','no salarial','primer semestre']:
   self.assertIn(text,investment)
  for text in ['20,00','19,10','redondeada']:
   self.assertIn(text,nation)
if __name__=='__main__':unittest.main()
