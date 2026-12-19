// Los enlaces externos se mantienen centralizados en data.js.
document.querySelectorAll('[data-social]').forEach(link=>{const key=link.dataset.social;link.href=site[key]||'#';if(!site[key]||site[key].startsWith('['))link.removeAttribute('target');});
const activeLabel=document.querySelector('#active-tool');const thumbs=document.querySelector('#tool-thumbs');const buttons=document.querySelectorAll('[data-tool]');
function selectTool(name){buttons.forEach(b=>{const active=b.dataset.tool===name;b.setAttribute('aria-pressed',String(active));});activeLabel.textContent=name;thumbs.classList.add('changing');window.setTimeout(()=>{thumbs.innerHTML=(tools[name]||[]).map((src,i)=>`<div class="tool-thumb">${imageMarkup(src,`Trabajo realizado con ${name}, ejemplo ${i+1}`,'4 / 3')}</div>`).join('');thumbs.classList.remove('changing');},120);}
buttons.forEach(b=>b.addEventListener('click',()=>selectTool(b.dataset.tool)));
selectTool('Procreate');

/* Juego decorativo: Atrapar la luz. Todo el juego se crea aquí para no alterar el HTML. */
(function initAtraparLaLuz(){
  const page=document.querySelector('main.contact-layout');
  if(!page || page.querySelector('.light-game')) return;

  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=window.matchMedia('(max-width: 699px)');
  const TOTAL_DESKTOP=7, TOTAL_MOBILE=4, HIT_SIZE=40;
  const DOT_POSITIONS=[
    {left:'31%',top:'66%'},{left:'58%',top:'72%'},{left:'45%',top:'54%'},
    {left:'66%',top:'57%'},{left:'36%',top:'82%'},{left:'53%',top:'87%'},{left:'49%',top:'68%'}
  ];
  const game=document.createElement('div');
  game.className='light-game';
  game.setAttribute('aria-label','Juego decorativo: Atrapar la luz');
  const field=document.createElement('div');
  field.className='light-game-field';
  field.setAttribute('aria-hidden','false');

  const jar=document.createElement('div');
  jar.className='light-jar-wrap';
  const jarButton=document.createElement('button');
  jarButton.type='button';
  jarButton.className='light-jar-button';
  jarButton.setAttribute('aria-label','Atrapar una luz');
  jarButton.innerHTML=`<img class="light-jar-image" src="assets/juego/tarro.svg" alt="" draggable="false"><span class="light-jar-fallback" aria-hidden="true"><svg viewBox="0 0 90 120" xmlns="http://www.w3.org/2000/svg"><path d="M25 12h40v9H25zM29 21v8c-9 7-14 17-14 29v42c0 7 6 12 13 12h34c7 0 13-5 13-12V58c0-12-5-22-14-29v-8" fill="none" stroke="#E8E4DC" stroke-width="1.5"/><path d="M17 61h56" fill="none" stroke="#E8E4DC" stroke-width="1" opacity=".55"/></svg></span><span class="light-jar-dots" aria-hidden="true"></span>`;
  const counter=document.createElement('span');
  counter.className='light-jar-counter';
  counter.setAttribute('aria-live','polite');
  counter.setAttribute('aria-atomic','true');
  counter.textContent='0/7';
  const release=document.createElement('button');
  release.type='button';
  release.className='light-release-button';
  release.textContent='Soltar las luces';
  release.hidden=true;
  jar.append(jarButton,counter,release);
  game.append(field,jar);
  page.append(game);

  const jarImage=jarButton.querySelector('.light-jar-image');
  const fallback=jarButton.querySelector('.light-jar-fallback');
  jarImage.addEventListener('error',()=>{jarImage.hidden=true;fallback.hidden=false;});
  fallback.hidden=true;

  let total=mobile.matches?TOTAL_MOBILE:TOTAL_DESKTOP;
  let caught=0;
  let balls=[];
  let raf=0;
  let lastTime=0;
  let pointer=null;
  let lastWander=0;
  let destroyed=false;

  function dimensions(){return {w:field.clientWidth,h:field.clientHeight};}
  function safePosition(w,h){
    const jarRect=jar.getBoundingClientRect();
    const fieldRect=field.getBoundingClientRect();
    const keepRight=jarRect.width+36;
    return {x:24+Math.random()*Math.max(1,w-keepRight-48),y:24+Math.random()*Math.max(1,h-72)};
  }
  function makeBall(index){
    const el=document.createElement('button');
    el.type='button';
    el.className='light-game-ball';
    el.setAttribute('aria-label',`Atrapar luz ${index+1}`);
    el.style.setProperty('--light-size',`${14+Math.round(Math.random()*8)}px`);
    field.append(el);
    const {w,h}=dimensions();
    const pos=safePosition(w,h);
    const fixed=[
      [.13,.2],[.38,.16],[.68,.22],[.84,.42],
      [.2,.58],[.49,.72],[.76,.78]
    ][index%7];
    const x=reduced.matches?Math.max(22,Math.min(w-22,w*fixed[0])):pos.x;
    const y=reduced.matches?Math.max(22,Math.min(h-22,h*fixed[1])):pos.y;
    const angle=Math.random()*Math.PI*2;
    const speed=reduced.matches?0:0.12+Math.random()*0.16;
    const ball={el,x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,phase:Math.random()*Math.PI*2,removed:false};
    el.style.left=`${x-HIT_SIZE/2}px`;
    el.style.top=`${y-HIT_SIZE/2}px`;
    el.addEventListener('click',()=>catchBall(ball));
    el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();catchBall(ball);}});
    balls.push(ball);
  }
  function renderJar(){
    counter.textContent=`${caught}/${total}`;
    jarButton.setAttribute('aria-label',caught<total?'Atrapar una luz':`Tarro lleno, ${caught} de ${total} luces atrapadas`);
    const dots=jarButton.querySelector('.light-jar-dots');
    dots.innerHTML=DOT_POSITIONS.slice(0,caught).map(p=>`<i class="light-jar-dot" style="left:${p.left};top:${p.top}"></i>`).join('');
    jar.classList.toggle('is-full',caught===total);
    release.hidden=caught!==total;
  }
  function jarMouth(){
    const r=jarButton.getBoundingClientRect();
    const f=field.getBoundingClientRect();
    return {x:r.left-f.left+r.width*.5,y:r.top-f.top+r.height*.12};
  }
  function catchBall(ball){
    if(!ball||ball.removed||caught>=total) return;
    ball.removed=true;
    ball.el.disabled=true;
    const mouth=jarMouth();
    const dx=mouth.x-ball.x,dy=mouth.y-ball.y;
    ball.el.classList.add('is-catching');
    const animation=ball.el.animate([
      {transform:'translate(0,0) scale(1)',opacity:1},
      {transform:`translate(${dx}px,${dy}px) scale(.22)`,opacity:0}
    ],{duration:350,easing:'cubic-bezier(.22,.72,.28,1)',fill:'forwards'});
    animation.finished.catch(()=>{}).then(()=>{
      ball.el.remove();
      balls=balls.filter(item=>item!==ball);
      caught=Math.min(total,caught+1);
      renderJar();
    });
  }
  function releaseAll(){
    caught=0;
    balls.forEach(ball=>ball.el.remove());
    balls=[];
    renderJar();
    for(let i=0;i<total;i++) makeBall(i);
  }
  jarButton.addEventListener('click',()=>{
    if(caught>=total) return;
    const available=balls.filter(ball=>!ball.removed);
    if(!available.length) return;
    const mouth=jarMouth();
    available.sort((a,b)=>Math.hypot(a.x-mouth.x,a.y-mouth.y)-Math.hypot(b.x-mouth.x,b.y-mouth.y));
    catchBall(available[0]);
  });
  release.addEventListener('click',releaseAll);
  field.addEventListener('pointermove',event=>{
    if(mobile.matches||reduced.matches||event.pointerType==='touch') return;
    const rect=field.getBoundingClientRect();
    pointer={x:event.clientX-rect.left,y:event.clientY-rect.top};
  });
  field.addEventListener('pointerleave',()=>{pointer=null;});

  function tick(time){
    if(destroyed||reduced.matches){raf=0;return;}
    const dt=Math.min(32,(time-lastTime)||16.67)/16.67;
    lastTime=time;
    const {w,h}=dimensions();
    if(time-lastWander>850){
      balls.forEach(ball=>{if(!ball.removed){ball.vx+=(Math.random()-.5)*.045;ball.vy+=(Math.random()-.5)*.045;}});
      lastWander=time;
    }
    balls.forEach(ball=>{
      if(ball.removed) return;
      if(pointer&&!mobile.matches){
        const dx=ball.x-pointer.x,dy=ball.y-pointer.y;
        const d=Math.hypot(dx,dy);
        if(d>0&&d<110){const force=(110-d)/110*.045;ball.vx+=(dx/d)*force;ball.vy+=(dy/d)*force;}
      }
      const max=.62;
      const speed=Math.hypot(ball.vx,ball.vy);
      if(speed>max){ball.vx=ball.vx/speed*max;ball.vy=ball.vy/speed*max;}
      ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
      if(ball.x<20){ball.x=20;ball.vx=Math.abs(ball.vx)*.72;}
      if(ball.x>w-20){ball.x=w-20;ball.vx=-Math.abs(ball.vx)*.72;}
      if(ball.y<20){ball.y=20;ball.vy=Math.abs(ball.vy)*.72;}
      if(ball.y>h-20){ball.y=h-20;ball.vy=-Math.abs(ball.vy)*.72;}
      ball.vx*=.999;ball.vy*=.999;
      ball.el.style.left=`${ball.x-HIT_SIZE/2}px`;
      ball.el.style.top=`${ball.y-HIT_SIZE/2}px`;
    });
    raf=requestAnimationFrame(tick);
  }
  function startMotion(){
    if(raf) cancelAnimationFrame(raf);
    raf=0;lastTime=0;
    if(!reduced.matches) raf=requestAnimationFrame(tick);
  }
  function adaptCount(){
    const nextTotal=mobile.matches?TOTAL_MOBILE:TOTAL_DESKTOP;
    if(nextTotal===total) return;
    total=nextTotal;
    caught=Math.min(caught,total);
    balls.forEach(ball=>ball.el.remove());balls=[];
    renderJar();
    for(let i=caught;i<total;i++) makeBall(i);
    startMotion();
  }
  reduced.addEventListener?.('change',()=>{
    balls.forEach((ball,i)=>{
      if(reduced.matches){const {w,h}=dimensions();const p=[[.13,.2],[.38,.16],[.68,.22],[.84,.42],[.2,.58],[.49,.72],[.76,.78]][i%7];ball.x=w*p[0];ball.y=h*p[1];ball.vx=0;ball.vy=0;ball.el.style.left=`${ball.x-HIT_SIZE/2}px`;ball.el.style.top=`${ball.y-HIT_SIZE/2}px`;}
      else {const a=Math.random()*Math.PI*2;ball.vx=Math.cos(a)*.16;ball.vy=Math.sin(a)*.16;}
    });
    startMotion();
  });
  mobile.addEventListener?.('change',adaptCount);
  window.addEventListener('resize',()=>{
    const {w,h}=dimensions();
    balls.forEach(ball=>{ball.x=Math.max(20,Math.min(w-20,ball.x));ball.y=Math.max(20,Math.min(h-20,ball.y));ball.el.style.left=`${ball.x-HIT_SIZE/2}px`;ball.el.style.top=`${ball.y-HIT_SIZE/2}px`;});
  });

  renderJar();
  for(let i=0;i<total;i++) makeBall(i);
  startMotion();
})();
