import csv,hashlib,json,subprocess,unittest
from pathlib import Path
from national_debt_updates import verified_debt_monthly,debt_csv
from scripts_refresh_top import retain_verified_provincial_scope
from scripts_regenerate_2026 import import_top,manifest_universe
from scripts_integrate_provincial_recent import observations,TAXES

ROOT=Path(__file__).resolve().parents[1]
def load(p):return json.loads((ROOT/p).read_text('utf8'))

class DecemberRefresh(unittest.TestCase):
 def test_november_execution_is_complete_nominal_without_projected_inflation(self):
  d=load('nacion/data/execution-closed.json');self.assertEqual(d['source_cutoff'],'2026-12-08')
  n=d['nominal_closed'];self.assertEqual(n['period'],'2026-11')
  self.assertAlmostEqual(n['total']['credito_devengado'],142348168.75634897,places=5)
  for rows in n['groups'].values():
   for field in ['credito_devengado','credito_pagado']:
    self.assertAlmostEqual(sum(r[field] for r in rows),n['total'][field],places=3)
   self.assertTrue(all('real' not in r for r in rows))
  months=d['latest_snapshot']['execution'][0]['months']
  november=next(x for x in months if x['month']==11);december=next(x for x in months if x['month']==12)
  self.assertFalse(november['partial']);self.assertAlmostEqual(november['real'],november['accrued']*12276.766/12980.678,places=6);self.assertTrue(december['partial'])
  self.assertEqual(d['period'],'2026-11')

 def test_latest_workbook_keeps_verified_local_corrections_and_new_months(self):
  source=load('data/meta.json')['sources']['recaudacion_propia_2026']['original']['path']
  rows,cov=import_top(ROOT/source,manifest_universe())
  rows=retain_verified_provincial_scope(rows)
  with (ROOT/'top_mensual_2026_normalizado.csv').open(encoding='utf8') as f:published=list(csv.DictReader(f))
  key=lambda r:(r['province'],r['period'],r['tax'])
  self.assertEqual({key(r):float(r['value_millions']) for r in published},{key(r):float(r['value_millions']) for r in rows})
  for item in observations():
   actual={r['tax']:float(r['value_millions']) for r in rows if (r['province'],r['period'])==(item['province'],item['period'])}
   self.assertEqual(actual,{k:item[k]/1e6 for k in TAXES & item.keys()})
  d=load('dashboard_real_dynamics_2026.json')['provinces']
  november=[p for p in cov if max(cov[p])=='2026-11'];self.assertEqual(len(november),12)
  for p in november:
   m=d[p]['metrics']['own_revenue'];self.assertEqual(m['last_available_period'],'2026-11');self.assertEqual(m['ytd_available_through'],'2026-11')
  self.assertEqual(max(cov['Salta']),'2026-09');self.assertEqual(max(cov['CABA']),'2026-09')

 def test_debt_append_preserves_archived_history_and_source_identities(self):
  # The unmodified August source remains the historical base used by the builder.
  current=load('nacion/data/gestion.json')['debt']['monthly']
  rows,meta=verified_debt_monthly(current[:92]);self.assertEqual(rows,current)
  self.assertEqual(len(rows),94);self.assertEqual(rows[-1]['periodo'],'2026-10')
  self.assertEqual(rows[-1]['stock_bruto'],489634.2)
  self.assertEqual((ROOT/'nacion/data/debt-monthly.csv').read_text('utf8'),debt_csv(rows))
  for r in meta['observations']:self.assertTrue(all(abs(x)<=.25 for x in r['identity_residuals']))
  self.assertEqual(meta['observations'][-1]['cells']['stock_bruto'],'A.1!CR10')

 def test_rigi_announced_count_is_separate_from_resolved_project_registry(self):
  d=load('nacion/data/rigi-estimate.json');a=d['approval_announcement']
  self.assertEqual(a['reported_count'],32);self.assertEqual(d['registry']['project_count'],31)
  self.assertIsNone(d['official_fiscal_cost_2027']);self.assertEqual(d['customs']['investment_2027_usd_millions'],14630)
  plans=load('nacion/data/tax-expenditures.json')['rigi']['plans']
  self.assertEqual([sum(x['usd_millions'] for x in p['sectors']) for p in plans],[8794,14630])

if __name__=='__main__':unittest.main()
