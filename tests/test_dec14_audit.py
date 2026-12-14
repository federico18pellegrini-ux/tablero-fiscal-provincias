import hashlib,json,unittest
from pathlib import Path
from pypdf import PdfReader
ROOT=Path(__file__).resolve().parents[1]
def load(p):return json.loads((ROOT/p).read_text('utf8'))
class December14Audit(unittest.TestCase):
 def test_pba_new_stock_reconciles_and_does_not_replace_common_ranking(self):
  d=load('data/debt/pba_debt_profile_2026q1.json');n=d['latest_report_stock']
  self.assertEqual(n['cutoff'],'2026-09-30');self.assertAlmostEqual(sum(n['components_ars_m'].values()),n['total_ars_m'],delta=.11)
  self.assertAlmostEqual(n['total_ars_m']/n['ars_per_usd'],n['total_usd_m_equivalent'],delta=.1)
  self.assertAlmostEqual(n['total_ars_m']-d['latest_official_stock']['total_ars_m'],n['quarterly_change_ars_m'],delta=.11)
  self.assertEqual(d['latest_official_stock']['cutoff'],'2026-06-30')
  self.assertEqual(hashlib.sha256((ROOT/n['source']['path']).read_bytes()).hexdigest(),n['source']['sha256'])
  text=PdfReader(ROOT/'reports/informe-buenos-aires.pdf').pages[2].extract_text()
  self.assertIn('18,47 billones',text);self.assertIn('30/09/2026',text);self.assertIn('conservan junio',text)
 def test_new_months_have_no_fabricated_observed_inflation(self):
  d=load('dashboard_real_dynamics_2026.json')['provinces']
  for p in ['Córdoba','Entre Ríos','Jujuy','Neuquén']:
   m=d[p]['metrics']['own_revenue'];self.assertEqual(m['last_available_period'],'2026-11');self.assertEqual(m['ytd_available_through'],'2026-10')
 def test_opc_review_is_not_merged_into_original_project_totals(self):
  d=load('nacion/data/legislative-status.json');o=d['opc_review']
  self.assertEqual(d['figures_vintage'],'2026-09-15');self.assertTrue(o['formal_article_totals_unchanged']);self.assertEqual(o['additional_credits_ars_m'],3710000)
  self.assertEqual(hashlib.sha256((ROOT/o['source_path']).read_bytes()).hexdigest(),o['sha256'])
  text=' '.join(PdfReader(ROOT/'nacion/reports/informe-nacional-nominal-current.pdf').pages[0].extract_text().split())
  for word in ['OPC','3,71','0,05','totales formales no cambian']:self.assertIn(word,text)
if __name__=='__main__':unittest.main()
