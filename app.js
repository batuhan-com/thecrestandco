'use strict';
const root=document.body.dataset.root||'';
const designs=[
{id:'willow',name:'Willow Garden',style:['Classic','Botanical'],pattern:['Floral','Botanical'],color:'Pink',image:'product-willow.webp',detail:'sw-pink.webp',description:'Delicate willow branches and softly drawn blossoms create a quiet, romantic atmosphere in dusty rose.'},
{id:'tide',name:'Tide & Linen',style:['Coastal','Classic'],pattern:['Stripe'],color:'Blue',image:'product-tide.webp',detail:'sw-blue.webp',description:'A restrained blue stripe, inspired by the rhythm of coastal interiors and timeless woven textiles.'},
{id:'heron',name:'Evening Heron',style:['Chinoiserie','Botanical'],pattern:['Botanical','Scenic'],color:'Green',image:'product-heron.webp',detail:'sw-green.webp',description:'Graceful birds and curling foliage against a deep green ground give the room a collected, heritage character.'},
{id:'meadow',name:'Golden Meadow',style:['Botanical','Classic'],pattern:['Floral','Botanical'],color:'Neutral',image:'product-meadow.webp',detail:'sw-neutral.webp',description:'An airy meadow of fine wildflowers in muted golden tones, designed to bring natural movement to a space.'},
{id:'rose',name:'Rosewood Parlour',style:['Classic'],pattern:['Floral'],color:'Pink',image:'classic.webp',description:'A softly repeating floral concept with blush tones and a warm traditional sensibility.'},
{id:'harbor',name:'Harbor Stripe',style:['Coastal'],pattern:['Stripe'],color:'Blue',image:'coastal.webp',description:'A calm blue-and-ivory stripe concept for a light, relaxed bedroom or living space.'},
{id:'grove',name:'Jade Grove',style:['Chinoiserie','Botanical'],pattern:['Scenic','Botanical'],color:'Green',image:'chinoiserie.webp',description:'A richly layered botanical scene, with a deep green ground and warm natural accents.'},
{id:'fern',name:'Amber Fern',style:['Botanical'],pattern:['Botanical','Floral'],color:'Neutral',image:'botanical.webp',description:'An expressive foliage concept in warm ochre and cream, with an elegant, organic rhythm.'}
];
const palette=[['Neutral','sw-neutral.webp'],['Green','sw-green.webp'],['Blue','sw-blue.webp'],['Pink','sw-pink.webp']];
const $=id=>document.getElementById(id), panel=$('panel'), status=$('status');
const productURL=d=>root+'product.html?id='+encodeURIComponent(d.id);
const catalogURL=(key,value)=>root+'collections.html'+(value?'?'+key+'='+encodeURIComponent(value):'');
const asset=n=>root+'assets/'+n;
const panelLengthText=x=>x.unit==='cm'?Number((Number(x.length)*2.54).toFixed(2))+' cm':Number(Number(x.length).toFixed(2))+' in';
function readSession(key,fallback){try{const v=JSON.parse(sessionStorage.getItem('crest-v3-'+key));return Array.isArray(v)?v:fallback}catch{return fallback}}
function saveSession(){try{sessionStorage.setItem('crest-v3-favorites',JSON.stringify([...fav]));sessionStorage.setItem('crest-v3-bag',JSON.stringify(bag))}catch{}}
const fav=new Set(readSession('favorites',[]).filter(id=>designs.some(d=>d.id===id)));
const bag=readSession('bag',[]).filter(x=>x&&designs.some(d=>d.id===x.id)&&(x.kind==='sample'||x.kind==='panel')&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=1000&&(!x.material||['Traditional','Peel & stick'].includes(x.material))&&(!x.length||Number.isFinite(x.length)&&x.length>0));
let lastFocus;
const handoff={account:['Your account','Account creation will be available after the store launches. No personal data is collected in this preview.'],shipping:['Shipping & delivery','Production times, delivery destinations and shipping rates are pending manufacturer confirmation.'],returns:['Returns & refunds','Return rules for standard, made-to-measure and defective products will be confirmed before launch.'],sample:['Order a sample','Choose a wallpaper design and add an illustrative sample to your demo bag. Sample sizes, materials and prices require company confirmation.'],contact:['Contact','Verified business contact details will be added before launch.'],privacy:['Privacy & cookies','This static design preview uses no analytics or advertising. Support and newsletter inputs are simulated only and are not sent or saved. Favorites, demo bag and privacy choices use browser session storage. Hosting may maintain standard service logs.'],terms:['Terms of sale','No sale takes place on this preview. Approved terms will be published before the store accepts orders.'],accessibility:['Accessibility','The design targets WCAG 2.2 AA. Full accessibility testing is still required before launch.']};
function announce(t){status.textContent=t;clearTimeout(announce.timer);announce.timer=setTimeout(()=>status.textContent='',3000)}
function card(d){return `<article class="product"><a class="product-image" href="${productURL(d)}" aria-label="View ${d.name}"><img src="${asset(d.image)}" alt="Illustrative ${d.name} wallpaper interior" loading="lazy" width="627" height="627"></a><div class="product-actions"><div><h3><a href="${productURL(d)}">${d.name}</a></h3><p>${d.style[0]} · ${d.color}</p></div><button class="favorite" data-fav="${d.id}" aria-label="${fav.has(d.id)?'Remove from':'Add to'} favorites: ${d.name}" aria-pressed="${fav.has(d.id)}">${fav.has(d.id)?'♥':'♡'}</button></div></article>`}
function swatch(name,img,asLink,selected=false){let content=img?`<span class="pattern-thumb"><img src="${asset(img)}" alt="" width="300" height="300"></span>`:'<span class="pattern-thumb all-patterns">'+palette.map(x=>`<img src="${asset(x[1])}" alt="">`).join('')+'</span>';return asLink?`<a class="swatch pattern-swatch" href="${catalogURL('color',name==='All'?'':name)}">${content}<span>${name==='All'?'All colors':name}</span></a>`:`<button type="button" class="swatch pattern-swatch" data-color="${name==='All'?'':name}" aria-pressed="${selected}">${content}<span>${name==='All'?'All colors':name}</span></button>`}
function updateBag(){ $('bag-count').textContent=bag.reduce((total,x)=>total+x.qty,0);saveSession();document.dispatchEvent(new Event('crest-bag-change')) }
function show(title,body,drawer=false){panel.classList.toggle('bag-drawer',drawer);$('panel-title').textContent=title;$('panel-body').innerHTML=body;if(!panel.open){lastFocus=document.activeElement;panel.showModal()}$('close-panel').focus()}
function openPanel(key){
 if(key==='favorites'){show('Your favorites',fav.size?designs.filter(d=>fav.has(d.id)).map(d=>`<a class="result" href="${productURL(d)}"><img class="bag-thumb" src="${asset(d.image)}" alt=""><span>${d.name}</span><small>View design</small></a>`).join(''):'<p>No saved designs yet. Use the heart next to a design to save it.</p>')}
 else if(key==='bag'){show('Your demo bag',bag.length?bag.map((x,i)=>{let d=designs.find(d=>d.id===x.id);return `<div class="bag-item"><a href="${productURL(d)}" aria-label="View ${d.name}"><img class="bag-thumb" src="${asset(d.image)}" alt=""></a><div><strong><a href="${productURL(d)}">${d.name}</a></strong><p>${x.kind==='sample'?'Sample':x.qty+' panel'+(x.qty===1?'':'s')+' · '+panelLengthText(x)+' length'}</p>${x.material?`<p>${x.material}</p>`:''}<button class="textlink" data-remove="${i}">Remove</button></div></div>`}).join('')+'<p class="demo-note">No payment or actual order will be processed.</p><a class="btn primary" href="'+root+'checkout.html">Preview checkout</a><br><a class="textlink" href="'+catalogURL()+'">Continue exploring</a>':'<p>Your bag is empty. Add a sample or try the measurement calculator on a product.</p><a class="btn primary" href="'+catalogURL()+'">Browse wallpaper</a>',true)}
 else if(handoff[key])show(handoff[key][0],'<p>'+handoff[key][1]+'</p>'+(key==='sample'?'<a class="btn primary" href="'+catalogURL()+'">Browse wallpaper</a>':''))
}
const nav=$('nav'), mega=$('mega'), search=$('search-dropdown'), searchToggle=$('search-toggle'), mobileToggle=$('mobile-nav'), wallpaperToggle=$('wallpaper-menu');
function closeMenu(returnFocus=false){const hadMega=!mega.hidden,hadMobile=nav.classList.contains('open');mega.hidden=true;wallpaperToggle.setAttribute('aria-expanded','false');nav.classList.remove('open');mobileToggle.setAttribute('aria-expanded','false');if(returnFocus){if(hadMobile)mobileToggle.focus();else if(hadMega)wallpaperToggle.focus()}}
function closeSearch(returnFocus=false){if(search.hidden)return;search.hidden=true;searchToggle.setAttribute('aria-expanded','false');if(returnFocus)searchToggle.focus()}
function updateSearch(){const q=$('search-input').value.trim().toLowerCase(),list=designs.filter(d=>[d.name,d.color,...d.style,...d.pattern].join(' ').toLowerCase().includes(q));$('search-results').innerHTML=list.length?list.map(d=>`<a class="result" href="${productURL(d)}"><img src="${asset(d.image)}" alt="" width="48" height="40"><span>${d.name}</span><small>${d.style[0]}</small></a>`).join(''):'<p>No matching designs. Try a style or color.</p>'}
searchToggle.addEventListener('click',()=>{if(!search.hidden){closeSearch(true);return}closeMenu();search.hidden=false;searchToggle.setAttribute('aria-expanded','true');updateSearch();$('search-input').focus()});
$('search-input').addEventListener('input',updateSearch);$('search-close').addEventListener('click',()=>closeSearch(true));
wallpaperToggle.addEventListener('click',()=>{closeSearch();const open=mega.hidden;mega.hidden=!open;wallpaperToggle.setAttribute('aria-expanded',String(open))});
mobileToggle.addEventListener('click',()=>{closeSearch();const open=nav.classList.toggle('open');mobileToggle.setAttribute('aria-expanded',String(open));if(!open)closeMenu()});
$('close-panel').addEventListener('click',()=>panel.close());panel.addEventListener('close',()=>lastFocus?.focus());
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.open){if(!search.hidden)closeSearch(true);else closeMenu(true)}});
document.addEventListener('click',e=>{
 const p=e.target.closest('[data-panel]'),v=e.target.closest('[data-fav]'),s=e.target.closest('[data-sample]'),r=e.target.closest('[data-remove]');
 if(p){closeMenu();closeSearch();openPanel(p.dataset.panel)}
 if(v){const id=v.dataset.fav;if(!designs.some(d=>d.id===id))return;fav.has(id)?fav.delete(id):fav.add(id);document.querySelectorAll('[data-fav="'+id+'"]').forEach(el=>{el.textContent=fav.has(id)?'♥':'♡';el.setAttribute('aria-pressed',String(fav.has(id)));el.setAttribute('aria-label',(fav.has(id)?'Remove from':'Add to')+' favorites: '+designs.find(d=>d.id===id).name)});saveSession();announce(fav.has(id)?'Design saved to favorites.':'Design removed from favorites.')}
 if(s&&designs.some(d=>d.id===s.dataset.sample)){bag.push({id:s.dataset.sample,kind:'sample',qty:1,material:document.querySelector('[name="material"]:checked')?.value});updateBag();openPanel('bag');announce('Sample added to demo bag.')}
 if(r){bag.splice(Number(r.dataset.remove),1);updateBag();openPanel('bag')}
 if(e.target.closest('nav a'))closeMenu();if(!e.target.closest('header')){closeMenu();closeSearch()}
});
updateBag();
if($('products'))$('products').innerHTML=designs.slice(0,4).map(card).join('');
if($('swatches'))$('swatches').innerHTML=[['All',null],...palette].map(x=>swatch(...x,true)).join('');

// A non-transactional end-to-end review, with no personal data or payment form.
if($('review-items')){
 function renderReview(){
  $('review-items').innerHTML=bag.length?bag.map((x,i)=>{const d=designs.find(v=>v.id===x.id);return `<article class="review-item"><a href="${productURL(d)}" aria-label="View ${d.name}"><img src="${asset(d.image)}" alt="" width="627" height="627"></a><div><h2><a href="${productURL(d)}">${d.name}</a></h2><p>${x.kind==='sample'?'Sample · Quantity 1':x.qty+' panel'+(x.qty===1?'':'s')+' · '+panelLengthText(x)+' length'}</p>${x.material?`<p>${x.material}</p>`:''}<button class="textlink" data-review-remove="${i}">Remove</button></div></article>`}).join(''):'<div class="empty-results"><h2>Your selection is empty</h2><p>Browse the collection and add a sample or panel configuration.</p><a class="btn primary" href="'+catalogURL()+'">Browse wallpaper</a></div>';
  $('review-count').textContent=bag.length+' selected item'+(bag.length===1?'':'s');$('finish-preview').disabled=!bag.length;
 }
 $('review-items').addEventListener('click',e=>{const b=e.target.closest('[data-review-remove]');if(b){bag.splice(Number(b.dataset.reviewRemove),1);updateBag()}});
 $('finish-preview').addEventListener('click',()=>{$('review-status').innerHTML='<p class="demo-note"><strong>Preview complete.</strong> No order or payment was submitted.</p>';$('finish-preview').disabled=true});
 document.addEventListener('crest-bag-change',renderReview);renderReview();
}

// Catalog: all controls remain visible and filters are reflected in the shareable URL.
if($('catalog-products')){
 const allowed={color:palette.map(x=>x[0]),style:['Classic','Coastal','Chinoiserie','Botanical'],pattern:['Floral','Stripe','Botanical','Scenic']};
 let facets={color:'',style:'',pattern:''};
 function readFacets(){const params=new URLSearchParams(location.search);for(const k of Object.keys(allowed)){const v=params.get(k);facets[k]=allowed[k].includes(v)?v:''}}
 function syncURL(){const u=new URL(location.href);for(const k of Object.keys(facets)){facets[k]?u.searchParams.set(k,facets[k]):u.searchParams.delete(k)}history.replaceState(null,'',u)}
 function renderCatalog(){
  const list=designs.filter(d=>(!facets.color||d.color===facets.color)&&(!facets.style||d.style.includes(facets.style))&&(!facets.pattern||d.pattern.includes(facets.pattern)));
  if($('sort').value==='az')list.sort((a,b)=>a.name.localeCompare(b.name));if($('sort').value==='za')list.sort((a,b)=>b.name.localeCompare(a.name));
  $('filter-summary').textContent=list.length+' design'+(list.length===1?'':'s')+(Object.values(facets).some(Boolean)?' · '+Object.values(facets).filter(Boolean).join(' / '):'');
  $('catalog-products').innerHTML=list.length?list.map(card).join(''):'<div class="empty-results"><h2>No matching designs</h2><p>Try another color or clear one of your filters.</p><button class="btn primary" data-reset>Clear filters</button></div>';
  $('catalog-colors').querySelectorAll('[data-color]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.color===facets.color)));
  $('facet-style').value=facets.style;$('facet-pattern').value=facets.pattern;
 }
 readFacets();$('catalog-colors').innerHTML=[['All',null],...palette].map(x=>swatch(...x,false)).join('');
 $('catalog-colors').addEventListener('click',e=>{const b=e.target.closest('[data-color]');if(!b)return;facets.color=b.dataset.color;syncURL();renderCatalog()});
 for(const k of ['style','pattern'])$('facet-'+k).addEventListener('change',e=>{facets[k]=e.target.value;syncURL();renderCatalog()});
 $('sort').addEventListener('change',renderCatalog);
 function reset(){facets={color:'',style:'',pattern:''};syncURL();renderCatalog()}
 $('reset-filters').addEventListener('click',reset);$('catalog-products').addEventListener('click',e=>{if(e.target.closest('[data-reset]'))reset()});
 addEventListener('popstate',()=>{readFacets();renderCatalog()});renderCatalog();
}

// Product template: actual navigable URL, concept photos, provisional materials, and an explicit illustrative panel calculation.
if($('product-content')){
 const id=new URLSearchParams(location.search).get('id'),d=designs.find(x=>x.id===id);
 if(!d){$('product-content').innerHTML='<section class="section"><h1>Design not found</h1><a class="btn primary" href="'+catalogURL()+'">Browse wallpaper</a></section>'}
 else{
 document.title=d.name+' — The Crest & Co.';
 $('product-content').innerHTML=`
 <nav class="breadcrumb" aria-label="Breadcrumb"><a href="${root}index.html">Home</a><span>/</span><a href="${catalogURL()}">Wallpaper</a><span>/</span><span>${d.name}</span></nav>
 <div class="product-layout"><div class="gallery"><div class="gallery-main" id="gallery-main"><img id="gallery-image" src="${asset(d.image)}" alt="${d.name} illustrative room view" width="627" height="627"></div><div class="gallery-thumbs" aria-label="Product image views"><button type="button" data-view="room" aria-pressed="true"><img src="${asset(d.image)}" alt="">Room view</button><button type="button" data-view="detail" aria-pressed="false"><img src="${asset(d.detail||d.image)}" alt="">Pattern detail</button></div><p class="gallery-caption">Illustrative design imagery; not a production-ready repeat or color proof.</p></div>
 <div class="product-info"><div class="product-intro"><p class="collection-label">${d.style[0]} wallpaper</p><div class="product-title"><h1>${d.name}</h1><button class="favorite" data-fav="${d.id}" aria-label="${fav.has(d.id)?'Remove from':'Add to'} favorites: ${d.name}" aria-pressed="${fav.has(d.id)}">${fav.has(d.id)?'♥':'♡'}</button></div><p>${d.description}</p><p class="demo-note">Design concept · Pricing and materials pending</p></div>
 <div class="product-options"><div class="product-color"><img src="${asset(d.detail||d.image)}" alt="" width="48" height="48"><span>Color family: <strong>${d.color}</strong></span><a class="textlink" href="${catalogURL('color',d.color)}">Explore ${d.color.toLowerCase()}</a></div>
 <fieldset><legend>Material <span class="muted">(demo)</span></legend><div class="choice-row"><label><input type="radio" name="material" value="Traditional" checked><span>Traditional</span></label><label><input type="radio" name="material" value="Peel &amp; stick"><span>Peel &amp; stick</span></label></div></fieldset>
 <button class="btn secondary sample-action" data-sample="${d.id}">Add sample to demo bag</button></div>
 <div class="calculator" id="calculator"><h2>Measure your wall</h2><p>Try our illustrative panel calculator for one rectangular wall.</p><form id="calc-form"><fieldset><legend>Unit of measurement</legend><div class="choice-row unit-row"><label><input type="radio" name="unit" value="in" checked><span>Inches (in)</span></label><label><input type="radio" name="unit" value="cm"><span>Centimeters (cm)</span></label></div></fieldset>
 <div class="measure-grid"><label for="wall-width">Wall width <span class="unit-label">(in)</span><input id="wall-width" type="number" min="0.1" max="10000" step="any" value="40" required inputmode="decimal"></label><label for="wall-height">Wall height <span class="unit-label">(in)</span><input id="wall-height" type="number" min="0.1" max="10000" step="any" value="102" required inputmode="decimal"></label></div>
 <label class="panel-select">Panel length<select id="panel-length"><option value="custom">Custom length</option><option value="96">96 in / 8 ft</option><option value="108">108 in / 9 ft</option><option value="120">120 in / 10 ft</option></select></label>
 <button class="btn primary calculate-btn" type="submit">Calculate panels</button></form>
 <div id="calc-result" class="calc-result" aria-live="polite"></div><p class="calculator-note">Demo assumptions: 24 in usable panel width and 4 in total trimming allowance. No repeat matching, openings, waste or production limits are modeled. Final specifications require manufacturer approval.</p><button class="btn primary add-config" id="add-config" disabled>Add configuration to demo bag</button></div>
 <details class="product-detail"><summary>Design details</summary><p>Style: ${d.style.join(', ')}. Pattern: ${d.pattern.join(', ')}. Wallpaper repeat, scale, substrate and installation instructions will be confirmed before launch.</p></details><details class="product-detail"><summary>Delivery &amp; returns</summary><p>Production, delivery and return policies are pending approval. No orders are processed in this preview.</p></details></div></div>`;
 const gi=$('gallery-image'),gm=$('gallery-main');document.querySelectorAll('[data-view]').forEach(btn=>btn.addEventListener('click',()=>{const detail=btn.dataset.view==='detail';gi.src=asset(detail&&d.detail?d.detail:d.image);gi.alt=d.name+(detail?' illustrative pattern detail':' illustrative room view');gm.classList.toggle('detail-zoom',detail&&!d.detail);document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))}));
 let unit='in',calculation=null; const fmt=n=>Number(n.toFixed(unit==='cm'?2:1)).toLocaleString('en-US'),toIn=v=>unit==='cm'?v/2.54:v,display=v=>fmt(unit==='cm'?v*2.54:v)+' '+unit;
 function invalidate(){calculation=null;$('add-config').disabled=true;$('calc-result').innerHTML='<p>Calculate to update your panel estimate.</p>'}
 function calculate(){
  const width=toIn(Number($('wall-width').value)),height=toIn(Number($('wall-height').value)),choice=$('panel-length').value;
  if(!Number.isFinite(width)||!Number.isFinite(height)||width<=0||height<=0||width>10000||height>10000){invalidate();$('calc-result').textContent='Enter valid positive wall dimensions.';return}
  const qty=Math.ceil(width/24-1e-9),minimum=Math.ceil(height+4-1e-9),length=choice==='custom'?minimum:Number(choice);
  if(length<minimum){invalidate();$('calc-result').textContent='Selected panel is too short. Choose at least '+display(minimum)+' or custom length.';return}
  calculation={qty,length,minimum};$('calc-result').innerHTML=`<div class="calc-result-head"><strong>${qty} panel${qty===1?'':'s'}</strong><span>Illustrative estimate</span></div><dl><div><dt>Usable width per panel</dt><dd>${display(24)}</dd></div><div><dt>Panel length</dt><dd>${display(length)}</dd></div><div><dt>Total width coverage</dt><dd>${display(qty*24)}</dd></div><div><dt>Height allowance</dt><dd>${display(4)}</dd></div></dl>`;$('add-config').disabled=false;
 }
 document.querySelectorAll('[name="unit"]').forEach(el=>el.addEventListener('change',()=>{const prev=unit;unit=el.value;for(const id of ['wall-width','wall-height']){const input=$(id);if(input.value!=='')input.value=Number((Number(input.value)*(prev==='in'?2.54:1/2.54)).toFixed(2))}document.querySelectorAll('.unit-label').forEach(x=>x.textContent='('+unit+')');for(const option of $('panel-length').options){if(option.value!=='custom')option.textContent=unit==='cm'?fmt(Number(option.value)*2.54)+' cm':option.value+' in / '+Number(option.value)/12+' ft'}calculate()}));
 $('calc-form').addEventListener('submit',e=>{e.preventDefault();calculate()});
 ['wall-width','wall-height','panel-length'].forEach(id=>$(id).addEventListener('input',invalidate));
 $('add-config').addEventListener('click',()=>{if(!calculation)return;bag.push({id:d.id,kind:'panel',qty:calculation.qty,length:calculation.length,unit,material:document.querySelector('[name="material"]:checked').value});updateBag();openPanel('bag');announce('Configuration added to demo bag.')});calculate();
 const score=x=>Number(x.color===d.color)*20+x.style.filter(s=>d.style.includes(s)).length*30+x.pattern.filter(p=>d.pattern.includes(p)).length*25;
 $('related-products').innerHTML=designs.filter(x=>x.id!==d.id).sort((a,b)=>score(b)-score(a)).slice(0,4).map(card).join('');$('related-section').hidden=false;
 }
}

if(document.querySelector(".hero")){
// The first hero scene is static HTML. Subsequent photographs load only after it.
const hero=document.querySelector('.hero'), slides=[...hero.querySelectorAll('[data-hero-slide]')], motion=matchMedia('(prefers-reduced-motion: reduce)');
let active=0, timer, userPaused=motion.matches, hovering=false, focused=false, inView=true, revision=0;
const pause=$('hero-pause'),heroControls=hero.querySelector('.hero-controls');
heroControls.hidden=false;
function pauseIcon(){
 pause.setAttribute('aria-label',userPaused?'Play carousel':'Pause carousel');
 pause.innerHTML=userPaused?'<svg viewBox="0 0 24 24"><path d="m9 5 11 7-11 7z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14"/></svg>';
}
function schedule(){
 clearTimeout(timer);
 hero.classList.toggle('is-paused',userPaused||hovering||focused||!inView||document.hidden);
 if(!userPaused&&!hovering&&!focused&&inView&&!document.hidden)timer=setTimeout(()=>goTo(active+1,false),7000);
}
function prepare(i){
 const img=slides[i].querySelector('img');if(!img.getAttribute('src'))img.src=img.dataset.src;
 return img.decode?img.decode().catch(()=>{}):Promise.resolve();
}
async function goTo(next,manual){
 clearTimeout(timer);const token=++revision;next=(next+slides.length)%slides.length;
 await prepare(next);if(token!==revision)return;
 if(slides[next].querySelector('img').naturalWidth===0){schedule();return}
 slides.forEach((el,i)=>{el.classList.toggle('is-active',i===next);el.inert=i!==next;if(i===next)el.removeAttribute('aria-hidden');else el.setAttribute('aria-hidden','true')});
 active=next;$('hero-current').textContent=String(active+1).padStart(2,'0');
 if(manual)$('hero-status').textContent='Collection '+(active+1)+' of '+slides.length;
 prepare((active+1)%slides.length);schedule();
}
function manual(next){userPaused=true;pauseIcon();goTo(next,true)}
$('hero-prev').addEventListener('click',()=>manual(active-1));
$('hero-next').addEventListener('click',()=>manual(active+1));
pause.addEventListener('click',()=>{userPaused=!userPaused;pauseIcon();schedule()});
hero.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovering=true;schedule()}});
hero.addEventListener('pointerleave',()=>{hovering=false;schedule()});
hero.addEventListener('focusin',()=>{focused=true;schedule()});
hero.addEventListener('focusout',e=>{if(!hero.contains(e.relatedTarget)){focused=false;schedule()}});
document.addEventListener('visibilitychange',schedule);
motion.addEventListener('change',()=>{if(motion.matches)userPaused=true;pauseIcon();schedule()});
if('IntersectionObserver' in window){
 const visibility=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;schedule()},{threshold:.1});visibility.observe(hero);
 if(!motion.matches){
  const reveals=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('revealed');reveals.unobserve(entry.target)}},{threshold:.10});
  document.querySelectorAll('.style-grid,.color-inner,.products,.trade-copy,.journal-grid').forEach(el=>reveals.observe(el));
 }
}
pauseIcon();const firstImage=slides[0].querySelector('img');if(firstImage.complete){prepare(1);schedule()}else firstImage.addEventListener('load',()=>{prepare(1);schedule()},{once:true});

}
