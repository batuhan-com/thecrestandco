'use strict';
(() => {
const root = document.body.dataset.root || '';
const byId = id => document.getElementById(id);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const bar = document.querySelector('.announcement');
if (bar) {
 const messages = [
 ['Discover the English Garden collection','collections.html?style=Botanical'],
 ['A softer shade of blue — explore the Coastal edit','collections.html?style=Coastal'],
 ['Find the right wallpaper. Explore samples first.','collections.html'],
 ['For design professionals — discover our Trade program','trade.html']
 ];
 let index = 0, paused = motion.matches, hovered = false, focused = false, timer;
 const link = byId('announcement-link'), pause = byId('announcement-pause');
 function schedule() {
  clearTimeout(timer);
  if (!paused && !hovered && !focused && !document.hidden) timer=setTimeout(()=>slide(1),6000);
 }
 function updatePause(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play announcements':'Pause announcements')}
 function slide(delta) {
  index=(index+delta+messages.length)%messages.length;
  link.textContent=messages[index][0];link.href=root+messages[index][1];
  link.classList.remove('announcement-enter');void link.offsetWidth;link.classList.add('announcement-enter');schedule();
 }
 byId('announcement-prev').addEventListener('click',()=>slide(-1));
 byId('announcement-next').addEventListener('click',()=>slide(1));
 pause.addEventListener('click',()=>{paused=!paused;updatePause();schedule()});
 bar.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule()}});
 bar.addEventListener('pointerleave',()=>{hovered=false;schedule()});
 bar.addEventListener('focusin',()=>{focused=true;schedule()});
 bar.addEventListener('focusout',e=>{if(!bar.contains(e.relatedTarget)){focused=false;schedule()}});
 document.addEventListener('visibilitychange',schedule);
 motion.addEventListener('change',()=>{if(motion.matches)paused=true;updatePause();schedule()});
 updatePause();schedule();
}
const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.8 7.8 0 0 1-8.2 7.5 9 9 0 0 1-3.3-.6L4 20l1.2-4A7.2 7.2 0 0 1 3.6 11.5 8 8 0 0 1 12 4a8 8 0 0 1 8 7.5Z"/><path d="M8 11.5h.1m3.9 0h.1m3.9 0h.1"/></svg>';
document.body.insertAdjacentHTML('beforeend',`
<button id="support-launcher" type="button" aria-label="Open customer support" aria-expanded="false" aria-controls="support-panel">${icon}</button>
<section id="support-panel" class="float-panel support-panel" aria-labelledby="support-panel-title" hidden>
 <header class="support-panel-header"><div><p>The Crest &amp; Co.</p><h2 id="support-panel-title">How can we help?</h2></div><button type="button" id="support-close" aria-label="Close customer support">×</button></header>
 <div id="support-body" class="support-body"></div>
</section>
<section id="cookie-panel" class="float-panel cookie-panel" aria-labelledby="cookie-title" hidden>
 <div id="cookie-summary"><h2 id="cookie-title">Your privacy choices</h2><p>Choose how this site remembers your preferences. This preview uses no optional trackers.</p><div class="cookie-actions"><button class="btn primary" id="cookie-accept" type="button">Accept all</button><button class="btn" id="cookie-reject" type="button">Reject all</button></div><button class="textlink cookie-manage" id="cookie-manage" type="button">Manage preferences</button></div>
 <div id="cookie-detail" hidden><h2>Privacy preferences</h2><p>These settings are illustrative. Optional tracking is not loaded.</p><label><input type="checkbox" checked disabled> Essential <small>Always on</small></label><label><input type="checkbox" id="cookie-analytics"> Analytics</label><label><input type="checkbox" id="cookie-marketing"> Marketing</label><div class="cookie-actions"><button class="btn primary" id="cookie-save" type="button">Save choices</button><button class="btn" id="cookie-back" type="button">Back</button></div></div>
</section>`);
const launcher=byId('support-launcher'), sp=byId('support-panel'), sb=byId('support-body'), cp=byId('cookie-panel');
let supportFocus;
const topics = {
 measurement:['Measuring your walls','Measure the full width and height of each wall. Our product pages include a panel calculator for an illustrative estimate. Pattern repeat, trimming and openings require production confirmation.','Explore the calculator','product.html?id=willow'],
 material:['Choosing a material','Explore traditional and peel & stick material concepts on product pages. Confirm surface preparation and suitability with the manufacturer before ordering.','Browse wallpaper','collections.html'],
 samples:['Ordering samples','Compare scale, color and texture in your own lighting before choosing a design. Sample selection is available in the preview bag.','Explore designs','collections.html'],
 delivery:['Delivery & returns','Shipping destinations, production timelines and made-to-order return rules will be confirmed before launch.','Visit Help Center','help.html']
};
function supportMenu(){
 sb.innerHTML=`<p>Find answers to common wallpaper questions or start a message.</p><div class="support-topics">${Object.entries(topics).map(([key,value])=>`<button type="button" data-topic="${key}">${value[0]} <span aria-hidden="true">›</span></button>`).join('')}</div><button type="button" class="btn primary chat-start" data-support-action="form">Start a conversation</button><a class="textlink" href="${root}help.html">Visit the Help Center</a>`;
}
function supportForm(){
 sb.innerHTML=`<button type="button" class="textlink" data-support-action="menu">← Back to help</button><h3>Chat with us</h3><p>Try the message experience using sample details only. Nothing is saved or sent.</p><form id="chat-form"><label>First name<input required autocomplete="off" placeholder="Your first name"></label><label>Email<input required type="email" autocomplete="off" placeholder="you@example.com"></label><label>How can we help?<textarea required rows="3" placeholder="Tell us about your project"></textarea></label><button class="btn primary" type="submit">Start chatting</button><p role="status" id="chat-status"></p></form>`;
}
function openSupport(mode='menu'){
 if(sp.hidden)supportFocus=document.activeElement;
 sp.hidden=false;launcher.setAttribute('aria-expanded','true');document.body.classList.add('support-open');
 mode==='message'?supportForm():supportMenu();byId('support-close').focus();
}
function closeSupport(){sp.hidden=true;launcher.setAttribute('aria-expanded','false');document.body.classList.remove('support-open');if(supportFocus instanceof HTMLElement && document.contains(supportFocus))supportFocus.focus();else launcher.focus()}
launcher.addEventListener('click',()=>sp.hidden?openSupport():closeSupport());
byId('support-close').addEventListener('click',closeSupport);
sb.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.topic){const [title,body,label,href]=topics[b.dataset.topic];sb.innerHTML=`<button type="button" class="textlink" data-support-action="menu">← Back to help</button><h3>${title}</h3><p>${body}</p><a class="btn primary" href="${root+href}">${label}</a><button class="textlink chat-start" type="button" data-support-action="form">Still need help?</button>`;sb.querySelector('button').focus()}
 if(b.dataset.supportAction){b.dataset.supportAction==='form'?supportForm():supportMenu();sb.querySelector('button').focus()}
});
sb.addEventListener('submit',e=>{if(e.target.id==='chat-form'){e.preventDefault();e.target.reset();byId('chat-status').textContent='Message preview complete. No message was sent.'}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sp.hidden){e.preventDefault();closeSupport()}});
let prefs=null;
try{prefs=JSON.parse(sessionStorage.getItem('crest-v4-privacy'))}catch{}
function cookieVisible(show){cp.hidden=!show;document.body.classList.toggle('cookie-visible',show)}
function showPref(detail){byId('cookie-summary').hidden=detail;byId('cookie-detail').hidden=!detail}
function openCookie(detail=false){showPref(detail);cookieVisible(true);if(detail){byId('cookie-analytics').checked=!!prefs?.analytics;byId('cookie-marketing').checked=!!prefs?.marketing;byId('cookie-analytics').focus()}}
function saveCookie(analytics,marketing){prefs={analytics,marketing};try{sessionStorage.setItem('crest-v4-privacy',JSON.stringify(prefs))}catch{}cookieVisible(false)}
byId('cookie-accept').addEventListener('click',()=>saveCookie(true,true));
byId('cookie-reject').addEventListener('click',()=>saveCookie(false,false));
byId('cookie-manage').addEventListener('click',()=>openCookie(true));
byId('cookie-back').addEventListener('click',()=>{showPref(false);byId('cookie-manage').focus()});
byId('cookie-save').addEventListener('click',()=>saveCookie(byId('cookie-analytics').checked,byId('cookie-marketing').checked));
if(!prefs)openCookie();
if('ResizeObserver' in window)new ResizeObserver(()=>document.body.style.setProperty('--cookie-height',cp.offsetHeight+'px')).observe(cp);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-chat],[data-cookie-open],[data-service]');if(!b)return;
 e.preventDefault();
 if(b.dataset.chat)openSupport(b.dataset.chat);
 else if(b.hasAttribute('data-cookie-open')){if(!sp.hidden)closeSupport();openCookie(true)}
 else if(['instagram','facebook','pinterest'].includes(b.dataset.service)){
 const name=b.dataset.service[0].toUpperCase()+b.dataset.service.slice(1);
 show(name,'<p>Our official '+name+' profile will be connected here before launch.</p>');
 } else if(b.dataset.service==='consultation')show('Book a design consultation','<p>Explore your project with a wallpaper specialist. Booking will be connected before launch.</p><a class="btn primary" href="'+root+'help.html">Explore support</a>');
 else if(b.dataset.service==='trade-apply')show('Join our Trade program','<p>Trade applications will open when program terms and verification requirements are confirmed.</p><a class="btn primary" href="'+root+'help.html">Explore support</a>');
});
document.querySelectorAll('.newsletter-form').forEach(form=>form.addEventListener('submit',e=>{
 e.preventDefault();form.reset();form.parentElement.querySelector('.newsletter-note').textContent='Subscription preview complete. No email was saved.';
}));
})();
