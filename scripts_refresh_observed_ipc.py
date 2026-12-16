"""Append official national CPI observations while retaining archived precision."""
import argparse,csv,hashlib,io,json
from pathlib import Path
ROOT=Path(__file__).resolve().parent

def load(p):return json.loads((ROOT/p).read_text('utf8'))
def save(p,d):(ROOT/p).write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
def write_csv(p,rows):
 with (ROOT/p).open('w',encoding='utf8',newline='') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0]),lineterminator='\n');w.writeheader();w.writerows(rows)

def build(source,reviewed):
 raw=source.read_bytes()
 try:text=raw.decode('utf-8-sig')
 except UnicodeDecodeError:text=raw.decode('cp1252')
 rows=[r for r in csv.DictReader(io.StringIO(text),delimiter=';') if r['Codigo']=='0' and r['Region']=='Nacional']
 observed={r['Periodo'][:4]+'-'+r['Periodo'][4:]:float(r['Indice_IPC'].replace(',','.')) for r in rows}
 old={r['period']:float(r['ipc_index']) for r in csv.DictReader((ROOT/'data/ipc_national_index.csv').open(encoding='utf8'))}
 assert len(observed)==len(rows) and set(old)<=set(observed)
 assert all(abs(observed[k]-v)<=.0005001 for k,v in old.items()),'Revision exceeds archived rounding precision; manual reconciliation required'
 values={**observed,**old};latest=max(values)
 for folder in ['data/ipc-sources','nacion/data/ipc-sources']:(ROOT/folder/f'{latest}-divisiones.csv').write_bytes(raw)
 write_csv('data/ipc_national_index.csv',[{'period':p,'ipc_index':v} for p,v in sorted(values.items())])
 meta=load('data/ipc_source.json');prior={k:meta[k] for k in ['archive','sha256','retrieved','latest_period']}
 history=meta.setdefault('previous_sources',[])
 if prior['sha256'] not in {r['sha256'] for r in history}:history.append(prior)
 meta.update(latest_period=latest,retrieved=reviewed,archive=f'data/ipc-sources/{latest}-divisiones.csv',sha256=hashlib.sha256(raw).hexdigest(),filter=f'Codigo=0; Region=Nacional; Periodo={latest.replace("-","")}')
 save('data/ipc_source.json',meta)
 national=load('nacion/data/gestion/ipc_observado.json');previous={r['periodo']:r['indice'] for r in national}
 assert all(abs(v-values[k])<1e-8 for k,v in previous.items())
 national.extend({'periodo':p,'indice':v,'factor_a_agosto_2026':round(values['2026-08']/v,8)} for p,v in sorted(values.items()) if p not in previous)
 save('nacion/data/gestion/ipc_observado.json',national);write_csv('nacion/data/gestion/ipc_observado.csv',national)
 catalog=load('nacion/data/gestion/catalogo.json');entry=next(r for r in catalog if r['dataset']=='ipc_observado');entry['rows']=len(national)
 archived=entry.setdefault('previous_sources',[])
 for s in entry['sources']:
  if s['sha256'] not in {r['sha256'] for r in archived}:archived.append(s)
 entry['sources']=[{'file':f'ipc-{latest}.csv','url':meta['url'],'path':f'data/ipc-sources/{latest}-divisiones.csv','retrieved_at':reviewed,'sha256':meta['sha256'],'bytes':len(raw),'content_type':'text/csv'}]
 for kind in ['csv','json']:entry['files'][kind]['sha256']=hashlib.sha256((ROOT/'nacion'/entry['files'][kind]['path']).read_bytes().replace(b'\r\n',b'\n')).hexdigest()
 save('nacion/data/gestion/catalogo.json',catalog)
 ron=load('data/ron_latest.json');ron['real_available_through']=min(ron['period'],latest);save('data/ron_latest.json',ron)
 print(f'IPC observed through {latest}; archived observations preserved; {len(values)} months')

if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--source',required=True,type=Path);p.add_argument('--reviewed',required=True);a=p.parse_args();build(a.source,a.reviewed)
