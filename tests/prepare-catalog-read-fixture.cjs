// Prepare isolated n8n CLI imports from the published template.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const workflow = require('../13_compare_authorized_catalog_snapshots.json');
const out = process.argv[2];
const get = name => workflow.nodes.find(n => n.name === name);
const fixture = JSON.parse(get('Load example exports').parameters.jsonOutput);
workflow.id = 'ReadCatalogFixture47';
get('Choose datasets').parameters.jsonOutput = JSON.stringify({store:fixture.store,earlierDatasetId:'a'.repeat(17),laterDatasetId:'b'.repeat(17)});
for (const n of workflow.nodes.filter(node => node.type.endsWith('.httpRequest'))) {
  assert.ok(n.parameters.url.startsWith('=https://api.apify.com/v2/datasets/'));
  n.parameters.url = n.parameters.url.replace('https://api.apify.com', 'http://127.0.0.1:18947');
  n.credentials = {httpHeaderAuth:{id:'TestHeader47',name:'Offline test header'}};
}
fs.writeFileSync(path.join(out,'read-fixture.json'), JSON.stringify(workflow));
fs.writeFileSync(path.join(out,'observations.json'),JSON.stringify(fixture));
fs.writeFileSync(path.join(out,'fixture-credential.json'),JSON.stringify([{id:'TestHeader47',name:'Offline test header',type:'httpHeaderAuth',data:{name:'Authorization',value:'Bearer offline-fixture'}}]));
