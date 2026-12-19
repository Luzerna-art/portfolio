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
  const FIXED_POSITIONS=[[.13,.18],[.38,.14],[.68,.22],[.86,.42],[.19,.58],[.49,.72],[.75,.84]];
  const DOT_POSITIONS=[
    {left:'31%',top:'66%'},{left:'58%',top:'72%'},{left:'45%',top:'54%'},
    {left:'66%',top:'57%'},{left:'36%',top:'82%'},{left:'53%',top:'87%'},{left:'49%',top:'68%'}
  ];

  // Geometría esencial en línea: evita que un CSS antiguo o cacheado deje el juego abajo a la izquierda.
  const pageStyle=getComputedStyle(page);
  if(pageStyle.position==='static') page.style.position='relative';
  page.style.isolation='';

  const game=document.createElement('div');
  game.className='light-game';
  Object.assign(game.style,{position:'absolute',left:'0px',top:'0px',width:'100%',height:'1px',zIndex:'2147483647',pointerEvents:'none'});
  game.setAttribute('aria-label','Juego decorativo: Atrapar la luz');

  const field=document.createElement('div');
  field.className='light-game-field';
  Object.assign(field.style,{position:'absolute',left:'0',top:'0',width:'100%',height:'100%',overflow:'visible',zIndex:'1',pointerEvents:'none'});

  const jar=document.createElement('div');
  jar.className='light-jar-wrap';
  Object.assign(jar.style,{position:'absolute',right:'24px',bottom:'24px',zIndex:'100000',display:'flex',flexDirection:'column',alignItems:'center',gap:'6px',pointerEvents:'auto'});

  const jarButton=document.createElement('button');
  jarButton.type='button';
  jarButton.className='light-jar-button';
  jarButton.setAttribute('aria-label','Atrapar una luz');
  Object.assign(jarButton.style,{width:mobile.matches?'60px':'120px',height:mobile.matches?'80px':'120px',padding:'0',border:'0',background:'transparent',cursor:'pointer',position:'relative',display:'block'});
  jarButton.innerHTML=`<span class="light-jar-placeholder" aria-hidden="true">assets/juego/<br>tarro.svg</span><span class="light-jar-dots" aria-hidden="true"></span>`;
  const placeholder=jarButton.querySelector('.light-jar-placeholder');
  Object.assign(placeholder.style,{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',padding:'8px',background:'#2A2A36',color:'#8F8C84',font:'11px/1.35 Geist,Arial,sans-serif',overflow:'hidden'});

  const counter=document.createElement('span');
  counter.className='light-jar-counter';
  counter.setAttribute('aria-live','polite');
  counter.setAttribute('aria-atomic','true');
  counter.textContent='0/7';
  Object.assign(counter.style,{font:'14px/1.2 Geist,Arial,sans-serif',color:'#E8E4DC',fontVariantNumeric:'tabular-nums'});

  const release=document.createElement('button');
  release.type='button';
  release.className='light-release-button';
  release.textContent='Soltar las luces';
  release.hidden=true;
  jar.append(jarButton,counter,release);
  game.append(field,jar);
  // Portal en el elemento raíz: evita quedar atrapado bajo stacking contexts del body o sus secciones.
  document.documentElement.append(game);

  // Portal global: el juego se sitúa exactamente encima del main de contacto,
  // pero fuera de sus capas internas para que ninguna columna tape las luces.
  function updateGameBounds(){
    const r=page.getBoundingClientRect();
    const top=r.top+window.scrollY;
    const left=r.left+window.scrollX;
    const width=r.width;
    const height=page.offsetHeight;
    Object.assign(game.style,{top:`${top}px`,left:`${left}px`,width:`${width}px`,height:`${height}px`});
  }
  updateGameBounds();

  let total=mobile.matches?TOTAL_MOBILE:TOTAL_DESKTOP;
  let caught=0,balls=[],raf=0,lastTime=0,pointer=null,lastWander=0,destroyed=false;

  function dimensions(){return {w:field.clientWidth,h:field.clientHeight};}
  function safePosition(index,w,h){
    const p=FIXED_POSITIONS[index%FIXED_POSITIONS.length];
    if(reduced.matches) return {x:Math.max(24,Math.min(w-24,w*p[0])),y:Math.max(24,Math.min(h-24,h*p[1]))};
    // Distribute across the full page area, keeping the jar corner relatively clear.
    let x=30+Math.random()*Math.max(1,w-60);
    let y=30+Math.random()*Math.max(1,h-60);
    if(x>w-190 && y>h-190){x=Math.max(30,w-230);y=Math.max(30,h-230);}
    return {x,y};
  }

  function makeBall(index){
    const el=document.createElement('button');
    el.type='button';
    el.className='light-game-ball';
    el.setAttribute('aria-label',`Atrapar luz ${index+1}`);
    Object.assign(el.style,{position:'absolute',width:`${HIT_SIZE}px`,height:`${HIT_SIZE}px`,padding:'0',border:'0',background:'transparent',display:'grid',placeItems:'center',pointerEvents:'auto',cursor:'pointer',touchAction:'manipulation',zIndex:'99999'});
    const core=document.createElement('span');
    core.className='light-game-ball-core';
    const size=14+Math.round(Math.random()*8);
    Object.assign(core.style,{display:'block',width:`${size}px`,height:`${size}px`,borderRadius:'50%',background:'radial-gradient(circle at 34% 30%,#FFD5EC 0%,#FF70BF 23%,#FF018F 62%,rgba(255,1,143,.55) 100%)',boxShadow:'0 0 14px #FF018F',opacity:reduced.matches?'.9':'1'});
    el.append(core);
    field.append(el);
    const {w,h}=dimensions(),pos=safePosition(index,w,h);
    const angle=Math.random()*Math.PI*2,speed=reduced.matches?0:.12+Math.random()*.12;
    const ball={el,core,x:pos.x,y:pos.y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,phase:Math.random()*Math.PI*2,removed:false};
    el.style.left=`${ball.x-HIT_SIZE/2}px`;
    el.style.top=`${ball.y-HIT_SIZE/2}px`;
    el.addEventListener('click',()=>catchBall(ball));
    balls.push(ball);
  }

  function renderJar(){
    counter.textContent=`${caught}/${total}`;
    jarButton.setAttribute('aria-label',caught<total?'Atrapar una luz':`Tarro lleno, ${caught} de ${total} luces atrapadas`);
    const dots=jarButton.querySelector('.light-jar-dots');
    dots.innerHTML=DOT_POSITIONS.slice(0,caught).map(p=>`<i class="light-jar-dot" style="position:absolute;left:${p.left};top:${p.top};width:8px;height:8px;border-radius:50%;background:#FF018F;box-shadow:0 0 10px #FF018F;transform:translate(-50%,-50%)"></i>`).join('');
    jar.classList.toggle('is-full',caught===total);
    release.hidden=caught!==total;
    if(caught===total) jarButton.style.filter='drop-shadow(0 0 12px rgba(255,1,143,.8))';
    else jarButton.style.filter='none';
  }

  function jarMouth(){
    const r=jarButton.getBoundingClientRect(),f=field.getBoundingClientRect();
    return {x:r.left-f.left+r.width*.5,y:r.top-f.top+r.height*.12};
  }
  function catchBall(ball){
    if(!ball||ball.removed||caught>=total) return;
    ball.removed=true;ball.el.disabled=true;
    const mouth=jarMouth(),dx=mouth.x-ball.x,dy=mouth.y-ball.y;
    const animation=ball.el.animate([
      {transform:'translate(0,0) scale(1)',opacity:1},
      {transform:`translate(${dx*.58}px,${dy*.58-24}px) scale(.7)`,opacity:1,offset:.62},
      {transform:`translate(${dx}px,${dy}px) scale(.15)`,opacity:0}
    ],{duration:350,easing:'cubic-bezier(.22,.72,.28,1)',fill:'forwards'});
    animation.finished.catch(()=>{}).then(()=>{
      ball.el.remove();balls=balls.filter(item=>item!==ball);
      caught=Math.min(total,caught+1);renderJar();
    });
  }
  function releaseAll(){
    caught=0;balls.forEach(ball=>ball.el.remove());balls=[];
    renderJar();for(let i=0;i<total;i++)makeBall(i);
  }
  jarButton.addEventListener('click',event=>{
    // El ratón/tacto no atrae luces: hay que capturarlas pulsando cada bolita.
    // detail === 0 corresponde a activación por teclado o tecnología asistiva.
    if(event.detail!==0 || caught>=total)return;
    const available=balls.filter(ball=>!ball.removed);
    if(!available.length)return;
    const mouth=jarMouth();
    available.sort((a,b)=>Math.hypot(a.x-mouth.x,a.y-mouth.y)-Math.hypot(b.x-mouth.x,b.y-mouth.y));
    catchBall(available[0]);
  });
  release.addEventListener('click',releaseAll);

  document.addEventListener('pointermove',event=>{
    if(mobile.matches||reduced.matches||event.pointerType==='touch'){pointer=null;return;}
    const rect=field.getBoundingClientRect();
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom){pointer=null;return;}
    pointer={x:event.clientX-rect.left,y:event.clientY-rect.top};
  },{passive:true});
  document.addEventListener('pointerleave',()=>{pointer=null;});

  function tick(time){
    if(destroyed||reduced.matches){raf=0;return;}
    const dt=Math.min(32,(time-lastTime)||16.67)/16.67;lastTime=time;
    const {w,h}=dimensions();
    if(time-lastWander>900){
      balls.forEach(ball=>{if(!ball.removed){ball.vx+=(Math.random()-.5)*.035;ball.vy+=(Math.random()-.5)*.035;}});
      lastWander=time;
    }
    balls.forEach(ball=>{
      if(ball.removed)return;
      if(pointer&&!mobile.matches){
        const dx=ball.x-pointer.x,dy=ball.y-pointer.y,d=Math.hypot(dx,dy);
        if(d>0&&d<110){const force=(110-d)/110*.035;ball.vx+=(dx/d)*force;ball.vy+=(dy/d)*force;}
      }
      const max=.48,speed=Math.hypot(ball.vx,ball.vy);
      if(speed>max){ball.vx=ball.vx/speed*max;ball.vy=ball.vy/speed*max;}
      ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
      if(ball.x<20){ball.x=20;ball.vx=Math.abs(ball.vx)*.72;}
      if(ball.x>w-20){ball.x=w-20;ball.vx=-Math.abs(ball.vx)*.72;}
      if(ball.y<20){ball.y=20;ball.vy=Math.abs(ball.vy)*.72;}
      if(ball.y>h-20){ball.y=h-20;ball.vy=-Math.abs(ball.vy)*.72;}
      ball.vx*=.999;ball.vy*=.999;
      ball.el.style.left=`${ball.x-HIT_SIZE/2}px`;ball.el.style.top=`${ball.y-HIT_SIZE/2}px`;
      ball.core.style.opacity=String(.75+.25*(.5+.5*Math.sin(time*.0015+ball.phase)));
    });
    raf=requestAnimationFrame(tick);
  }
  function startMotion(){if(raf)cancelAnimationFrame(raf);raf=0;lastTime=0;if(!reduced.matches)raf=requestAnimationFrame(tick);}
  function adaptCount(){
    const next=mobile.matches?TOTAL_MOBILE:TOTAL_DESKTOP;
    if(next===total)return;
    total=next;caught=Math.min(caught,total);
    balls.forEach(ball=>ball.el.remove());balls=[];
    jar.style.right=mobile.matches?'12px':'24px';jar.style.bottom=mobile.matches?'12px':'24px';
    jarButton.style.width=mobile.matches?'60px':'120px';jarButton.style.height=mobile.matches?'80px':'120px';
    renderJar();for(let i=caught;i<total;i++)makeBall(i);startMotion();
  }
  reduced.addEventListener?.('change',()=>{
    balls.forEach((ball,i)=>{
      const {w,h}=dimensions(),p=FIXED_POSITIONS[i%FIXED_POSITIONS.length];
      if(reduced.matches){ball.x=w*p[0];ball.y=h*p[1];ball.vx=0;ball.vy=0;}
      else {const a=Math.random()*Math.PI*2;ball.vx=Math.cos(a)*.16;ball.vy=Math.sin(a)*.16;}
      ball.el.style.left=`${ball.x-HIT_SIZE/2}px`;ball.el.style.top=`${ball.y-HIT_SIZE/2}px`;
    });
    startMotion();
  });
  mobile.addEventListener?.('change',adaptCount);
  window.addEventListener('resize',()=>{
    updateGameBounds();
    const {w,h}=dimensions();
    balls.forEach(ball=>{ball.x=Math.max(20,Math.min(w-20,ball.x));ball.y=Math.max(20,Math.min(h-20,ball.y));ball.el.style.left=`${ball.x-HIT_SIZE/2}px`;ball.el.style.top=`${ball.y-HIT_SIZE/2}px`;});
  });
  if('ResizeObserver' in window){
    const pageObserver=new ResizeObserver(updateGameBounds);
    pageObserver.observe(page);
  }
  renderJar();for(let i=0;i<total;i++)makeBall(i);startMotion();
  window.addEventListener('pagehide',()=>{destroyed=true;if(raf)cancelAnimationFrame(raf);},{once:true});
})();
