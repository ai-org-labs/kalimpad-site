const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {latest,top}=require('../gallery-order.js');
test('公開画像の最新登録と静的フォールバックが一致する',()=>{
 const items=JSON.parse(fs.readFileSync('gallery.json','utf8'));
 assert.equal(new Set(items.map(x=>x.id)).size,items.length);
 assert.ok(items.some(x=>x.id==='kalimpad-three-notes'));
 assert.ok(items.some(x=>x.id==='kalimpad-pad-size'));
 assert.equal(top(items)[0].id,'20261222-chord-direction' );
 const home=fs.readFileSync('index.html','utf8'),grid=fs.readFileSync('gallery.html','utf8');
 assert.deepEqual([...home.matchAll(/class="ad-slide"[^>]*><img src="([^"]+)"/g)].map(m=>m[1]),top(items).map(x=>x.src));
 assert.deepEqual([...grid.matchAll(/<a href="([^"]+)" data-art/g)].map(m=>m[1]),latest(items).map(x=>x.src));
 assert.ok(grid.includes(items.length+' VISUALS'));
 for(const x of items){assert.ok(fs.existsSync(x.src));assert.ok(fs.existsSync(x.thumb));}
});

test('公開済みスコア作成画像を一覧へ含む',()=>{const items=JSON.parse(fs.readFileSync('gallery.json','utf8'));assert.ok(items.some(x=>x.id==='kalimpad-score-seed'));});

test('最新5件を制作日と登録順で選ぶ',()=>{const items=JSON.parse(fs.readFileSync('gallery.json','utf8'));assert.deepEqual(top(items).map(x=>x.id),['20261222-chord-direction','20261222-chime','20261221-intro-pause','20261220-comic-12','20261220-swap-tone']);for(const id of ['kalimpad-comic-07','kalimpad-last-note-theatre'])assert.ok(items.some(x=>x.id===id));});

test('synth-city published asset is included',()=>{const items=JSON.parse(fs.readFileSync('gallery.json','utf8'));assert.ok(items.some(x=>x.id==='kalimpad-synth-city'));});

test('sound-choice-pro published asset is included',()=>{const items=JSON.parse(fs.readFileSync('gallery.json','utf8'));assert.ok(items.some(x=>x.id==='kalimpad-sound-choice-pro'));});

test('公開済みサイドバー画像を一覧へ含む',()=>{const items=JSON.parse(fs.readFileSync('gallery.json','utf8'));assert.ok(items.some(x=>x.id==='kalimpad-sidebar-expression'));});

test('comic04 published asset is included',()=>{const items=JSON.parse(fs.readFileSync('gallery.json','utf8'));assert.ok(items.some(x=>x.id==='kalimpad-comic-04'));});
test('写真背景の記事が先頭で前記事の図も残る',()=>{assert.equal(fs.readFileSync('dev-notes.html','utf8').match(/article-card. href=.notes\/([^"]+)/)[1],'one-photo.html');assert.ok(fs.existsSync('notes/assets/guide-space-cover.png'));assert.ok(fs.existsSync('notes/assets/repeated-note-cover.png'));});
