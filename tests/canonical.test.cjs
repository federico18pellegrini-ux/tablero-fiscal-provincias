const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const app = fs.readFileSync('nacion/app.js','utf8');
const sync = app.slice(app.indexOf('function sync(){')).split('\n  }')[0]+'\n  }';
function run(href, base='current'){
  let result;
  vm.runInNewContext(sync+';sync()', {URL,readingControls(){},window:{dispatchEvent(){}},CustomEvent:class {},location:{href},document:{querySelectorAll:()=>[]},
    state:{price:'real',base,lens:'topics',province:''},history:{replaceState:(_,__,url)=>{result=url.href}}});
  return result;
}
test('clean default URL, preserve filters and anchors',()=>{
  const base='https://tablero.federicopellegrini.com.ar/nacion/';
  assert.equal(run(base+'?precios=real&base=current&vista=topics'),base);
  assert.equal(run(base+'?buscar=salud#obras','law'),base+'?buscar=salud&base=law#obras');
});
