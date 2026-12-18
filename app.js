'use strict';
const designs=[
{id:'willow',name:'Willow Garden',tags:['Classic','Floral','Pink','Botanical'],color:'Pink',image:'product-willow.webp'},
{id:'tide',name:'Tide & Linen',tags:['Coastal','Stripe','Blue'],color:'Blue',image:'product-tide.webp'},
{id:'heron',name:'Evening Heron',tags:['Chinoiserie','Botanical','Green'],color:'Green',image:'product-heron.webp'},
{id:'meadow',name:'Golden Meadow',tags:['Botanical','Neutral','Floral'],color:'Neutral',image:'product-meadow.webp'}];
const colors=[['All','#fcfaf6'],['Neutral','#d9cbb6'],['Green','#7b9079'],['Blue','#869cae'],['Pink','#c7a09e']];
const $=id=>document.getElementById(id), panel=$('panel'), status=$('status'), fav=new Set(), bag=[];let filter='All',lastFocus;
const handoff={account:['Your account','Account creation will be available once the store launches. This design preview does not collect personal data.'],trade:['Trade program','A dedicated professional account and project tools are planned. Registration, pricing and sample benefits will be defined with the company.'],shipping:['Shipping & delivery','Production times, delivery destinations and shipping rates are pending manufacturer confirmation.'],returns:['Returns & refunds','Return rules for standard, made-to-measure and defective products will be confirmed before launch.'],sample:['Order a sample','Sample sizes, materials and prices are not confirmed yet. Explore the illustrative catalog to see the proposed experience.'],contact:['Contact','Verified business contact details will be added before launch.'],privacy:['Privacy & cookies','This static design preview has no analytics, ads, or customer-data forms. Favorites and sample selections remain in memory and reset on reload. Hosting may maintain standard service logs.'],terms:['Terms of sale','No sale takes place on this preview. Approved terms will be published before the store accepts orders.'],accessibility:['Accessibility','The design is targeting WCAG 2.2 AA. Full accessibility testing is still required before launch.'],journal1:['Finding the right scale','Consider the scale of repeat relative to furniture, room size and viewing distance. Request a physical sample before committing to a full wall.'],journal2:['Build a palette','Start with the wallpaper’s dominant color, then choose two supporting tones for fabric, paint and furnishings. View samples in daylight and evening light.']};
function announce(t){status.textContent=t;clearTimeout(announce.timer);announce.timer=setTimeout(()=>status.textContent='',2500)}
function render(){const shown=filter==='All'?designs:designs.filter(d=>d.tags.includes(filter));$('filter-summary').textContent=filter==='All'?'Explore our illustrative design edit.':shown.length+' illustrative design'+(shown.length===1?'':'s')+' · '+filter;$('clear-filter').hidden=filter==='All';$('products').innerHTML=shown.length?shown.map(d=>`<article class="product"><button class="product-image" data-product="${d.id}" aria-label="View ${d.name}"><img src="assets/${d.image}" alt="Illustrative wallpaper interior for ${d.name}" loading="lazy" width="627" height="627"></button><div class="product-actions"><div><h3>${d.name}</h3><p>${d.tags[0]} · Design concept</p></div><button class="favorite" data-fav="${d.id}" aria-label="${fav.has(d.id)?'Remove from':'Add to'} favorites: ${d.name}" aria-pressed="${fav.has(d.id)}">${fav.has(d.id)?'♥':'♡'}</button></div></article>`).join(''):'<p>No matching designs in this preview. Explore all wallpaper.</p>';$('swatches').innerHTML=colors.map(([name,c])=>`<button class="swatch" data-filter="${name}" aria-pressed="${filter===name}"><span class="dot" style="background:${c}"></span>${name}</button>`).join('');$('bag-count').textContent=bag.length}
function show(title,body,drawer=false){panel.classList.toggle("bag-drawer",drawer);$('panel-title').textContent=title;$('panel-body').innerHTML=body;if(!panel.open){lastFocus=document.activeElement;panel.showModal()}$('close-panel').focus()}
function product(id){const d=designs.find(x=>x.id===id);if(!d)return;show(d.name,`<img src="assets/${d.image}" alt="Illustrative ${d.name} room preview"><p>${d.tags.join(' · ')}</p><p>Design concept only. Actual material, pricing and dimensions are pending confirmation.</p><button class="btn primary" data-sample="${id}">Add sample to demo bag</button>`)}
function openPanel(key){if(key==='favorites'){show('Your favorites',fav.size?designs.filter(d=>fav.has(d.id)).map(d=>`<button class="result" data-product="${d.id}">${d.name}</button>`).join(''):'<p>No saved designs yet. Use the heart next to a design to save it.</p>')}else if(key==='bag'){show('Your demo bag',bag.length?bag.map((id,i)=>`<div class="result"><span>${designs.find(d=>d.id===id).name} — Sample</span><button data-remove="${i}" aria-label="Remove sample">Remove</button></div>`).join('')+'<p>This is a prototype. Checkout is not enabled.</p>':'<p>Your bag is empty. Add an illustrative sample to try the flow.</p>',true)}else if(handoff[key])show(handoff[key][0],'<p>'+handoff[key][1]+'</p>')}

const nav=$('nav'), mega=$('mega'), search=$('search-dropdown'), searchToggle=$('search-toggle'), mobileToggle=$('mobile-nav'), wallpaperToggle=$('wallpaper-menu');
function closeMenu(returnFocus=false){
 const hadMega=!mega.hidden,hadMobile=nav.classList.contains('open');
 mega.hidden=true;wallpaperToggle.setAttribute('aria-expanded','false');
 nav.classList.remove('open');mobileToggle.setAttribute('aria-expanded','false');
 if(returnFocus){if(hadMobile)mobileToggle.focus();else if(hadMega)wallpaperToggle.focus()}
}
function closeSearch(returnFocus=false){
 if(search.hidden)return;
 search.hidden=true;searchToggle.setAttribute('aria-expanded','false');
 if(returnFocus)searchToggle.focus();
}
function updateSearch(){
 const q=$('search-input').value.trim().toLowerCase();
 const list=designs.filter(d=>[d.name,...d.tags].join(' ').toLowerCase().includes(q));
 $('search-results').innerHTML=list.length?list.map(d=>`<button class="result" data-product="${d.id}"><img src="assets/${d.image}" alt="" width="48" height="40"><span>${d.name}</span><small>${d.tags[0]}</small></button>`).join(''):'<p>No matching designs. Try a style or color.</p>';
}
searchToggle.addEventListener('click',()=>{
 if(!search.hidden){closeSearch(true);return}
 closeMenu();search.hidden=false;searchToggle.setAttribute('aria-expanded','true');updateSearch();$('search-input').focus()
});
$('search-input').addEventListener('input',updateSearch);
$('search-close').addEventListener('click',()=>closeSearch(true));
wallpaperToggle.addEventListener('click',()=>{
 closeSearch();const open=mega.hidden;mega.hidden=!open;wallpaperToggle.setAttribute('aria-expanded',String(open))
});
mobileToggle.addEventListener('click',()=>{
 closeSearch();const open=nav.classList.toggle('open');mobileToggle.setAttribute('aria-expanded',String(open));if(!open)closeMenu()
});
$('close-panel').addEventListener('click',()=>panel.close());
panel.addEventListener('close',()=>lastFocus?.focus());
$('clear-filter').addEventListener('click',()=>{filter='All';render();$('collections').focus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.open){if(!search.hidden)closeSearch(true);else closeMenu(true)}});
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-filter]'),p=e.target.closest('[data-panel]'),d=e.target.closest('[data-product]'),v=e.target.closest('[data-fav]'),s=e.target.closest('[data-sample]'),r=e.target.closest('[data-remove]');
 if(f){filter=f.dataset.filter;render();closeMenu();if(f.tagName==='BUTTON'){ $('collections').focus({preventScroll:true});$('collections').scrollIntoView() }}
 if(p){closeMenu();closeSearch();openPanel(p.dataset.panel)}
 if(d){const fromSearch=search.contains(d);if(fromSearch){closeSearch();searchToggle.focus()}product(d.dataset.product)}
 if(v){const id=v.dataset.fav;fav.has(id)?fav.delete(id):fav.add(id);render();document.querySelector('[data-fav="'+id+'"]')?.focus();announce(fav.has(id)?'Design saved to favorites.':'Design removed from favorites.')}
 if(s){bag.push(s.dataset.sample);render();openPanel('bag');announce('Sample added to demo bag.')}
 if(r){bag.splice(Number(r.dataset.remove),1);render();openPanel('bag')}
 if(e.target.closest('nav a')&&!f)closeMenu();
 if(!e.target.closest('header')){closeMenu();closeSearch()}
});
render();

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
