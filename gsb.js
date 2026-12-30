/* 공실박스 레이어 (보라 점) — 매물장 '공실박스' 탭에서 넘어온 방(매물장에 아직 안 올린 방) */
(function(){
  if(window.__gsbLoaded)return; window.__gsbLoaded=true;
  var t0=Date.now();
  (function wait(){
    var ok=window.__map && window.kakao && kakao.maps && kakao.maps.services && document.getElementById('tRooms') && document.getElementById('toast');
    if(ok){ try{ init(); }catch(e){ console.error('gsb init',e); } return; }
    if(Date.now()-t0>60000)return; setTimeout(wait,300);
  })();
  function init(){
    var K=kakao.maps, map=window.__map, $=function(i){return document.getElementById(i);};
    var CSS='.tg.gsb i{display:none}.gsb svg{width:17px;height:17px;flex:none}'
     +'.tg.gsb[aria-pressed="true"]{border-color:#6a35d6!important;background:#efe6ff!important;color:#35157a!important}'
     +'.gsb b{display:inline-grid;place-items:center;min-width:22px;height:19px;padding:0 6px;border-radius:999px;background:#8a4dff;color:#fff;font-size:12px;box-shadow:0 0 0 1px #6a35d6}'
     +'.gs{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer}'
     +'.gs .gs-d{width:16px;height:16px;border-radius:50%;background:#8a4dff;border:1.5px solid #000;box-sizing:border-box;box-shadow:0 0 7px 2px rgba(138,77,255,.9);position:relative;z-index:2}'
     +'.gs .gs-n{position:absolute;top:-9px;left:9px;min-width:16px;height:16px;padding:0 4px;border-radius:999px;background:#2a1260;color:#fff;font-size:10.5px;font-weight:800;display:grid;place-items:center;box-shadow:0 1px 3px rgba(0,0,0,.5);z-index:3}'
     +'.gsi{overflow-x:hidden!important;color:#172126;border-radius:9px;box-shadow:0 4px 16px rgba(0,0,0,.35);padding:10px 12px;min-width:250px;max-width:350px;max-height:46vh;overflow:auto;font-family:var(--font);font-size:13px;line-height:1.45;margin-bottom:20px;border-top:4px solid #8a4dff;background:#f3ecff}'
     +'.gsi h3{margin:0 0 4px;font-size:14px;display:flex;justify-content:space-between;gap:8px}'
     +'.gsi h3 button{border:none;background:none;cursor:pointer;font-size:15px;color:#5a6a72;padding:0 2px}'
     +'.gsi .a{color:#6a35d6;font-size:12px;font-weight:800;margin-bottom:6px}'
     +'.gsi ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:7px}'
     +'.gsi li{border-top:1px solid #ddd3f0;padding-top:6px}.gsi li:first-child{border-top:none;padding-top:0}'
     +'.gsi li b.pr{color:#35157a}.gsi li small{display:block;color:#5a6a72;font-size:12px}';
    var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
    var btn=document.createElement('button'); btn.type='button'; btn.className='tg gsb'; btn.id='tGSB'; btn.setAttribute('aria-pressed','false');
    btn.title='매물장 공실박스 탭의 방(매물장에 아직 안 올린 방)을 보라 점으로 표시';
    btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/></svg>공실박스 <b id="gsbN">0</b>';
    var anchor=$('tZD')||$('tRooms'); anchor.parentNode.insertBefore(btn,anchor.nextSibling);
    var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
    var fmt=function(n){return Number(n).toLocaleString('ko-KR');};
    var rows=(window.__gbRows||[]).filter(function(r){return r&&r.a;});
    var items=[], on=false, info=null, POS={};
    try{ POS=JSON.parse(localStorage.getItem('om-gbpos')||'{}'); }catch(e){}
    var geo=new K.services.Geocoder();
    var groups=new Map(); rows.forEach(function(r){ if(!groups.has(r.a))groups.set(r.a,{a:r.a,v:r.v||'',rows:[]}); groups.get(r.a).rows.push(r); });
    function lookup(a,cb){ if(a in POS)return cb(POS[a]);
      var tries=[a, a.replace(/^충청북도\s*/,''), a.replace(/^충청북도\s*/,'').replace(/\s*\S+동\s|\s*\S+리\s/,' ')];
      (function next(i){ if(i>=tries.length){ POS[a]=null; return cb(null); }
        geo.addressSearch(tries[i],function(r,s){ if(s===K.services.Status.OK&&r.length){ POS[a]=[+r[0].y,+r[0].x]; cb(POS[a]); } else next(i+1); }); })(0); }
    function closeI(){ if(info){ info.setMap(null); info=null; } }
    function liHtml(r){ var rooms=r.t==='2'?'투룸':r.t==='3'?'쓰리룸':'원룸'; var pr=(+r.r>0)?('월세 '+fmt(r.d)+'/'+fmt(r.r)):('전세 '+fmt(r.d));
      return '<li><b class="pr">'+esc(pr)+'</b> <small style="display:inline">'+esc((r.u?r.u+'호 · ':'')+rooms+(r.l?' · '+r.l:''))+'</small>'+(r.m?'<small>입주 '+esc(r.m)+'</small>':'')+'</li>'; }
    function openI(it){ closeI(); var el=document.createElement('div'); el.className='gsi';
      el.innerHTML='<h3><span>'+esc(it.v||'공실박스')+' · '+it.rows.length+'호</span><button type="button" aria-label="닫기">✕</button></h3><div class="a">'+esc(it.a.replace(/^충청북도\s*/,''))+' · 공실박스</div><ul>'+it.rows.map(liHtml).join('')+'</ul>';
      el.querySelector('button').onclick=closeI;
      var py=200,H=$('map').clientHeight; try{ py=map.getProjection().containerPointFromCoords(it.ll).y; }catch(e){}
      var below=py<H*0.5; var avail=Math.max(120,(below?H-py:py)-36); el.style.maxHeight=Math.min(Math.round(H*0.6),avail)+'px';
      if(below){ el.style.marginBottom='0'; el.style.marginTop='20px'; el.style.borderTop='none'; el.style.borderBottom='4px solid #8a4dff'; }
      info=new K.CustomOverlay({position:it.ll,content:el,yAnchor:below?0:1,zIndex:13}); info.setMap(map); }
    function addItem(g,p){ var it={a:g.a,v:g.v,rows:g.rows,ll:new K.LatLng(p[0],p[1])}; var el=document.createElement('div'); el.className='gs';
      el.innerHTML='<span class="gs-d"></span>'+(g.rows.length>1?'<span class="gs-n">'+g.rows.length+'</span>':''); el.onclick=function(e){ e.stopPropagation(); openI(it); };
      it.ov=new K.CustomOverlay({position:it.ll,content:el,yAnchor:.5,xAnchor:.5,zIndex:7}); items.push(it); if(on)it.ov.setMap(map); }
    var total=rows.length; function setN(n){ $('gsbN').textContent=n.toLocaleString('ko-KR'); }
    function count(){ if(!on){ setN(total); return; } var n=0,b=map.getBounds(); items.forEach(function(it){ if(b.contain(it.ll))n+=it.rows.length; }); setN(n); }
    var queue=Array.from(groups.values()), busy=false;
    function run(){ if(busy)return; busy=true; (function step(){ var g=queue.shift(); if(!g){ busy=false; try{ localStorage.setItem('om-gbpos',JSON.stringify(POS)); }catch(e){} count(); return; }
      lookup(g.a,function(p){ if(p)addItem(g,p); setTimeout(step,40); }); })(); }
    run(); setN(total);
    function toastMsg(m){ var t=$('toast'); t.textContent=m; t.hidden=false; setTimeout(function(){t.hidden=true;},3200); }
    btn.onclick=function(){ if(!total){ toastMsg("매물장 위쪽 '공 공실박스'를 체크한 뒤 통합지도를 다시 열어 주세요"); return; }
      on=!on; btn.setAttribute('aria-pressed',on); items.forEach(function(it){ it.ov.setMap(on?map:null); }); if(!on)closeI(); count(); if(on)toastMsg('공실박스 '+total.toLocaleString('ko-KR')+'호 · '+groups.size+'곳'); };
    K.event.addListener(map,'idle',count); K.event.addListener(map,'click',closeI);
  }
})();
