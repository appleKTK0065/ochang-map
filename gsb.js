/* 공실박스 원·투룸 레이어 (보라 점) — gsb.json (공실박스 지도의 대략 위치) */
(function(){
  if(window.__gsbLoaded)return; window.__gsbLoaded=true;
  var t0=Date.now();
  (function wait(){
    var ok=window.__map && window.kakao && kakao.maps && document.getElementById('tRooms') && document.getElementById('toast');
    if(ok){ try{ init(); }catch(e){ console.error('gsb init',e); } return; }
    if(Date.now()-t0>60000)return; setTimeout(wait,300);
  })();
  function init(){
    var K=kakao.maps, map=window.__map, $=function(i){return document.getElementById(i);};
    var CSS='.tg.gsb i{display:none}.gsb svg{width:17px;height:17px;flex:none}'
     +'.tg.gsb[aria-pressed="true"]{border-color:#6a35d6!important;background:#efe6ff!important;color:#35157a!important}'
     +'.gsb b{display:inline-grid;place-items:center;min-width:22px;height:19px;padding:0 6px;border-radius:999px;background:#8a4dff;color:#fff;font-size:12px;box-shadow:0 0 0 1px #6a35d6}'
     +'.gs{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer}'
     +'.gs .gs-d{width:15px;height:15px;border-radius:50%;background:#8a4dff;border:1.5px solid #000;box-sizing:border-box;box-shadow:0 0 7px 2px rgba(138,77,255,.9);position:relative;z-index:2}'
     +'.gs .gs-n{position:absolute;top:-9px;left:9px;min-width:16px;height:16px;padding:0 4px;border-radius:999px;background:#2a1260;color:#fff;font-size:10.5px;font-weight:800;display:grid;place-items:center;box-shadow:0 1px 3px rgba(0,0,0,.5);z-index:3}'
     +'.gs.nw .gs-d{animation:rmBeat 1.1s ease-in-out infinite}'
     +'.gs.nw3::before{content:"";position:absolute;left:50%;top:50%;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;box-sizing:border-box;pointer-events:none;z-index:1;background:conic-gradient(rgba(255,230,0,0) 0deg,#ffe600 300deg,#ffe600 360deg);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));filter:drop-shadow(0 0 2px rgba(0,0,0,.95));animation:rmSpin 1s linear infinite}'
     +'.gsi{overflow-x:hidden!important;color:#172126;border-radius:9px;box-shadow:0 4px 16px rgba(0,0,0,.35);padding:10px 12px;min-width:250px;max-width:350px;max-height:46vh;overflow:auto;font-family:var(--font);font-size:13px;line-height:1.45;margin-bottom:20px;border-top:4px solid #8a4dff;background:#f3ecff}'
     +'.gsi h3{margin:0 0 4px;font-size:14px;display:flex;justify-content:space-between;gap:8px}'
     +'.gsi h3 button{border:none;background:none;cursor:pointer;font-size:15px;color:#5a6a72;padding:0 2px}'
     +'.gsi .a{color:#6a35d6;font-size:12px;font-weight:800;margin-bottom:6px}'
     +'.gsi ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}'
     +'.gsi li{border-top:1px solid #ddd3f0;padding-top:7px}.gsi li:first-child{border-top:none;padding-top:0}'
     +'.gsi li b.pr{color:#35157a}.gsi li small{display:block;color:#5a6a72;font-size:12px}'
     +'.gsi .nw{background:#ff3b30;color:#fff;border-radius:4px;padding:0 4px;font-size:10.5px;font-weight:800;margin-left:4px}'
     +'.gsi .src{display:inline-block;border-radius:4px;padding:0 5px;font-size:10.5px;font-weight:800;margin-left:4px;color:#fff;background:#8a4dff}'
     +'.gsi .links{margin:6px 0 2px}.gsi a.go{display:block;padding:7px 8px;border-radius:7px;text-align:center;font-weight:800;font-size:13px;text-decoration:none;color:#fff;background:#8a4dff}';
    var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
    var btn=document.createElement('button'); btn.type='button'; btn.className='tg gsb'; btn.id='tGSB'; btn.setAttribute('aria-pressed','false');
    btn.title='공실박스 원·투룸 매물을 보라 점으로 표시 (공실박스는 정확한 주소를 숨겨서 위치는 대략입니다)';
    btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/></svg>공실박스 <b id="gsbN" title="지금 지도 화면 안에 보이는 매물 수">0</b>';
    var anchor=$('tZD')||$('tRooms'); anchor.parentNode.insertBefore(btn,anchor.nextSibling);
    var ALL=null, items=[], on=false, info=null;
    var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
    var fmt=function(n){return Number(n).toLocaleString('ko-KR');};
    var age=function(r){ if(!r.dt)return 1e9; var t=new Date(r.dt+'T00:00:00+09:00').getTime(); return isNaN(t)?1e9:Date.now()-t; };
    var okAge=function(r){ if(!r.ok)return 1e9; var t=new Date(r.ok.replace(/\./g,'-')+'T00:00:00+09:00').getTime(); return isNaN(t)?1e9:Date.now()-t; };
    var isHot=function(r){return okAge(r)<3*864e5;}, isNew=function(r){return okAge(r)<7*864e5;};
    var trade=function(r){ return r.mm>0?('월세 '+fmt(r.bo)+'/'+fmt(r.mm)):('전세 '+fmt(r.bo)); };
    var modes=function(){ var s={}; document.querySelectorAll('#rMenu button').forEach(function(b){ if(b.getAttribute('aria-pressed')==='true')s[b.dataset.m]=1; }); if(!Object.keys(s).length)s={rent:1}; return s; };
    var keep=function(r){ var m=modes(); return r.mm>0?!!m.rent:!!m.jeon; };
    function closeI(){ if(info){ info.setMap(null); info=null; } }
    function liHtml(r){ return '<li><b class="pr">'+esc(trade(r))+'</b>'+(isNew(r)?'<span class="nw">NEW</span>':'')+'<span class="src">공실박스</span>'
      +'<small>'+esc(r.ty||'원·투룸')+(r.fl!==''&&r.fl!=null?' · '+(r.fl<0?'지하 '+(-r.fl):r.fl)+'층':'')+(r.ar?' · '+r.ar+'평':'')+(r.yy?' · '+esc(r.yy)+'년 준공':'')+'</small>'
      +'<small>'+(r.ok?'확인 '+esc(r.ok):'')+(r.photo?'':'')+(r.ph?'':' · 사진 없음')+'</small></li>'; }
    function openI(it){ closeI(); var el=document.createElement('div'); el.className='gsi';
      el.innerHTML='<h3><span>'+esc(it.rows[0].dong||'')+' · 공실박스 '+it.rows.length+'건</span><button type="button" aria-label="닫기">✕</button></h3><div class="a">대략 위치 (공실박스가 정확한 주소를 숨김)</div><ul>'+it.rows.map(liHtml).join('')+'</ul><div class="links"><a class="go" href="https://gongsilbox.com/maps/Xone?lat='+it.la+'&lng='+it.lo+'&zoom=18" target="_blank" rel="noopener">공실박스에서 보기 ↗</a></div>';
      el.querySelector('button').onclick=closeI;
      var py=200,H=$('map').clientHeight; try{ py=map.getProjection().containerPointFromCoords(it.ll).y; }catch(e){}
      var below=py<H*0.5; var avail=Math.max(120,(below?H-py:py)-36); el.style.maxHeight=Math.min(Math.round(H*0.6),avail)+'px';
      if(below){ el.style.marginBottom='0'; el.style.marginTop='20px'; el.style.borderTop='none'; el.style.borderBottom='4px solid #8a4dff'; }
      info=new K.CustomOverlay({position:it.ll,content:el,yAnchor:below?0:1,zIndex:13}); info.setMap(map); }
    function build(){ items.forEach(function(it){ it.ov.setMap(null); }); closeI();
      var g=new Map(); ALL.r.filter(keep).forEach(function(r){ var k=r.y.toFixed(5)+','+r.x.toFixed(5); if(!g.has(k))g.set(k,{la:r.y,lo:r.x,rows:[]}); g.get(k).rows.push(r); });
      items=Array.from(g.values()).map(function(it){ it.ll=new K.LatLng(it.la,it.lo); var el=document.createElement('div');
        el.className='gs'+(it.rows.some(isNew)?' nw':'')+(it.rows.some(isHot)?' nw3':'');
        el.innerHTML='<span class="gs-d"></span>'+(it.rows.length>1?'<span class="gs-n">'+it.rows.length+'</span>':''); el.onclick=function(e){ e.stopPropagation(); openI(it); };
        it.ov=new K.CustomOverlay({position:it.ll,content:el,yAnchor:.5,xAnchor:.5,zIndex:7}); return it; });
      paint(); }
    function paint(){ items.forEach(function(it){ it.ov.setMap(on?map:null); }); if(!on)closeI(); count(); }
    function count(){ var n=0; if(on&&items.length){ var b=map.getBounds(); items.forEach(function(it){ if(b.contain(it.ll))n+=it.rows.length; }); } $('gsbN').textContent=ALL?n.toLocaleString('ko-KR'):'…'; }
    function toastMsg(m){ var t=$('toast'); t.textContent=m; t.hidden=false; setTimeout(function(){t.hidden=true;},2600); }
    btn.onclick=function(){ if(!ALL){ toastMsg('공실박스 자료를 불러오는 중입니다'); on=!on; btn.setAttribute('aria-pressed',on); return; }
      on=!on; btn.setAttribute('aria-pressed',on); paint(); if(on)toastMsg('공실박스 '+items.reduce(function(a,i){return a+i.rows.length;},0).toLocaleString('ko-KR')+'건 · '+ALL.u+' 기준'); };
    K.event.addListener(map,'idle',count); K.event.addListener(map,'zoom_changed',count); K.event.addListener(map,'click',closeI);
    var rm=$('rMode'); if(rm)rm.addEventListener('click',function(){ setTimeout(function(){ if(ALL)build(); },0); });
    fetch('gsb.json?'+Math.floor(Date.now()/600000),{cache:'no-cache'}).then(function(r){return r.json();}).then(function(d){ ALL=d; build(); btn.title+=' (자료 '+d.u+' 기준 '+d.r.length+'건)'; }).catch(function(){ $('gsbN').textContent='!'; });
  }
})();
