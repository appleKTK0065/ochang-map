/* 직방·다방 외부매물 레이어 (파란 점) — rooms2.json */
(function(){
  if(window.__zdLoaded)return; window.__zdLoaded=true;
  var t0=Date.now();
  (function wait(){
    var ok=window.__map && window.kakao && kakao.maps && document.getElementById('tRooms') && document.getElementById('toast');
    if(ok){ try{ init(); }catch(e){ console.error('zd init',e); } return; }
    if(Date.now()-t0>60000)return; setTimeout(wait,300);
  })();
  function init(){
    var K=kakao.maps, map=window.__map, $=function(i){return document.getElementById(i);};
    var CSS='.tg.zdb i{display:none}'
     +'.zdb svg{width:17px;height:17px;flex:none}.tg.zdb[aria-pressed="true"]{border-color:#d96b00!important;background:#fff0d9!important;color:#7a3d00!important}.tg.zdb b{background:#ff8c00!important;color:#fff!important;box-shadow:0 0 0 1px #d96b00!important}'
     +'.zdb[aria-pressed="true"]{border-color:#d96b00;background:#fff0d9;color:#7a3d00}'
     +'.zdb b{display:inline-grid;place-items:center;min-width:22px;height:19px;padding:0 6px;border-radius:999px;background:#ff8c00;color:#fff;font-size:12px;box-shadow:0 0 0 1px #d96b00}'
     +'.zd{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer}'
     +'.zd .zd-d{width:14px;height:14px;border-radius:50%;background:#ff8c00;border:3px solid #000;box-sizing:border-box;box-shadow:0 0 7px 2px rgba(255,140,0,.95);position:relative;z-index:2}'
     +'.zd.ap .zd-d{background:#ffe2bd;border:3px dashed #7a3d00;box-shadow:0 0 5px 1px rgba(255,140,0,.7)}'
     +'.zd.nw .zd-d{animation:rmBeat 1.1s ease-in-out infinite}'
     +'.zd.split .zd-d{width:18px;height:18px;background:linear-gradient(90deg,var(--l,#3de03f) 0,var(--l,#3de03f) 50%,var(--r,#ff8c00) 50%,var(--r,#ff8c00) 100%)!important;border:3px solid #000!important;box-shadow:-4px 0 7px 1px rgba(61,224,63,.85),4px 0 7px 1px rgba(255,140,0,.95)!important}'
     +'.zd.fn{--l:#ff2bd6}.zd.fz{--r:#ff2bd6}.zd.fresh .zd-d{background:#ff8c00;box-shadow:0 0 7px 2px rgba(255,140,0,.95);animation:rmBeat .9s ease-in-out infinite}'
     +'.zd.split.fn .zd-d{box-shadow:-5px 0 9px 2px rgba(255,43,214,.95),4px 0 7px 1px rgba(255,140,0,.95)!important}.zd.split.fz .zd-d{box-shadow:-4px 0 7px 1px rgba(61,224,63,.85),5px 0 9px 2px rgba(255,43,214,.95)!important}.zd.split.fn.fz .zd-d{box-shadow:0 0 10px 3px rgba(255,43,214,.95)!important}'
     +'.zd.fresh::before,.zd.fn::before{content:"";position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;box-sizing:border-box;pointer-events:none;z-index:1;background:conic-gradient(rgba(255,43,214,0) 0deg,#ff2bd6 300deg,#ff2bd6 360deg)!important;-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));filter:drop-shadow(0 0 3px rgba(0,0,0,.9)) drop-shadow(0 0 6px rgba(255,43,214,.9));animation:rmSpin 1s linear infinite}'
     +'.zdi .nw.f24{background:#ff2bd6;color:#fff;box-shadow:0 0 6px rgba(255,43,214,.9)}.zdi .src.n{background:#03c75a}.zdi a.go.n{background:#03c75a}.zdi .sec{margin:8px 0 2px;font-size:12px;font-weight:800;color:#3d5200}.zdi .sec.zb{color:#7a3d00}'
     +'.zd.nw::before,.zd.nw3::before{content:"";position:absolute;left:50%;top:50%;width:32px;height:32px;margin:-16px 0 0 -16px;border-radius:50%;box-sizing:border-box;pointer-events:none;z-index:1;background:conic-gradient(rgba(25,227,255,0) 0deg,#19e3ff 300deg,#19e3ff 360deg);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));filter:drop-shadow(0 0 3px rgba(0,0,0,.9));animation:rmSpin 1s linear infinite}'
     +'.zd.nw3::before{background:conic-gradient(rgba(255,230,0,0) 0deg,#ffe600 300deg,#ffe600 360deg);width:27px;height:27px;margin:-13.5px 0 0 -13.5px;filter:drop-shadow(0 0 2px rgba(0,0,0,.95)) drop-shadow(0 0 5px rgba(255,230,0,.9))}'
     +'.zdi{overflow-x:hidden!important;color:#172126;border-radius:9px;box-shadow:0 4px 16px rgba(0,0,0,.35);padding:10px 12px;min-width:250px;max-width:350px;max-height:46vh;overflow:auto;font-family:var(--font);font-size:13px;line-height:1.45;margin-bottom:20px;border-top:4px solid #ff8c00;background:#e3f0ff}'
     +'.zdi h3{margin:0 0 4px;font-size:14px;display:flex;justify-content:space-between;gap:8px}'
     +'.zdi h3 button{border:none;background:none;cursor:pointer;font-size:15px;color:#5a6a72;padding:0 2px}'
     +'.zdi ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}'
     +'.zdi li{border-top:1px solid #e7ecee;padding-top:7px}.zdi li:first-child{border-top:none;padding-top:0}'
     +'.zdi li b.pr{color:#7a3d00}'
     +'.zdi li small{overflow-wrap:anywhere;display:block;color:#5a6a72;font-size:12px}'
     +'.zdi .nw{background:#ff3b30;color:#fff;border-radius:4px;padding:0 4px;font-size:10.5px;font-weight:800;margin-left:4px}'
     +'.zdi .src{display:inline-block;border-radius:4px;padding:0 5px;font-size:10.5px;font-weight:800;margin-left:4px;color:#fff}'
     +'.zd.nw:not(.nw3)::before{display:none!important}'
    +'@keyframes zbB{0%{transform:scale(1)}12%{transform:scale(1.6)}24%{transform:scale(1.05)}38%{transform:scale(1.5)}55%,100%{transform:scale(1)}} @keyframes zbC{0%{transform:scale(1);opacity:.95}100%{transform:scale(3.2);opacity:0}} @keyframes zbD{0%{filter:brightness(1);box-shadow:0 0 7px 2px var(--c)}50%{filter:brightness(1.6);box-shadow:0 0 16px 8px var(--c)}} .zd.nw3 .zd-d{animation:zbB 1.2s ease-in-out infinite!important} .zd.nw:not(.nw3) .zd-d{--c:#ff8c00;animation:zbD 1s steps(1) infinite!important} .zd.nw::after{content:"";position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:2px solid #ff8c00;box-sizing:border-box;pointer-events:none;z-index:1;animation:zbC 1.2s ease-out infinite}'
    +'.zdi .src.z{background:#ff8c00}.zdi .src.d{background:#ff8c00}'
     +'.zdi .acc{display:inline-block;border-radius:4px;padding:0 5px;font-size:10.5px;font-weight:800;margin-left:4px}'
     +'.zdi .acc.A{background:#d9f7da;color:#0a5d10}.zdi .acc.B{background:#fff1c9;color:#7a5200}.zdi .acc.C{background:#ffe3e0;color:#a1281c}.zdi .acc.N{background:#e6efff;color:#1a3f8f}'
     +'.zdi .led{color:#7a3d00;font-size:12px}'
     +'.zdi .links{display:flex;gap:6px;margin:6px 0 2px}'
     +'.zdi a.go{flex:1;padding:7px 8px;border-radius:7px;text-align:center;font-weight:800;font-size:13px;text-decoration:none;color:#fff}'
     +'.zdi a.go.z{background:#ff8c00}.zdi a.go.d{background:#ff8c00}';
    var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
    var btn=document.createElement('button'); btn.type='button'; btn.className='tg zdb'; btn.id='tZD'; btn.setAttribute('aria-pressed','false');
    btn.title='직방·다방 원룸·투룸·다가구 외부매물을 주황 점으로 표시 (건축물대장으로 위치 검증)';
    btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></svg>직방·다방 <b id="zdN" title="지금 지도 화면 안에 보이는 매물 수">0</b>';
    var rb=$('tRooms'); rb.parentNode.insertBefore(btn,rb.nextSibling);
    var ALL=null, items=[], on=false, info=null;
    var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
    var fmt=function(n){return Number(n).toLocaleString('ko-KR');};
    var age=function(r){ if(!r.dt)return 1e9; var t=new Date(r.dt+'T00:00:00+09:00').getTime(); return isNaN(t)?1e9:Date.now()-t; };
    var isHot=function(r){return age(r)<3*864e5;}, isNew=function(r){return age(r)<7*864e5;};
    var isFresh=function(r){ return false; };
    var tradeTxt=function(r){ if(r.tr==='B2')return '월세 '+fmt(r.dp)+'/'+fmt(r.rt); if(r.tr==='B1')return '전세 '+fmt(r.dp); return '매매 '+fmt(r.dp); };
    var modes=function(){ var s={}; document.querySelectorAll('#rMenu button').forEach(function(b){ if(b.getAttribute('aria-pressed')==='true')s[b.dataset.m]=1; }); if(!Object.keys(s).length)s={rent:1}; return s; };
    var keep=function(r){ var m=modes(); return (r.tr==='B2'&&m.rent)||(r.tr==='B1'&&m.jeon)||(r.tr==='A1'&&m.sale); };

    var NV=null, NVG=null;
    var nvTrade=function(r){ if(r.tr==='B2')return '월세 '+fmt(r.dp)+'/'+fmt(r.rt); if(r.tr==='B1')return '전세 '+fmt(r.dp); var d=r.dl||0; return '매매 '+(d>=10000?(Math.floor(d/10000)+'억'+(d%10000?' '+fmt(d%10000):'')):fmt(d)); };
    var nvOn=function(){ var b=$('tRooms'); return !!b&&b.getAttribute('aria-pressed')==='true'; };
    function nvIndex(){ NVG=new Map(); if(!NV)return; var tfl=function(r){return +(String(r.fl||'').split('/')[1])||0;};
      NV.r.forEach(function(r){ if(!r.la||!r.lo||r.ap||/^애플부동산/.test(r.bk||''))return; var t=tfl(r); if((r.t==='C02'||(r.t==='C03'&&r.g!==2))&&t>0&&t<2)return;
        var k=Math.floor(r.la/.00015)+','+Math.floor(r.lo/.0002); if(!NVG.has(k))NVG.set(k,[]); NVG.get(k).push(r); }); }
    function nvNear(it){ var out=[]; if(!NVG||!nvOn())return out; var ci=Math.floor(it.la/.00015), cj=Math.floor(it.lo/.0002);
      for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){ var l=NVG.get((ci+a)+','+(cj+b)); if(!l)continue; l.forEach(function(r){ if(!keep(r))return; var d=Math.hypot((r.lo-it.lo)*89000,(r.la-it.la)*111000); if(d<=15)out.push(r); }); }
      return out; }
    function nvHtml(it){ if(!it.nv||!it.nv.length)return ''; return '<div class="sec">네이버부동산 '+it.nv.length+'건 (같은 위치)</div><ul>'+it.nv.map(function(r){ var ne=age(r)<7*864e5, fr=isFresh(r);
        return '<li><b class="pr" style="color:#3d5200">'+esc(nvTrade(r))+'</b>'+(fr?'<span class="nw f24">24시간 NEW</span>':(ne?'<span class="nw">NEW</span>':''))+'<span class="src n">네이버</span><small>'+esc(r.t==='C03'?'다가구/단독':r.t==='C02'?'다세대/연립':'원·투룸')+(r.nm?' · '+esc(r.nm):'')+(r.fl?' · '+esc(r.fl)+'층':'')+(r.ex?' · 전용 '+r.ex+'㎡':'')+(r.mf?' · 관리비 '+r.mf+'만':'')+'</small>'+(r.ds?'<small>'+esc(r.ds)+'</small>':'')+'<small>'+esc(r.bk)+(r.dt?' · 등록 '+esc(r.dt):'')+'</small><div class="links"><a class="go n" href="https://fin.land.naver.com/articles/'+esc(r.n)+'" target="_blank" rel="noopener">네이버부동산 보기 ↗</a></div></li>'; }).join('')+'</ul>'; }
    function closeI(){ if(info){ info.setMap(null); info=null; } }
    function liHtml(r){
      var srcs=(r.s==='ZD')?'<span class="src z">직방</span><span class="src d">다방</span>':(r.s==='Z'?'<span class="src z">직방</span>':'<span class="src d">다방</span>');
      var accTxt=r.cf==='A'?'위치 확정':(r.cf==='B'?'위치 유력':(r.cf==='N'?'위치 추정(대장 대조 전)':'대략 위치'));
      var led='';
      if(r.lap||r.luse){ var okd=(r.ap&&r.lap&&r.ap===r.lap); led='<small class="led">건축물대장 '+esc(r.lap||'-')+' 사용승인'+(r.luse?' · '+esc(r.luse):'')+(r.lfl!==''&&r.lfl!=null?' · 지상 '+esc(r.lfl)+'층':'')+(r.ap?(okd?' · 매물표기와 일치 ✓':' · 매물표기 '+esc(r.ap)+' (불일치)'):'')+'</small>'; }
      var links='<div class="links">'+((r.s==='Z'||r.s==='ZD')?'<a class="go z" href="'+esc(r.url)+'" target="_blank" rel="noopener">직방 보기 ↗</a>':'')+((r.s==='D')?'<a class="go d" href="'+esc(r.url)+'" target="_blank" rel="noopener">다방 보기 ↗</a>':'')+((r.s==='ZD'&&r.u2)?'<a class="go d" href="'+esc(r.u2)+'" target="_blank" rel="noopener">다방 보기 ↗</a>':'')+'</div>';
      return '<li><b class="pr">'+esc(tradeTxt(r))+'</b>'+(isFresh(r)?'<span class="nw f24">24시간 NEW</span>':(isNew(r)?'<span class="nw">NEW</span>':''))+srcs+'<span class="acc '+r.cf+'" title="건축물대장·교차검증으로 추정한 위치 정확도">'+accTxt+' 약 '+r.pb+'%</span>'
        +'<small>'+esc(r.tp||'원·투룸')+(r.fl&&r.fl!=='/'?' · '+esc(r.fl)+'층':'')+(r.ex?' · 전용 '+r.ex+'㎡':'')+(r.mf?' · 관리비 '+r.mf+'만':'')+'</small>'
        +(r.ds?'<small>'+esc(r.ds)+'</small>':'')+'<small>'+esc(r.bk)+(r.dt?' · 등록 '+esc(r.dt):'')+(r.lj?' · '+esc(r.lj):'')+'</small>'+led+links+'</li>'; }
    function openI(it){ if(window.__uniOpen&&window.__uniOpen({la:it.la,lo:it.lo}))return; closeI(); var el=document.createElement('div'); el.className='zdi';
      el.innerHTML='<h3><span>'+esc((it.rows[0].gu||'')+' '+(it.rows[0].sc||''))+' · 직방·다방 '+it.rows.length+'건</span><button type="button" aria-label="닫기">✕</button></h3>'+(it.nv&&it.nv.length?'<div class="sec zb">직방·다방 '+it.rows.length+'건</div>':'')+'<ul>'+it.rows.map(liHtml).join('')+'</ul>'+nvHtml(it);
      el.querySelector('button').onclick=closeI;
      var py=200,H=$('map').clientHeight; try{ py=map.getProjection().containerPointFromCoords(it.ll).y; }catch(e){}
      var below=py<H*0.5; var avail=Math.max(120,(below?H-py:py)-36); el.style.maxHeight=Math.min(Math.round(H*0.6),avail)+'px';
      if(below){ el.style.marginBottom='0'; el.style.marginTop='20px'; el.style.borderTop='none'; el.style.borderBottom='4px solid #ff8c00'; }
      info=new K.CustomOverlay({position:it.ll,content:el,yAnchor:below?0:1,zIndex:13}); info.setMap(map); }
    window.__zdApi={ near:function(la,lo){ if(!on||!items.length)return []; var out=[]; items.forEach(function(it){ if(Math.hypot((it.la-la)*111000,(it.lo-lo)*89000)<=20)out=out.concat(it.rows); }); return out; }, html:function(rows){ return '<ul>'+rows.map(liHtml).join('')+'</ul>'; }, close:function(){ closeI(); } };
    function build(){ items.forEach(function(it){ it.ov.setMap(null); }); closeI();
      var g=new Map(); ALL.r.filter(keep).forEach(function(r){ var k=r.la.toFixed(5)+','+r.lo.toFixed(5); if(!g.has(k))g.set(k,{la:r.la,lo:r.lo,rows:[]}); g.get(k).rows.push(r); });
      items=Array.from(g.values()).map(function(it){ it.ll=new K.LatLng(it.la,it.lo); var el=document.createElement('div');
        it.nv=nvNear(it); var ap=it.rows.every(function(r){return r.cf==='C';});
        var fz=it.rows.some(isFresh), fn=it.nv.some(isFresh);
        el.className='zd'+(it.nv.length?' split':'')+(ap?' ap':'')+(it.rows.some(isNew)?' nw':'')+(it.rows.some(isHot)?' nw3':'');
        el.innerHTML='<span class="zd-d"></span>'; el.onclick=function(e){ e.stopPropagation(); openI(it); };
        it.ov=new K.CustomOverlay({position:it.ll,content:el,yAnchor:.5,xAnchor:.5,zIndex:8}); return it; });
      paint(); }
    function paint(){ items.forEach(function(it){ it.ov.setMap(on?map:null); }); if(!on)closeI(); count(); }
    function count(){ var n=0; if(on&&items.length){ var b=map.getBounds(); items.forEach(function(it){ if(b.contain(it.ll))n+=it.rows.length; }); } $('zdN').textContent=ALL?n.toLocaleString('ko-KR'):'…'; }
    function toastMsg(m){ var t=$('toast'); t.textContent=m; t.hidden=false; setTimeout(function(){t.hidden=true;},2600); }
    btn.onclick=function(){ if(!ALL){ toastMsg('직방·다방 자료를 불러오는 중입니다'); on=!on; btn.setAttribute('aria-pressed',on); return; }
      on=!on; btn.setAttribute('aria-pressed',on); paint(); if(on)toastMsg('직방·다방 '+items.reduce(function(a,i){return a+i.rows.length;},0).toLocaleString('ko-KR')+'건 · '+ALL.u+' 기준'); };
    K.event.addListener(map,'idle',count); K.event.addListener(map,'zoom_changed',count); K.event.addListener(map,'click',closeI);
    var tr_=$('tRooms'); if(tr_)tr_.addEventListener('click',function(){ setTimeout(function(){ if(ALL)build(); },30); });
    fetch('rooms.json?'+Math.floor(Date.now()/600000)).then(function(r){return r.json();}).then(function(d){ NV=d; nvIndex(); if(ALL&&on)build(); }).catch(function(){});
    var rm=$('rMode'); if(rm)rm.addEventListener('click',function(){ setTimeout(function(){ if(ALL)build(); },0); });
    var load=window.__ZD_DATA?Promise.resolve(window.__ZD_DATA):fetch('rooms2.json?'+Math.floor(Date.now()/600000),{cache:'no-cache'}).then(function(r){return r.json();});
    load.then(function(d){ ALL=d; build(); btn.title+=' (자료 '+d.u+' 기준 '+d.r.length+'건)'; }).catch(function(){ $('zdN').textContent='!'; });
    setInterval(function(){ if(window.__ZD_DATA)return; Promise.all([fetch('rooms2.json?'+Date.now(),{cache:'no-cache'}).then(function(r){return r.json();}),fetch('rooms.json?'+Date.now(),{cache:'no-cache'}).then(function(r){return r.json();})]).then(function(a){ ALL=a[0]; NV=a[1]; nvIndex(); build(); }).catch(function(){}); },20*60*1000);
  }
})();
