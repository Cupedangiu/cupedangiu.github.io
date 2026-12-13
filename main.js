/* Portfolio Trần Thảo Vân, bản v5 */
(function(){
  var doc=document.documentElement;
  var isStatic=location.search.indexOf('static')>-1;
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* khung chọn có nút kéo, dải chữ chạy */
  document.querySelectorAll('[data-h]').forEach(function(el){
    ['tl','tc','tr','ml','mr','bl','bc','br'].forEach(function(p){var i=document.createElement('i');i.className='h '+p;i.setAttribute('aria-hidden','true');el.appendChild(i);});
  });
  document.querySelectorAll('[data-band]').forEach(function(t){var w=t.getAttribute('data-band'),s='';for(var i=0;i<16;i++)s+='<span>'+w+'</span>';t.innerHTML=s;});

  /* header: bóng khi cuộn, thanh tiến độ, menu điện thoại */
  var head=document.querySelector('.site-head'),bar=head&&head.querySelector('.progress'),top=document.querySelector('.totop');
  var hero=document.querySelector('.hero-inner');
  function onScroll(){
    var y=scrollY,max=doc.scrollHeight-innerHeight;
    if(head)head.classList.toggle('scrolled',y>10);
    if(bar)bar.style.setProperty('--p',max>0?Math.min(1,y/max):0);
    if(top)top.classList.toggle('on',y>900);
    if(hero&&!calm&&!isStatic&&y<innerHeight*1.2){hero.style.transform='translateY('+(y*.28)+'px)';hero.style.opacity=Math.max(0,1-y/(innerHeight*.9));}
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(head){
    var btn=head.querySelector('.menu-btn');
    if(btn)btn.addEventListener('click',function(){var o=head.classList.toggle('open');btn.setAttribute('aria-expanded',o);});
    head.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){head.classList.remove('open');if(btn)btn.setAttribute('aria-expanded','false');});});
  }

  /* đánh dấu mục đang xem trên menu */
  var links={};document.querySelectorAll('.nav a[href^="#"]').forEach(function(a){links[a.getAttribute('href').slice(1)]=a;});
  if('IntersectionObserver' in window&&Object.keys(links).length){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){for(var k in links)links[k].classList.toggle('on',k===e.target.id);}});},{rootMargin:'-45% 0px -50% 0px'});
    Object.keys(links).forEach(function(id){var s=document.getElementById(id);if(s)so.observe(s);});
  }

  /* kinh nghiệm: rê chuột hoặc bấm vào mốc thì hiện chi tiết */
  var items=document.querySelectorAll('.xp-item'),panel=document.querySelector('.xp-body');
  function pick(it){
    if(!it||it.classList.contains('on'))return;
    items.forEach(function(x){x.classList.toggle('on',x===it);x.setAttribute('aria-expanded',x===it);});
    if(panel){
      panel.innerHTML='<div class="num">'+it.getAttribute('data-n')+'</div>'+
        '<div class="when">'+it.querySelector('.when').innerHTML+'</div>'+
        '<h3>'+it.querySelector('h3').innerHTML+'</h3>'+
        '<div class="where">'+it.querySelector('.where').innerHTML+'</div>'+
        it.querySelector('.xp-more').innerHTML;
      panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap');
    }
  }
  items.forEach(function(it){
    it.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover) and (min-width:921px)').matches)pick(it);});
    it.addEventListener('focus',function(){pick(it);});
    it.addEventListener('click',function(e){if(e.target.closest('a'))return;pick(it);});
    it.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(it);}});
  });
  if(items.length)pick(items[0]);

  /* xem video ngay trên trang */
  var dlg=document.getElementById('vmodal');
  if(dlg){
    var fr=document.getElementById('vframe'),tt=document.getElementById('vtitle');
    function shut(){dlg.close();}
    dlg.addEventListener('close',function(){fr.src='about:blank';});
    dlg.addEventListener('click',function(e){if(e.target===dlg)shut();});
    dlg.querySelector('.vclose').addEventListener('click',shut);
    document.querySelectorAll('[data-v]').forEach(function(b){b.addEventListener('click',function(){
      var t=b.getAttribute('data-t')||(b.querySelector('b')||b).textContent;tt.textContent=t;
      fr.src='https://drive.google.com/file/d/'+b.getAttribute('data-v')+'/preview';
      if(dlg.showModal)dlg.showModal();else window.open(fr.src,'_blank');
    });});
  }

  /* chuyển trang mờ dần (cho trình duyệt chưa có chuyển cảnh sẵn) */
  if(!document.startViewTransition&&!calm){
    document.querySelectorAll('a[href$=".html"],a[href*=".html#"]').forEach(function(a){
      a.addEventListener('click',function(e){
        if(e.metaKey||e.ctrlKey||a.target==='_blank')return;
        e.preventDefault();doc.classList.add('leaving');setTimeout(function(){location.href=a.href;},280);
      });
    });
    addEventListener('pageshow',function(){doc.classList.remove('leaving');});
  }

  /* chế độ chụp kiểm tra */
  var m=location.search.match(/vh=(\d+)/);
  if(m&&innerWidth>640){var h=document.querySelector('.hero');if(h)h.style.minHeight=m[1]+'px';}
  if(isStatic){
    document.fonts.ready.then(function(){setTimeout(function(){
      var h=doc.scrollHeight;document.title='H='+h;
      if(window.parent!==window)window.parent.postMessage(h,'*');
    },300);});
    return;
  }

  /* hiện dần khi cuộn tới, có so le */
  if(!('IntersectionObserver' in window)||calm)return;
  doc.classList.add('js');
  document.querySelectorAll('[data-stagger]').forEach(function(g){
    var step=parseFloat(g.getAttribute('data-stagger'))||.08;
    g.querySelectorAll(':scope > .rv, :scope > * > .rv').forEach(function(c,i){c.style.setProperty('--d',(i*step).toFixed(2)+'s');});
  });
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.rv,.band').forEach(function(e){io.observe(e);});
})();
