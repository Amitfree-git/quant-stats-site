'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const {stats}=require('../assets/correlation.js');
const courses=[
 {lesson:'l04',id:'covariance-pairing',date:'2026-10-14',answer:'pairing-answer',image:'covariance-pairing-20261014.png',width:1800,height:2280,bytes:353830,hash:'7af6469638be6d194fc023ff2cab540fb26afb565125cddbfc960d6b05da3e6f'},
 {lesson:'l03',id:'volatility-observation-windows',date:'2026-10-15',answer:'windows-answer',image:'volatility-windows-20261015.png',width:1600,height:1380,bytes:177569,hash:'e10d2249123002d26cd24ea584854d642619ac86c31fe468f85d6354fd528ff7'},
 {lesson:'l03',id:'squared-deviations-volatility',date:'2026-10-16',answer:'squared-answer',image:'squared-deviations-20261016.png',width:1600,height:1900,bytes:256759,hash:'01a76d0d58861cd2ce10d39f4eacd3144dc5b31dd5a45b4f0aa3ca6253be6611'},
 {lesson:'l23',id:'cross-sectional-pearson-ic',date:'2026-10-17',answer:'ic-daily-answer',image:'cross-sectional-pearson-ic-20261017.png',width:1800,height:2280,bytes:301756,hash:'5bbf3c8a9ff0fbc47ab58a4d4fd358ab8be91307fbd001eb051cd2acdd4c7995'},
 {lesson:'l24',id:'rank-ic-order',date:'2026-12-30',answer:'rank-ic-order-answer',image:'rank-ic-order-20261230.png',width:1440,height:1000,bytes:110312,hash:'355dc75f803a8decf22a1b8e4ad0bf7c88c8dc331b26795a7b4619be3452b012'},
 {lesson:'l25',id:'icir-mean-stability',date:'2026-12-31',answer:'icir-mean-answer',image:'icir-stability-20261231.png',width:1440,height:1000,bytes:112231,hash:'464d98812914318c70fb2134d724cc21e98c9c83180abef61d063a26dbb7d8b3'},
 {lesson:'l26',id:'quantile-spread-monotonicity',date:'2027-01-01',answer:'quantile-monotonicity-answer',image:'factor-quantile-monotonicity-20270101.png',width:1440,height:1000,bytes:145353,hash:'1f13b2a7b50538166a9d9b3e89d17ecc89477abbf0d93c54fba43837675b15d4'},
 {lesson:'l27',id:'ic-decay-turnover-cost',date:'2027-01-02',answer:'decay-turnover-answer',image:'ic-decay-turnover-cost-20270102.png',width:1440,height:1000,bytes:159325,hash:'8e9317da41897847e3210ab321bf65ba3001b6bd76bd48949af1414603fbc4e4'}
];
function data(){const box={window:{}};vm.runInNewContext(fs.readFileSync('assets/content.js','utf8'),box);return box.window.QS_CONTENT;}
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-12,`${actual} != ${expected}`);
test('October 14 pairing changes covariance while preserving each marginal distribution',()=>{
 const a=[1,1,5,5],models=[[[2,2,4,4],2,[2,2,2,2]],[[2,4,2,4],0,[2,-2,-2,2]],[[4,4,2,2],-2,[-2,-2,-2,-2]]];
 for(const [b,cov,products] of models){const s=stats(a,b);close(s.meanX,3);close(s.meanY,3);close(s.sdX,2);close(s.sdY,1);close(s.cov,cov);assert.deepEqual(s.products,products);}
 const reversed=stats([5,5,1,1],[4,2,4,2]);close(reversed.cov,0);
 const swapped=stats(a,[2,2,4,4]);close(swapped.cov,2);
 for(const s of [reversed,swapped]){close(s.sdX**2,4);close(s.sdY**2,1);}
});
test('October 15 descriptive daily volatility depends on observation window, not a change of return frequency',()=>{
 const first=[-1,1,-1,1],last=[-3,3,-3,3],practice=[-2,2,-2,2];
 close(stats(first,first).sdX,1);close(stats(last,last).sdX,3);
 const full=stats(first.concat(last),first.concat(last));close(full.meanX,0);close(full.sdX,Math.sqrt(5));assert.equal(full.sdX.toFixed(2),'2.24');
 close(stats(practice,practice).sdX,2);const p=stats(first.concat(practice),first.concat(practice));close(p.sdX,Math.sqrt(2.5));assert.equal(p.sdX.toFixed(2),'1.58');
 assert.notEqual(full.sdX,2);assert.notEqual(p.sdX,1.5);
});
test('October 16 equal mean absolute deviation can have different variance and scale quadratically',()=>{
 const a=stats([-1,-1,1,1],[-1,-1,1,1]),b=stats([-2,0,0,2],[-2,0,0,2]),c=stats([-3,0,0,3],[-3,0,0,3]);
 const mad=s=>s.dx.reduce((sum,v)=>sum+Math.abs(v),0)/s.dx.length;
 close(mad(a),1);close(mad(b),1);close(mad(c),1.5);close(a.cov,1);close(b.cov,2);close(c.cov,4.5);
 assert.equal(b.sdX.toFixed(2),'1.41');assert.equal(c.sdX.toFixed(2),'2.12');close(c.cov/b.cov,2.25);close(c.sdX/b.sdX,1.5);
 const recap=stats([-2,-1,1,2],[-2,-1,1,2]);close(recap.meanX,0);close(recap.cov,2.5);close(mad(recap),1.5);assert.equal(recap.sdX.toFixed(2),'1.58');
});
test('October 17 cross-sectional Pearson IC uses paired centered values and is invariant to a common return shift',()=>{
 const x=[1,2,3,4,5],y=[1,0,2,1,6],s=stats(x,y),shift=stats(x,y.map(v=>v-3));
 close(s.meanX,3);close(s.meanY,2);assert.deepEqual(s.dx,[-2,-1,0,1,2]);assert.deepEqual(s.dy,[-1,-2,0,-1,4]);assert.deepEqual(s.products,[2,2,0,-1,8]);
 close(s.products.reduce((a,b)=>a+b,0),11);close(s.dx.reduce((a,b)=>a+b*b,0),10);close(s.dy.reduce((a,b)=>a+b*b,0),22);close(s.rho,11/Math.sqrt(220));assert.equal(s.rho.toFixed(3),'0.742');
 close(shift.meanY,-1);assert.deepEqual(shift.dy,s.dy);close(shift.rho,s.rho);close(stats(x,y.map(v=>v/100)).rho,s.rho);assert.equal(stats([3,3,3,3,3],y).rho,null);
});
for(const course of courses){
 test(`${course.date} course is unique, source-matched, searchable and has a folded answer`,()=>{
  const d=data(),l=d.lessons.find(x=>x.id===course.lesson);assert.equal(JSON.stringify(l),JSON.stringify(d.items.find(x=>x.id===course.lesson)));
  const section=l.html.match(new RegExp(`<section class="cor-daily" aria-labelledby="${course.id}">[\\s\\S]*?<\\/section>`))?.[0];assert.ok(section,`missing ${course.id}`);
  assert.ok(section.includes(course.date));assert.equal(l.html.split(`id="${course.id}"`).length,2);
  const source=fs.readFileSync('课程源文件/'+l.sourcePath,'utf8').replaceAll('../../assets/images/','assets/images/');assert.ok(source.includes(section));
  for(const [,level,id,title] of section.matchAll(/<(h[23]) id="([^"]+)">([^<]+)<\/h[23]>/g)){
   assert.equal(l.toc.filter(x=>x.id===id).length,1,id);assert.equal(l.toc.find(x=>x.id===id).level,level);assert.equal(l.toc.find(x=>x.id===id).text,title);
  }
  const detail=section.match(new RegExp(`<details([^>]*)id="${course.answer}"([^>]*)>\\s*<summary>`));assert.ok(detail,course.answer);assert.ok(!/\bopen\b/.test(detail[1]+detail[2]));
  assert.equal(new Set(l.toc.map(x=>x.id)).size,l.toc.length);assert.ok(l.searchText.includes(course.date));
  for(const term of ['/Users/','/workspace/','libfile_','<script','私人聊天'])assert.ok(!section.includes(term),term);
 });
 test(`${course.date} PNG is the exact original with correct dimensions and accessible markup`,()=>{
  const png=fs.readFileSync('assets/images/'+course.image);assert.equal(png.length,course.bytes);assert.equal(png.readUInt32BE(16),course.width);assert.equal(png.readUInt32BE(20),course.height);assert.equal(crypto.createHash('sha256').update(png).digest('hex'),course.hash);
  const l=data().lessons.find(x=>x.id===course.lesson);assert.ok(l.html.includes(`src="assets/images/${course.image}" width="${course.width}" height="${course.height}"`));
 });
}
test('new foundations are placed within their related topics',()=>{
 const d=data(),l03=d.lessons.find(x=>x.id==='l03'),l04=d.lessons.find(x=>x.id==='l04'),l23=d.lessons.find(x=>x.id==='l23');
 const ordered=(html,ids)=>{for(let i=1;i<ids.length;i++)assert.ok(html.indexOf(`id="${ids[i-1]}"`)<html.indexOf(`id="${ids[i]}"`),ids.join(' → '));};
 ordered(l03.html,['section-2','squared-deviations-volatility','section-4','section-8','volatility-observation-windows','section-9']);ordered(l04.html,['centered-covariance','covariance-pairing','pearson']);ordered(l23.html,['ic','cross-sectional-pearson-ic','ic-2']);
 assert.equal(l03.html.split('id="volatility-basic-recap"').length,2);assert.match(l03.html,/平均绝对偏差.*1.5/);
});
test('L23 example selects both factor and return columns from the same rows before cleaning',()=>{
 const l23=data().lessons.find(x=>x.id==='l23');
 assert.match(l23.html,/x = day\[\[factor_col, return_col\]\]\.replace\(\[np\.inf, -np\.inf\], np\.nan\)\.dropna\(\)/);assert.ok(!JSON.stringify(l23).includes('dayfactor_col'));
});

test('December 30 ranks preserve monotonic ordering but respond to a swapped pair',()=>{
 const x=[1,2,3,4,5],r=[1,2,3,4,40];
 assert.equal(stats(x,r).rho.toFixed(3),'0.753');close(stats(x,x).rho,1);
 close(stats(x,[1,3,2,4,5]).rho,0.9);assert.equal(stats([1,1,1,1,1],r).rho,null);
});
test('L24 keeps literal single TeX command slashes and executable paired-column selection',()=>{
 const l=data().lessons.find(x=>x.id==='l24'),h=l.html,bs=String.fromCharCode(92);
 const sec=h.match(/<section class="cor-daily" aria-labelledby="rank-ic-order">[\s\S]*?<\/section>/)[0];
 assert.ok(sec.includes('t'+bs+'to t+h'));assert.ok(!sec.includes(bs+bs+'to'));
 assert.ok(sec.includes(bs+'sum_i'));assert.ok(!sec.includes(bs+bs+'sum_i'));
 assert.ok(h.includes('{N}'+bs+'right)'));assert.ok(h.includes('day[[factor_col, return_col]].replace'));
 assert.match(h,/严格递增变换不变/);
});

test('December 31 equal mean IC can have unequal sample dispersion and ICIR',()=>{
 const sample=v=>{const m=v.reduce((a,b)=>a+b,0)/v.length;const sd=Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/(v.length-1));return {m,sd,ir:sd>0?m/sd:null,positive:v.filter(x=>x>0).length/v.length};};
 const a=sample([.02,.04,.04,.06]), b=sample([-.04,0,.08,.12]), c=sample([.02,.02,.06,.06]);
 for(const x of [a,b,c])close(x.m,.04);
 close(a.sd,Math.sqrt(.0008/3));close(b.sd,Math.sqrt(.016/3));close(c.sd,Math.sqrt(.0016/3));
 assert.deepEqual([a.ir.toFixed(2),b.ir.toFixed(2),c.ir.toFixed(2)],['2.45','0.55','1.73']);
 assert.deepEqual([a.positive,b.positive,c.positive],[1,.5,1]);assert.equal(sample([.04,.04,.04,.04]).ir,null);
});
test('L25 monthly and rolling TeX are intact and section targets stay unique',()=>{
 const l=data().lessons.find(x=>x.id==='l25'),h=l.html,bs=String.fromCharCode(92);
 assert.ok(h.includes(bs+'overline{IC}_{monthly}'));assert.ok(h.includes(bs+'sum_{j=0}'));assert.ok(h.includes(bs+'sum_{t=1}^{T}'));
 assert.ok(!h.includes('<em>{monthly}'));assert.ok(!h.includes('<em>{t,L}'));
 const ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size);
 assert.ok(h.includes('s.mean() / sd if sd > 0 else np.nan'));assert.ok(h.includes('rolling_std.where(rolling_std > 0)'));
});

test('January 1 equal extreme-group spreads do not imply monotonicity or identify the Top20',()=>{
 const a=[-1,-.5,0,.5,1],b=[-1,.6,1.2,-.4,1],c=[-1.5,-.5,0,.5,.8];
 const spread=v=>v.at(-1)-v[0], monotone=v=>v.every((x,i)=>i===0||x>=v[i-1]);
 close(spread(a),2);close(spread(b),2);close(spread(c),2.3);
 assert.equal(monotone(a),true);assert.equal(monotone(b),false);assert.equal(monotone(c),true);
 assert.equal(500/5,100);close(20/500,.04);
 const h=data().lessons.find(x=>x.id==='l26').html;
 const sec=h.match(/<section class="cor-daily" aria-labelledby="quantile-spread-monotonicity">[\s\S]*?<\/section>/)[0];
 const bs=String.fromCharCode(92);assert.ok(sec.includes(bs+'sum_{i'+bs+'in Q_q}'));
 assert.ok(!sec.includes(bs+bs+'sum'));assert.ok(sec.includes('2.3 个百分点'));
 assert.ok(h.indexOf('id="section-2"')<h.indexOf('id="quantile-spread-monotonicity"'));
 assert.ok(h.indexOf('id="quantile-spread-monotonicity"')<h.indexOf('id="section-3"'));
});

test('January 2 cost uses actual two-sided traded notional, not half-sum turnover at a per-side rate',()=>{
 const rebalance=(replaced,gross,bps)=>{const buy=replaced/20,sell=buy,turnover=(buy+sell)/2,notional=buy+sell,cost=bps*notional;return {turnover,notional,cost,net:gross-cost};};
 const fast=rebalance(4,7,10),slow=rebalance(1,5,10);
 for(const [x,t,n,c,r] of [[fast,.2,.4,4,3],[slow,.05,.1,1,4]]){close(x.turnover,t);close(x.notional,n);close(x.cost,c);close(x.net,r);}
 close(rebalance(4,7,5).net,5);close(rebalance(1,5,5).net,4.5);
 assert.ok(fast.net<slow.net);assert.ok(rebalance(4,7,5).net>rebalance(1,5,5).net);
 const l=data().lessons.find(x=>x.id==='l27'),h=l.html,bs=String.fromCharCode(92);
 const sec=h.match(/<section class="cor-daily" aria-labelledby="ic-decay-turnover-cost">[\s\S]*?<\/section>/)[0];
 assert.ok(sec.includes('2c'+bs+'tau'));assert.ok(sec.includes('4.5 bp'));assert.ok(sec.includes(bs+'to t+d+h'));
 assert.ok(h.includes('E(R^{net}_h)'));assert.ok(!h.includes('R^{net}<em>h'));assert.ok(h.includes('则应传入20 bp'));
 assert.ok(h.indexOf('id="section-8"')<h.indexOf('id="ic-decay-turnover-cost"'));
 assert.ok(h.indexOf('id="ic-decay-turnover-cost"')<h.indexOf('id="break-even-cost"'));
});
