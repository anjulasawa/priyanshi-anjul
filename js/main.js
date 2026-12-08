/* EDIT ME: celebration details (placeholders until you confirm dates, times, colours) */
var FEST=[
 {k:'haldi',n:'BRAJ UTSAV',d:'9TH',m:'Feb 2027, Tuesday',t:'11:00 am onwards',v:'at Rameshwaram,<br>Bhilwara',
  tx:'Showering the couple with baskets of fresh flower petals to the soulful tunes of Braj bhajans inspired by Vrindavan and Barsana',c:['#d6336c','#f2a900','#1f9bb0'],cn:'Rajasthani and Braj'},
 {k:'sangeet',n:'NACHDE ने SAARE',d:'9TH',m:'Feb 2027, Tuesday',t:'7:00 pm onwards',v:'at Rameshwaram,<br>Bhilwara',
  tx:'A vibrant pre-wedding celebration from both side families and friends with song, dance, laughter and unforgettable memories',c:['#0f7a5c','#b3204a','#2a4a9c'],cn:'Jewel tones'},
 {k:'vivah',n:'Together forever, starting tonight',d:'10TH',m:'Feb 2027, Wednesday',t:'6:30 pm onwards',v:'at Rameshwaram,<br>Bhilwara',
  tx:'Grateful for your love and blessings, we warmly invite you to an evening honoring our marriage',c:['#f0c3cc','#b9d3ea','#cdbfe6'],cn:'Royal pastels'}
];
var ART={
 haldi:'<img class="art" style="right:0;top:0;width:40cqw" src="assets/roses.jpg" alt=""><img class="art" style="right:0;bottom:0;width:85cqw" src="assets/umbrella.jpg" alt="">',
 sangeet:'<img class="art" style="left:0;top:0;width:40.5cqw" src="assets/gramo.jpg" alt="">',
 vivah:'<img class="art" style="left:0;top:0;width:26cqw" src="assets/shubh_tl.jpg" alt=""><img class="art" style="left:0;bottom:0;width:100cqw" src="assets/brass.jpg" alt="">'
};
var POS={haldi:'left:4cqw;width:56cqw;top:26cqw',sangeet:'left:41cqw;width:56cqw;top:26cqw',vivah:'left:27cqw;width:70cqw;top:20cqw'};
function fcHTML(f){return ART[f.k]+'<div class="x" style="'+POS[f.k]+'"><div class="dy">'+f.d+'</div><div class="dm">'+f.m+'</div><div class="ds">'+f.tx+'</div><div class="fn">'+f.n+'</div><div class="tm">'+f.t+'</div><div class="vn">'+f.v+'</div></div>'}
function ctHTML(f){return'<div class="ct"><small>Colour theme</small><span class="r">'+f.cn+' <span class="dots">'+f.c.map(function(c){return'<i style="background:'+c+'"></i>'}).join('')+'</span></span></div>'}
var $=function(s){return document.querySelector(s)};
var ov=$('#ov'),ovb=$('#ovb'),last;
function openOv(node){last=document.activeElement;ovb.innerHTML='';ovb.appendChild(node);ov.classList.add('on');ov.setAttribute('aria-hidden','false');ov.querySelector('.cl').focus()}
function closeOv(){ov.classList.remove('on');ov.setAttribute('aria-hidden','true');if(last)last.focus()}
ov.addEventListener('click',function(e){if(e.target===ov||e.target.classList.contains('cl')||e.target===ovb)closeOv()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeOv()});
FEST.forEach(function(f){var d=document.createElement('div');d.className='fcw';d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label','Open '+f.n+' full screen');d.innerHTML='<div class="fc">'+fcHTML(f)+'</div>'+ctHTML(f);
 var go=function(){var c=d.cloneNode(true);c.removeAttribute('tabindex');openOv(c);requestAnimationFrame(function(){}) };
 d.onclick=go;d.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}};$('#fest').appendChild(d)});
['photo1','photo2','photo3','photo4','photo5','photo6'].forEach(function(n,i){var s={photo1:'assets/photo1.jpg',photo2:'assets/photo2.jpg',photo3:'assets/photo3.jpg',photo4:'assets/photo4.jpg',photo5:'assets/photo5.jpg',photo6:'assets/photo6.jpg'}[n];
 var d=document.createElement('div');d.className='ph';d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label','Open photo '+(i+1));d.innerHTML='<img src="'+s+'" alt="Pre-wedding photo '+(i+1)+'">';
 var go=function(){var im=document.createElement('img');im.className='big';im.src=s;im.alt='Pre-wedding photo '+(i+1);openOv(im)};
 d.onclick=go;d.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}};$('#shoot').appendChild(d)});
/* shloka */
var words='वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥'.split(' '),sh=$('#shloka');
words.forEach(function(w,i){var s=document.createElement('span');s.textContent=w;s.style.setProperty('--i',i);sh.appendChild(s);if(i===3)sh.appendChild(document.createElement('br'))});
/* scroll open */
var c2=$('#c2'),sc=$('#scroll');
function openScroll(){if(c2.classList.contains('open'))return;c2.classList.add('open');sc.removeAttribute('tabindex');sc.removeAttribute('role');
 for(var i=0;i<34;i++){var p=document.createElement('span');p.className='petal '+(i%2?'rose':'lotus');p.style.left=(Math.random()*95)+'cqw';p.style.setProperty('--x',(Math.random()*24-12)+'cqw');p.style.setProperty('--r',(Math.random()*540-270)+'deg');
  p.style.animationDuration=(6.4+Math.random()*1.2)+'s';p.style.animationDelay=(i<10?0:Math.random()*1.4)+'s';c2.appendChild(p);setTimeout(function(q){q.remove()},10000,p)}}
sc.addEventListener('click',function(e){if(!e.target.closest('a'))openScroll()});
sc.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openScroll()}});
var db=$('#datebtn');db.addEventListener('click',function(e){e.stopPropagation();var on=db.getAttribute('aria-expanded')==='true';db.setAttribute('aria-expanded',String(!on));$('#calhint').hidden=!on;$('#calgo').hidden=on});
var NUM={anjul:'919413337411',priyanshi:'916350075231'},who='anjul',tgs=document.querySelectorAll('.tg'),ws=$('#wsend');
tgs.forEach(function(b){b.addEventListener('click',function(){who=b.dataset.w;tgs.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});$('#wnote').textContent=''})});
ws.addEventListener('click',function(e){var n=$('#wn').value.trim(),m=$('#wm').value.trim();
 if(!n||!m){e.preventDefault();$('#werr').textContent='Please add your name and a message.';return}
 $('#werr').textContent='';var to=who==='anjul'?'Anjul':'Priyanshi',other=who==='anjul'?'Priyanshi':'Anjul';
 ws.href='https://wa.me/'+NUM[who]+'?text='+encodeURIComponent('Dear '+to+',\n\n'+m+'\n\n— '+n);
 $('#wnote').textContent='WhatsApp opened for '+to+'. To send the same wish to '+other+', switch above and tap Send again.'});
/* reveal on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.4});
document.querySelectorAll('.card').forEach(function(c){io.observe(c)});
