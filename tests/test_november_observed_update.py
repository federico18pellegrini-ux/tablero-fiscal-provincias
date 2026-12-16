import csv,hashlib,json,unittest
from pathlib import Path
from pypdf import PdfReader
ROOT=Path(__file__).resolve().parents[1]
def load(p):return json.loads((ROOT/p).read_text('utf8'))
class NovemberObserved(unittest.TestCase):
 def test_uses_official_index_not_rounded_monthly_rate(self):
  meta=load('data/ipc_source.json');raw=ROOT/meta['archive']
  self.assertEqual(hashlib.sha256(raw.read_bytes()).hexdigest(),meta['sha256'])
  rows=list(csv.DictReader(raw.read_text('cp1252').splitlines(),delimiter=';'))
  record=next(r for r in rows if r['Codigo']=='0' and r['Region']=='Nacional' and r['Periodo']=='202611')
  index=float(record['Indice_IPC'].replace(',','.'));self.assertEqual(index,12980.678)
  saved={r['period']:float(r['ipc_index']) for r in csv.DictReader((ROOT/'data/ipc_national_index.csv').read_text().splitlines())}
  audit=load('data/inflation_audit.json');self.assertEqual(audit['last_month'],'2026-11');self.assertEqual(audit['november_update']['sha256'],meta['sha256'])
  self.assertEqual(saved['2026-11'],index);self.assertEqual(round((index/saved['2026-10']-1)*100,1),1.5)
  self.assertNotAlmostEqual(index,saved['2026-10']*1.015,places=2)
  self.assertEqual(load('municipios/data/deflator.json')['latest'],'2026-11')
  self.assertEqual(load('municipios/data/dashboard.json')['priceBase'],'2026-07')
  self.assertEqual(load('nacion/data/budget.json')['deflator']['observed_through'],'2026-11')
 def test_national_real_comparison_matches_eleven_months_and_retains_partial_december(self):
  d=load('nacion/data/execution-closed.json');self.assertEqual(d['period'],'2026-11')
  self.assertAlmostEqual(d['total']['credito_devengado'],d['nominal_closed']['total']['credito_devengado'],places=4)
  self.assertAlmostEqual(d['total']['real'],148157919.19435132,places=4)
  for rows in d['groups'].values():
   self.assertAlmostEqual(sum(r['real'] for r in rows),d['total']['real'],places=3)
  for series in d['latest_snapshot']['execution']:
   for month in series['months']:
    if month['month']==11:self.assertIsNotNone(month['real']);self.assertFalse(month['partial'])
    if month['month']==12:self.assertIsNone(month['real']);self.assertTrue(month['partial'])
 def test_september_schedule_keeps_partial_2026_and_published_rounding(self):
  d=load('data/debt/pba_forward_schedule.json');self.assertEqual(d['as_of'],'2026-09-30')
  self.assertEqual(d['rows'][0]['period_start'],'2026-10-01');self.assertEqual(d['rows'][0]['total_ars_m'],490350)
  self.assertEqual(d['rows'][1]['total_ars_m'],3469349);self.assertEqual(d['rows'][2]['total_ars_m'],3461867)
  self.assertEqual(len(d['rows']),16)
  for r in d['rows']:self.assertLessEqual(abs(r['amortization_ars_m']+r['interest_ars_m']-r['total_ars_m']),1)
  self.assertEqual(load(d['transcription']['previous_version'])['rows'][0]['period_start'],'2026-07-01')
  source=ROOT/d['sources'][0]['path'];self.assertEqual(hashlib.sha256(source.read_bytes()).hexdigest(),d['source_sha256'])
  page=PdfReader(source).pages[8].extract_text()
  for number in ['3.469.349','3.461.867','490.350']:self.assertIn(number,page)
  embedded=load('data/provincial_debt_services.json')['projections']['Buenos Aires'];self.assertEqual(embedded,d)
