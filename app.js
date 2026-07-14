// ===== 다크모드 토글 (선택 저장) =====
(function(){
  var root=document.documentElement, tg=document.getElementById('themeToggle');
  var saved=localStorage.getItem('theme');
  var prefersDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
  function apply(mode){
    root.setAttribute('data-theme',mode);
    if(!tg) return;
    var dark=mode==='dark';
    var sun=tg.querySelector('.ic-sun'), moon=tg.querySelector('.ic-moon');
    if(sun) sun.style.display=dark?'none':'block';
    if(moon) moon.style.display=dark?'block':'none';
  }
  apply(saved || (prefersDark?'dark':'light'));
  if(tg) tg.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
    localStorage.setItem('theme',next);
    apply(next);
  });
})();

// ===== 좋아요 토글 =====
document.querySelectorAll('.act').forEach(function(btn){
  if(btn.querySelector('path[d^="M12 21"]')){
    btn.addEventListener('click',function(e){
      e.preventDefault();
      var liked=btn.classList.toggle('liked');
      var last=btn.childNodes[btn.childNodes.length-1];
      var n=parseInt((last.textContent||'').replace(/\D/g,''))||0;
      last.textContent=' '+(liked?n+1:n-1);
    });
  }
});

// ===== 피드 탭 전환 =====
document.querySelectorAll('.tabs .tab').forEach(function(t){
  t.addEventListener('click',function(){
    t.parentElement.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
  });
});

// ===== 멤버 필터 바 =====
document.querySelectorAll('.filter-bar .fb').forEach(function(f){
  f.addEventListener('click',function(){
    f.parentElement.querySelectorAll('.fb').forEach(x=>x.classList.remove('active'));
    f.classList.add('active');
  });
});

// ===== 팔로우 버튼 토글 =====
document.querySelectorAll('.mc-follow').forEach(function(b){
  b.addEventListener('click',function(){
    if(b.dataset.following==='1'){b.dataset.following='0';b.textContent='+ 팔로우';}
    else{b.dataset.following='1';b.textContent='✓ 팔로잉';}
  });
});

// ===== 온보딩 체크리스트 =====
(function(){
  var items=document.querySelectorAll('.check-item');
  if(!items.length) return;
  function refresh(){
    var done=document.querySelectorAll('.check-item.done').length;
    var pct=Math.round(done/items.length*100);
    var bar=document.getElementById('obBar'), pctEl=document.getElementById('obPct');
    if(bar) bar.style.width=pct+'%';
    if(pctEl) pctEl.textContent=pct+'%';
  }
  items.forEach(function(it){
    it.addEventListener('click',function(e){
      if(e.target.closest('.ci-go')) return; // 링크 클릭은 이동
      it.classList.toggle('done');
      refresh();
    });
  });
  refresh();
})();

// ===== 이벤트 RSVP 토글 =====
document.querySelectorAll('.ev-rsvp').forEach(function(b){
  b.addEventListener('click',function(){
    if(b.dataset.going==='1'){b.dataset.going='0';b.classList.remove('going');b.textContent='참석하기';}
    else{b.dataset.going='1';b.classList.add('going');b.textContent='✓ 참석 예정';}
  });
});

// ===== 프로필 탭 전환 =====
document.querySelectorAll('.prof-tab').forEach(function(t){
  t.addEventListener('click',function(){
    t.parentElement.querySelectorAll('.prof-tab').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    var target=t.dataset.tab;
    if(target){
      document.querySelectorAll('[data-tabpanel]').forEach(function(p){
        p.style.display = p.dataset.tabpanel===target ? '' : 'none';
      });
    }
  });
});

// ===== 상단 메시지 아이콘 → 메시지 페이지 =====
(function(){
  var msgBtn=document.querySelector('.icon-btn[aria-label="messages"]');
  if(msgBtn) msgBtn.addEventListener('click',function(){location.href='messages.html';});
})();

// ===== 모바일 햄버거 드로어 =====
(function(){
  var btn=document.querySelector('.menu-btn');
  var sidebar=document.querySelector('.col-left');
  if(!btn||!sidebar) return;
  var backdrop=document.createElement('div');
  backdrop.className='drawer-backdrop';
  document.body.appendChild(backdrop);
  function open(){document.body.classList.add('drawer-open');}
  function close(){document.body.classList.remove('drawer-open');}
  btn.addEventListener('click',function(e){e.preventDefault();document.body.classList.toggle('drawer-open');});
  backdrop.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  // 창을 넓히면 드로어 상태 해제
  window.addEventListener('resize',function(){if(window.innerWidth>760)close();});
})();

// ===== 알림 드롭다운 (모든 페이지에 주입) =====
(function(){
  var bell=document.querySelector('.icon-btn[aria-label="notifications"]');
  if(!bell) return;
  function av(c,t,s){
    return "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='"+s+"' height='"+s+"'><rect width='"+s+"' height='"+s+"' fill='%23"+c+"'/><text x='"+(s/2)+"' y='"+(s*0.66)+"' font-size='"+(s*0.42)+"' fill='white' text-anchor='middle' font-family='sans-serif' font-weight='bold'>"+t+"</text></svg>";
  }
  var items=[
    {c:"f59e0b",t:"지",html:"<b>김지원</b>님이 회원님의 댓글을 좋아합니다",time:"5분 전",unread:true},
    {c:"ec4899",t:"H",html:"<b>Harin Cho</b>님이 회원님의 글에 댓글을 남겼어요",time:"22분 전",unread:true},
    {c:"16a34a",t:"운영",html:"<b>부스트 운영팀</b>이 회원님을 <b>금요일 라이브</b>에 초대했어요",time:"1시간 전",unread:true},
    {c:"5b4df0",t:"도",html:"<b>이도현</b>님이 회원님을 팔로우하기 시작했어요",time:"3시간 전",unread:false},
    {c:"0ea5e9",t:"서",html:"<b>박서연</b>님이 <b>빌드 로그</b>에서 회원님을 멘션했어요",time:"어제",unread:false},
    {c:"8b5cf6",t:"🏅",html:"축하해요! <b>7일 연속 활동</b> 뱃지를 획득했어요",time:"어제",unread:false}
  ];
  var panel=document.createElement('div');
  panel.className='notif-panel';
  var rows=items.map(function(n){
    return "<div class='notif-item"+(n.unread?" unread":"")+"'>"
      +"<img class='avatar' alt='' src=\""+av(n.c,n.t,38)+"\">"
      +"<div><div class='notif-txt'>"+n.html+"</div><div class='notif-time'>"+n.time+"</div></div>"
      +(n.unread?"<span class='udot'></span>":"")+"</div>";
  }).join('');
  panel.innerHTML="<div class='notif-head'><h3>알림</h3><span class='mark'>모두 읽음</span></div>"
    +"<div class='notif-list'>"+rows+"</div>"
    +"<div class='notif-foot'>모든 알림 보기</div>";
  document.body.appendChild(panel);

  function open(){panel.classList.add('open');}
  function close(){panel.classList.remove('open');}
  bell.addEventListener('click',function(e){
    e.preventDefault();e.stopPropagation();
    panel.classList.toggle('open');
  });
  document.addEventListener('click',function(e){
    if(!panel.contains(e.target) && !bell.contains(e.target)) close();
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  panel.querySelector('.mark').addEventListener('click',function(){
    panel.querySelectorAll('.notif-item').forEach(function(it){it.classList.remove('unread');var d=it.querySelector('.udot');if(d)d.remove();});
    var dot=bell.querySelector('.dot'); if(dot) dot.style.display='none';
  });
})();

// ===== 글쓰기 모달 =====
(function(){
  var ov=document.getElementById('writeModal');
  if(!ov) return;
  function open(){ov.classList.add('open');document.body.style.overflow='hidden';}
  function close(){ov.classList.remove('open');document.body.style.overflow='';}
  document.querySelectorAll('[data-open-write]').forEach(function(el){
    el.addEventListener('click',function(e){e.preventDefault();open();});
  });
  ov.querySelectorAll('[data-close-write]').forEach(function(el){
    el.addEventListener('click',close);
  });
  ov.addEventListener('click',function(e){if(e.target===ov)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();
