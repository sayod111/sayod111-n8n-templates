const { test } = require('node:test');
const assert = require('node:assert/strict');
const workflow = require('../13_compare_authorized_catalog_snapshots.json');
const node = name => workflow.nodes.find(n => n.name === name);
const runCode = (name, data, previous = {}) => {
  const first = json => ({first: () => ({json})});
  return Function('$input', '$', node(name).parameters.jsCode)(first(data), key => first(previous[key]))[0].json;
};
const example = () => JSON.parse(node('Load example exports').parameters.jsonOutput);
const compare = data => runCode('Compare observations', data);
test('default branch uses synthetic data and reports the same variant and its two sources', () => {
  const fields = JSON.parse(node('Choose datasets').parameters.jsonOutput);
  assert.equal(runCode('Validate selection', fields).fixture, true);
  const result = compare(example());
  assert.equal(result.source.mode, 'synthetic_fixture');
  const [item] = result.comparisons;
  assert.equal(item.key, 'shopify/101/2001');
  assert.equal(item.status, 'different_price');
  assert.deepEqual([item.earlier.price, item.later.price], [20,18]);
  assert.equal(item.later.url, 'https://catalog.example/products/sample');
});
test('customer branch reads each dataset once and preserves dataset IDs', () => {
  const config = {store:'https://catalog.example', earlierDatasetId:'a'.repeat(17), laterDatasetId:'b'.repeat(17)};
  assert.equal(runCode('Validate selection', config).fixture, false);
  assert.throws(() => runCode('Validate selection', {...config,laterDatasetId:config.earlierDatasetId}));
  assert.throws(() => runCode('Validate selection', {...config,laterDatasetId:'../../another'}));
  for(const n of workflow.nodes.filter(n => n.type.endsWith('httpRequest'))) {
    assert.equal(n.parameters.method, 'GET');
    assert.equal(n.retryOnFail, false);
    assert.equal(n.parameters.genericAuthType, 'httpHeaderAuth');
    assert.match(n.parameters.url, /^=https:\/\/api\.apify\.com\/v2\/datasets\//);
    assert.equal(n.parameters.options.response.response.fullResponse, true);
  }
  const e = example();
  const collected = runCode('Collect exports',{body:e.after},{'Read earlier dataset':{body:e.before},'Validate selection':config});
  assert.equal(compare(collected).source.earlierDatasetId,config.earlierDatasetId);
});
test('missing values, currencies, and zero prices are distinct', () => {
  for (const [field,value,expected] of [['currency',null,'unknown_or_unsupported_currency'],['currency','EUR','different_currency'],['price',null,'unknown_price'],['price',0,'different_price'],['price',20,'same_price']]) {
    const e=example();
    if(field==='price') e.after[0].variants[0].price=value;
    else e.after[0].currency=value;
    assert.equal(compare(e).comparisons[0].status,expected);
  }
});
test('bounded observations preserve one-sided records and empty exports', () => {
  const e=example();
  e.after[0].variants[0].variantId='2022';
  assert.deepEqual(compare(e).comparisons.map(x=>x.status),['not_observed_in_later_sample','newly_observed']);
  e.after=[];
  assert.deepEqual(compare(e).comparisons,[]);
  assert.equal(compare(e).status,'empty_snapshot');
});
test('mixed stores, missing IDs, duplicates, overlapping dates and oversized exports are rejected', () => {
  for(const alter of [
    e=>{e.after[0].domain='other.example'},e=>{e.after[0].productUrl='https://other.example/p'},
    e=>{e.after[0].variants[0].variantId=''},e=>{e.after.push(e.after[0])},
    e=>{e.after[0].variants.push(e.after[0].variants[0])}, e=>{e.after[0].scrapedAt=e.before[0].scrapedAt},
    e=>{e.before=Array(11).fill(e.before[0])},e=>{e.after[0].platform='woocommerce'}
  ]) {const e=example();alter(e);assert.throws(()=>compare(e));}
});
test('WooCommerce uses the product price and never counts a default variant as a variation', () => {
  const e=example();
  for(const r of [...e.before,...e.after]) {r.platform='woocommerce';r.price=12;}
  const [item]=compare(e).comparisons;
  assert.equal(item.key,'woocommerce/101');
  assert.equal(item.status,'same_price');
  assert.equal(item.earlier.variantId,null);
});
