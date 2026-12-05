const http = require('node:http');
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const fixture = require('/fixtures/observations.json');
const seen = [];
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  const ids = ['a'.repeat(17),'b'.repeat(17)];
  const idx = ids.findIndex(id => url.pathname === '/v2/datasets/'+id+'/items');
  if (req.method !== 'GET' || idx < 0 || req.headers.authorization !== 'Bearer offline-fixture' || url.searchParams.get('limit') !== '11') {
    res.writeHead(400);res.end();return;
  }
  seen.push(idx);
  res.writeHead(200, {'Content-Type':'application/json'});
  res.end(JSON.stringify(idx === 0 ? fixture.before : fixture.after));
});
server.listen(18947, '127.0.0.1', () => {
  const child = spawn('n8n',['execute','--id=ReadCatalogFixture47','--rawOutput'],{stdio:['ignore','pipe','inherit']});
  let output='';
  child.stdout.on('data', chunk => {output+=chunk;});
  child.on('exit', code => {
    server.close();
    try {
      assert.equal(code,0);
      assert.deepEqual(seen,[0,1]);
      const lines=output.split(/\r?\n/);
      const start=lines.findIndex(x=>x.trim()==='{');
      const end=lines.findLastIndex(x=>x.trim()==='}');
      const runs=JSON.parse(lines.slice(start,end+1).join('\n')).data.resultData.runData;
      const result=runs['Compare observations'][0].data.main[0][0].json;
      assert.equal(result.source.mode,'customer_datasets');
      assert.equal(result.comparisons[0].later.price,18);
      assert.equal(result.comparisons[0].status,'different_price');
      console.log('Both authenticated HTTP reads and the comparison passed using loopback fixtures.');
    } catch(err) { console.error(output.slice(-3500));console.error(err);process.exitCode=1; }
  });
});
