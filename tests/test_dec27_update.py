import csv,json,unittest,hashlib
from pathlib import Path
import openpyxl
ROOT=Path(__file__).resolve().parents[1]
def load(p):return json.loads((ROOT/p).read_text('utf8'))
class December27Update(unittest.TestCase):
 def test_cash_uses_actual_workbook_and_common_monthly_vintage(self):
  d=load('nacion/data/cash-latest.json');w=openpyxl.load_workbook(ROOT/d['source']['path'],data_only=True)
  self.assertEqual(hashlib.sha256((ROOT/d['source']['path']).read_bytes()).hexdigest(),d['source']['sha256'])
  self.assertEqual(d['period'],'2026-11')
  self.assertIn('2026-10',[x['period'] for x in d['previous_observations']])
  for key,row in {'ingresos_totales':8,'gasto_primario':28,'resultado_primario':72,'intereses_netos':74,'resultado_financiero':76}.items():
   self.assertEqual(w['Noviembre'].cell(row,7).value,d['values'][key]['month'])
   months=[r for r in d['monthly_values'] if r['indicator']==key]
   self.assertEqual(len(months),11)
   self.assertAlmostEqual(sum(x['value'] for x in months),d['values'][key]['ytd'],places=2)
  for field in ['month','ytd']:
   v=d['values'];self.assertAlmostEqual(v['resultado_primario'][field]-v['intereses_netos'][field],v['resultado_financiero'][field],places=2)
 def test_seven_provinces_and_santa_cruz_tax_scope(self):
  rows=list(csv.DictReader((ROOT/'data/recaudacion_propia.csv').read_text('utf8').splitlines()))
  expected={'CABA':'2026-10','Salta':'2026-10','Chaco':'2026-11','La Rioja':'2026-11','Mendoza':'2026-11','Santa Cruz':'2026-11','Tucumán':'2026-11'}
  for p,m in expected.items():self.assertEqual(max(r['period'] for r in rows if r['province']==p),m)
  sc=[r for r in rows if r['province']=='Santa Cruz' and r['period']=='2026-11']
  self.assertAlmostEqual(sum(float(r['value_millions']) for r in sc),44102.64772982,places=6)
  self.assertAlmostEqual(45051.27385392-sum(float(r['value_millions']) for r in sc),948.6261241,places=6)
  self.assertEqual({r['tax'] for r in sc},{'Iibb','Inmobiliario','Sellos','Otros'})
 def test_geo_park_does_not_impute_calendar_years_or_cost(self):
  d=load('nacion/data/rigi-estimate.json');p=next(x for x in d['registry']['projects'] if x['id']==433704)
  self.assertAlmostEqual(p['investment_usd_millions'],3165.813764)
  self.assertGreater(p['total_plan_usd_millions'],p['investment_usd_millions'])
  self.assertIsNone(p['annual_investment_2027_usd_millions']);self.assertIsNone(p['fiscal_cost_2027'])
  self.assertEqual(p['dividend_reduction_from'],'2033-11-26')
  raw=(ROOT/'nacion/data/rigi-sources/registry-gviz-2026-12-27.json').read_text('utf8')
  live,_=json.JSONDecoder().raw_decode(raw[raw.index('{'):])
  source_ids={int(x['c'][8]['v'].rsplit('-',1)[1]) for x in live['table']['rows']}
  # The curated Rinconada ID is its BO notice; the current sheet uses the Normativa ID.
  aliases={350347:432255}
  self.assertEqual(source_ids,{aliases.get(x['id'],x['id']) for x in d['registry']['projects']})
 def test_legislative_stage_does_not_change_project_vintage(self):
  d=load('nacion/data/legislative-status.json');self.assertEqual(d['event_date'],'2026-12-22')
  self.assertEqual(d['figures_vintage'],'2026-09-15');self.assertEqual(d['law_number'],27846);self.assertIsNone(d['promulgation_date'])
  g=load('nacion/data/gestion.json');self.assertEqual(g['execution']['closed']['source_cutoff'],'2026-12-27')
  self.assertEqual(g['execution']['project_baseline']['total'][0]['corte'],'2026-09-15')
if __name__=='__main__':unittest.main()
