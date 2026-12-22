(function(){
"use strict";
var popup=document.getElementById('mission-popup');
function shareUrls(){var u=encodeURIComponent('https://destroyherbalifeindia.online/');var t=encodeURIComponent('DestroyHerbalifeIndia.online, evidence, law and legal help for India. Typical Indian associate earned ₹0 (company disclosure). Check it, share it.');
 var wa=document.getElementById('share-wa'),x=document.getElementById('share-x');
 if(wa)wa.href='https://wa.me/?text='+t+'%20'+u;
 if(x)x.href='https://twitter.com/intent/tweet?text='+t+'&url='+u;}
shareUrls();
function closePopup(){if(!popup)return;popup.hidden=true;try{localStorage.setItem('mission-seen','1');}catch(e){}}
var seen=false;try{seen=localStorage.getItem('mission-seen')==='1';}catch(e){}
if(popup&&!seen){popup.hidden=false;var b=document.getElementById('mission-enter');if(b)b.focus();}
var el_mission_close=document.getElementById('mission-close');if(el_mission_close)el_mission_close.addEventListener('click',closePopup);
var el_enter=document.getElementById('mission-enter');if(el_enter)el_enter.addEventListener('click',function(){closePopup();var pl=document.getElementById('plain');if(pl)pl.scrollIntoView();});
var el_legal=document.getElementById('mission-legal');if(el_legal)el_legal.addEventListener('click',closePopup);
if(popup)popup.addEventListener('click',function(e){if(e.target===popup)closePopup();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&popup&&!popup.hidden)closePopup();});
function copyLink(btn){var url='https://destroyherbalifeindia.online/';
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(function(){btn.textContent='Link copied ✓';setTimeout(function(){btn.textContent='Copy link';},2000);});}
 else{prompt('Copy this link:',url);}}
var el_copy=document.getElementById('share-copy');if(el_copy)el_copy.addEventListener('click',function(){copyLink(this);});
var el_top=document.getElementById('share-top');if(el_top)el_top.addEventListener('click',function(){
 if(navigator.share){navigator.share({title:'DestroyHerbalifeIndia.online, evidence, law and legal help for India',url:'https://destroyherbalifeindia.online/'}).catch(function(){});}
 else{if(popup)popup.hidden=false;shareUrls();}});
// mobile nav
var toc=document.getElementById('toc');
var navBtn=document.getElementById('nav-toggle');if(navBtn&&toc)navBtn.addEventListener('click',function(){toc.classList.toggle('open');});
if(toc)toc.addEventListener('click',function(e){if(e.target.tagName==='A')toc.classList.remove('open');});
// search
var input=document.getElementById('search-input'),count=document.getElementById('search-count'),hits=[],cur=-1;
function clearHits(){document.querySelectorAll('mark.search-hit,mark.search-current').forEach(function(m){var p=m.parentNode;p.replaceChild(document.createTextNode(m.textContent),m);p.normalize();});hits=[];cur=-1;if(count)count.textContent='';}
function doSearch(){clearHits();var q=input.value.trim();if(q.length<2){count.textContent='Type 2+ characters';return;}
 var main=document.getElementById('main');var walker=document.createTreeWalker(main,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
   if(!n.nodeValue||n.nodeValue.toLowerCase().indexOf(q.toLowerCase())===-1)return NodeFilter.FILTER_REJECT;
   var p=n.parentNode;while(p&&p!==main){var t=p.tagName;if(t==='SCRIPT'||t==='STYLE'||t==='PRE'||t==='TEXTAREA')return NodeFilter.FILTER_REJECT;p=p.parentNode;}
   return NodeFilter.FILTER_ACCEPT;}});
 var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 var lower=q.toLowerCase();
 nodes.forEach(function(node){var text=node.nodeValue,lt=text.toLowerCase(),idx=0,frag=document.createDocumentFragment(),pos;
   while((pos=lt.indexOf(lower,idx))!==-1){frag.appendChild(document.createTextNode(text.slice(idx,pos)));
     var m=document.createElement('mark');m.className='search-hit';m.textContent=text.slice(pos,pos+q.length);frag.appendChild(m);hits.push(m);idx=pos+q.length;}
   frag.appendChild(document.createTextNode(text.slice(idx)));node.parentNode.replaceChild(frag,node);});
 if(hits.length){cur=0;show();}else{count.textContent='No matches for “'+q+'”';}}
function show(){hits.forEach(function(m,i){m.className=i===cur?'search-current':'search-hit';});
 count.textContent=(cur+1)+' / '+hits.length+' matches';
 var d=hits[cur].closest('details');if(d)d.open=true;hits[cur].scrollIntoView({block:'center',behavior:'smooth'});}
var searchBtn=document.getElementById('search-btn');if(searchBtn&&input)searchBtn.addEventListener('click',doSearch);
if(input)input.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();if(hits.length&&input.dataset.q===input.value){cur=(cur+1)%hits.length;show();}else{input.dataset.q=input.value;doSearch();}}});
var sn=document.getElementById('search-next');if(sn)sn.addEventListener('click',function(){if(hits.length){cur=(cur+1)%hits.length;show();}});
var sp=document.getElementById('search-prev');if(sp)sp.addEventListener('click',function(){if(hits.length){cur=(cur-1+hits.length)%hits.length;show();}});
var sc=document.getElementById('search-clear');if(sc)sc.addEventListener('click',function(){clearHits();if(input){input.value='';input.dataset.q='';}});
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var t=document.getElementById(a.getAttribute('href').slice(1));if(t){var d=t.querySelector('details');if(d)d.open=true;}});
})();


(function(){var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function count(el){var t=+el.dataset.count,s=el.dataset.prefix||'',x=el.dataset.suffix||'';
 if(rm){el.textContent=s+t.toLocaleString('en-IN')+x;return}
 var st=null;function f(ts){if(!st)st=ts;var p=Math.min((ts-st)/1600,1);
 el.textContent=s+Math.round(t*p).toLocaleString('en-IN')+x;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
 e.target.classList.add('play');e.target.querySelectorAll('[data-count]').forEach(count);io.unobserve(e.target)}})},{threshold:.25});
document.querySelectorAll('.anim-card').forEach(function(c){io.observe(c)})})();

// share buttons, every page
document.addEventListener('click',function(e){var b=e.target.closest('[data-share]');if(!b)return;var url=b.dataset.url,title=b.dataset.title;
 if(b.dataset.share==='copy'){if(navigator.clipboard)navigator.clipboard.writeText(url).then(function(){b.textContent='Link copied';});else prompt('Copy this link:',url);}
 if(b.dataset.share==='web'&&navigator.share)navigator.share({title:title,url:url}).catch(function(){});});
// site search
var sBtn=document.getElementById('site-search-btn');
if(sBtn){var idx=null;function run(){var q=document.getElementById('site-search-input').value.trim().toLowerCase();var box=document.getElementById('site-search-results');if(q.length<2){box.innerHTML='<p>Type 2 or more letters.</p>';return;}
 function show(data){var hits=data.filter(function(p){return (p.t+' '+p.x).toLowerCase().indexOf(q)>-1;}).slice(0,60);
  box.innerHTML='<p>'+hits.length+' pages found.</p><ol>'+hits.map(function(p){return '<li><a href="/'+p.u+'">'+p.t+'</a><br><span class="muted">'+p.x.slice(0,180)+'</span></li>';}).join('')+'</ol>';}
 if(idx)show(idx);else fetch('/search-index.json').then(function(r){return r.json();}).then(function(d){idx=d;show(d);});}
 sBtn.addEventListener('click',run);document.getElementById('site-search-input').addEventListener('keydown',function(e){if(e.key==='Enter')run();});}
