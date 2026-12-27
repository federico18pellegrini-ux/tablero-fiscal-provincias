import hashlib
import json
import unittest
from pathlib import Path
from pypdf import PdfReader
from scripts_build_national_management import verified_cash_latest, verified_cash_monthly
from scripts_build_rigi_estimate import build as build_rigi

ROOT=Path(__file__).resolve().parents[1]
def read(path):return json.loads((ROOT/path).read_text(encoding='utf-8'))

class NovemberAudit(unittest.TestCase):
    def test_cash_retains_september_and_separate_real_comparison(self):
        latest=verified_cash_latest()
        self.assertEqual(latest['period'],'2026-11')
        self.assertAlmostEqual(latest['values']['resultado_financiero']['ytd'],4925567.6)
        rows=verified_cash_monthly(read('nacion/data/gestion/resultado_fiscal_caja_mensual.json'),read('nacion/data/gestion/ipc_observado.json'))
        selected=[r for r in rows if r['indicador']=='resultado_financiero' and r['periodo'].startswith('2026')]
        self.assertEqual(len(selected),11)
        self.assertAlmostEqual(sum(r['nominal_millones'] for r in selected),4925567.6,places=1)
        self.assertEqual(len({(r['periodo'],r['indicador']) for r in rows}),len(rows))
        self.assertTrue(all(r['real_agosto2026'] is not None for r in selected))
        self.assertEqual(read('nacion/data/gestion.json')['cash']['cutoff'],'2026-08')

    def test_projects_count_once_and_no_fiscal_cost_is_invented(self):
        d=build_rigi();projects=d['registry']['projects']
        self.assertEqual(len(projects),32)
        self.assertEqual(len({r['id'] for r in projects}),32)
        lng=next(r for r in projects if r['resolution']=='2027/2026')
        self.assertEqual(lng['investment_usd_millions'],50750)
        self.assertEqual(lng['provinces'],['Neuquén','Río Negro'])
        self.assertEqual(lng['investment_usd_millions']-sum(lng['stages_usd_millions']),1)
        self.assertIsNone(lng['annual_investment_2027_usd_millions'])
        self.assertIsNone(d['total_estimated_cost_2027'])
        rin=next(r for r in projects if r['resolution']=='1983/2026')
        self.assertAlmostEqual(rin['investment_usd_millions'],218.287463)
        self.assertAlmostEqual(rin['total_project_investment_usd_millions'],230.754206)

    def test_pba_nine_months_reconcile_without_overwriting_semester(self):
        d=read('data/pba_execution_q3.json');source=d['source'];path=ROOT/source['path']
        self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(),source['sha256'])
        text=PdfReader(path).pages[13].extract_text()
        self.assertIn('32.436.458',text);self.assertIn('33.153.891',text)
        for row in d['rows']:
            self.assertEqual(row['income']-row['spending'],row['financial'])
            self.assertEqual(row['financial']+row['interest'],row['primary'])
            self.assertEqual(row['direct_investment']+row['capital_transfers']+row['financial_investment'],row['capital'])
        self.assertEqual(d['rows'][1]['primary'],646491)
        self.assertEqual(read('data/pba_execution_latest.json')['period'],'2026-H1')
        self.assertEqual(read('nacion/data/legislative-status.json')['figures_vintage'],'2026-09-15')
