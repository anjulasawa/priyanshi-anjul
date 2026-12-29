/* EDIT ME: celebration cards. Each card = background image + text (HTML). */
function ev(lb,tt,dt,ds){return (lb?'<div class="t-lb">'+lb+'</div>':'')+'<div class="t-tt">'+tt+'</div><div class="t-dt">'+dt+'</div><div class="t-ds">'+ds+'</div>'}
var FEST=[
 {k:'kalash',n:'Vinayak Sthapana and Mangal Kalash',bg:'assets/bg-kalash.jpg',top:34,
  html:ev('Lord Ganesha’s Blessings','Vinayak Sthapana','08 Feb 2027 · 04:15 PM','Invoking the remover of obstacles to bless this union with endless joy, prosperity, and harmony')+'<div class="t-hr"></div>'+ev('Rajasthani small rituals,<br>big blessing','Mangal Kalash','09 Feb 2027 · 10:15 AM','A vessel of auspicious beginnings, overflowing with love, harmony, and good fortune')},
  {k:'haldi',n:'Braj Utsav',bg:'assets/bg-braj.jpg',top:40,
  html:ev('Strings of Vrindavan','Braj Utsav','09 Feb 2027<br>11:30 AM','Showering the couple with baskets of fresh flower petals to the soulful tunes of Braj bhajans inspired by Vrindavan and Barsana')},
 {k:'mayra',n:'Pihar <span class="hi">की</span> Pehchan',bg:'assets/bg-mayra.jpg',top:36,
  html:ev('Brother’s Love<br>and Sister’s Pride','Pihar <span class="hi">की</span> Pehchan','09 Feb 2027<br>03:15 PM','Woven with heritage, warmth, and maternal blessings, where sibling love meets family tradition.')},
  {k:'sangeet',n:'Nachde <span class="hi">ने</span> Saare',bg:'assets/bg-nachde.jpg',top:34,
  html:ev('Night written in the Stars','Nachde <span class="hi">ने</span> Saare','09 Feb 2027<br>07:00 PM','A night dipped in rhythm, lights & everlasting love from bride and groom’s families and friends')},
 {k:'pheras',n:'Baarat Nikasi and Wedding Pheras',bg:'assets/bg-pheras.jpg',top:33,
  html:ev('The Royal Welcome','Arrival of the Groom','10 Feb 2027 · 08:15 AM','All eyes on the entrance- a royal welcome for the groom and his crew')+'<div class="t-hr"></div>'+ev('Final Vows, Wedding Pheras','The Sacred Seven','10 Feb 2027 · 12:15 PM','7 rounds around the ‘Agni’ which represents a specific vow covering food, health, wealth, love, children, long life and eternal friendship')},
 {k:'reception',n:'The Grand Celebration',bg:'assets/bg-grand.jpg',top:36,
  html:ev('Together forever, starting tonight','Evening of Bliss','10 Feb 2027 · 06:30 PM','Grateful for your love and blessings, we warmly invite you to an evening honoring our marriage')}
];
function fcHTML(f){return '<img class="bgi" src="'+f.bg+'" alt=""><div class="x" style="top:'+f.top+'cqw;left:0;right:0;padding:0 14cqw;gap:0">'+f.html+'</div>'}
var $=function(s){return document.querySelector(s)};
var ov=$('#ov'),ovb=$('#ovb'),last;
function openOv(node){last=document.activeElement;ovb.innerHTML='';ovb.appendChild(node);ov.classList.add('on');ov.setAttribute('aria-hidden','false');ov.querySelector('.cl').focus()}
function closeOv(){document._ovrow=null;ov.classList.remove('on');ov.setAttribute('aria-hidden','true');if(last)last.focus()}
ov.addEventListener('click',function(e){if(e.target===ov||e.target.classList.contains('cl')||e.target===ovb||e.target.classList.contains('slide')||e.target.classList.contains('ovrow'))closeOv()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeOv();var r=document._ovrow;if(r&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))r.scrollBy({left:(e.key==='ArrowRight'?1:-1)*r.clientWidth,behavior:'smooth'})});
function openFest(i){
 var row=document.createElement('div');row.className='ovrow';var dots=document.createElement('div');dots.className='ovdots';
 FEST.forEach(function(f,k){var s=document.createElement('div');s.className='slide';s.setAttribute('aria-label',f.n);s.innerHTML='<div class="fcw"><div class="fc th-'+f.k+'">'+fcHTML(f)+'</div></div>';row.appendChild(s);dots.appendChild(document.createElement('i'))});
 var wrap=document.createElement('div');wrap.appendChild(row);wrap.appendChild(dots);openOv(wrap);
 var mark=function(){var n=Math.round(row.scrollLeft/row.clientWidth);Array.prototype.forEach.call(dots.children,function(d,k){d.className=k===n?'on':''})};
 row.scrollLeft=i*row.clientWidth;mark();row.addEventListener('scroll',mark);
 document._ovrow=row}
FEST.forEach(function(f){var d=document.createElement('div');d.className='fcw';d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label','Open '+f.n+' full screen');d.innerHTML='<div class="fc th-'+f.k+'">'+fcHTML(f)+'</div>';
 var go=function(){openFest(FEST.indexOf(f))};
 d.onclick=go;d.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}};$('#fest').appendChild(d)});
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
var NUM={priyanshi:'916350075231',anjul:'919413337411'},who='anjul',tgs=document.querySelectorAll('.tg'),ws=$('#wsend');
tgs.forEach(function(b){b.addEventListener('click',function(){who=b.dataset.w;tgs.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});$('#wnote').textContent=''})});
ws.addEventListener('click',function(e){var n=$('#wn').value.trim(),m=$('#wm').value.trim();
 if(!n||!m){e.preventDefault();$('#werr').textContent='Please add your name and a message.';return}
 $('#werr').textContent='';var to=who==='anjul'?'Anjul':'Priyanshi',other=who==='anjul'?'Priyanshi':'Anjul';
 ws.href='https://wa.me/'+NUM[who]+'?text='+encodeURIComponent('Dear '+to+',\n\n'+m+'\n\n— '+n);
 $('#wnote').textContent='WhatsApp opened for '+to+'. To send the same wish to '+other+', switch above and tap Send again.'});
/* countdown: target = Baarat Nikasi, 10 Feb 2027, 8:15 am IST (edit the date string to change) */
(function(){var T=new Date('2027-02-10T12:15:00+05:30').getTime(),el={d:$('#cd-d'),h:$('#cd-h'),m:$('#cd-m'),s:$('#cd-s')};function p(n){return String(n).padStart(2,'0')}
function tick(){var s=Math.floor(Math.max(0,T-Date.now())/1000);el.d.textContent=p(Math.floor(s/86400));el.h.textContent=p(Math.floor(s%86400/3600));el.m.textContent=p(Math.floor(s%3600/60));el.s.textContent=p(s%60)}tick();setInterval(tick,1000)})();
/* background music: put your file at assets/music.mp3 */
(function(){var a=document.getElementById('bgm'),btn=document.getElementById('mbtn'),userMuted=false,wasOn=false;a.volume=.6;
 function ui(){var on=!a.paused&&!a.muted;btn.classList.toggle('on',on);btn.setAttribute('aria-pressed',String(on));btn.setAttribute('aria-label',on?'Mute music':'Play music')}
 function play(){a.muted=false;var p=a.play();if(p&&p.then)p.then(ui,ui);ui()}
 btn.addEventListener('click',function(e){e.stopPropagation();if(a.paused||a.muted){userMuted=false;play()}else{userMuted=true;a.muted=true;ui()}});
 var arm=function(e){if(btn.contains(e.target))return;if(a.paused&&!userMuted)play();if(!a.paused)['click','touchend','keydown'].forEach(function(t){document.removeEventListener(t,arm)})};
 ['click','touchend','keydown'].forEach(function(t){document.addEventListener(t,arm,{passive:true})});
 var sp=document.getElementById('splash');document.body.classList.add('lock');
 function enter(){if(!sp)return;var s=sp;sp=null;s.classList.add('off');document.body.classList.remove('lock');
  var c1=document.getElementById('c1');c1.classList.remove('in');void c1.offsetWidth;c1.classList.add('in');setTimeout(function(){s.remove()},900)}
 if(sp){sp.addEventListener('click',function(){if(!userMuted)play();enter()});sp.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!userMuted)play();enter()}})}
 var p0=a.play();if(p0&&p0.then)p0.then(function(){ui();enter()},function(){});
 a.addEventListener('play',ui);a.addEventListener('pause',ui);
 a.addEventListener('error',function(){btn.hidden=true;enter()});
 document.addEventListener('visibilitychange',function(){if(document.hidden){wasOn=!a.paused;a.pause()}else if(wasOn&&!userMuted){a.play().catch(function(){})}});
 ui()})();
/* reveal on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.4});
document.querySelectorAll('.card').forEach(function(c){io.observe(c)});
