// Enlaces externos y selección de herramientas de About/Contacto.
document.querySelectorAll('[data-social]').forEach(link=>{
  const key=link.dataset.social;
  link.href=site[key]||'#';
  if(!site[key]||site[key].startsWith('[')) link.removeAttribute('target');
});

const activeLabel=document.querySelector('#active-tool');
const thumbs=document.querySelector('#tool-thumbs');
const buttons=document.querySelectorAll('[data-tool]');

function selectTool(name){
  buttons.forEach(b=>{
    const active=b.dataset.tool===name;
    b.setAttribute('aria-pressed',String(active));
  });
  activeLabel.textContent=name;
  thumbs.classList.add('changing');
  window.setTimeout(()=>{
    if(name==='Procreate'){
      const items=[
        {slug:'pecados-capitales',title:'Pecados Capitales'},
        {slug:'reinas',title:'Reinas'},
        {slug:'peak',title:'PEAK'}
      ];
      thumbs.innerHTML=items.map(p=>{
        const project=projects[p.slug];
        const src=project.hero || project.portada;
        return `<a class="tool-thumb" href="proyecto.html?p=${p.slug}" aria-label="Ver proyecto ${p.title}">${imageMarkup(src,p.title,'4 / 3')}</a>`;
      }).join('');
    }else{
      const toolProjects={
        'Illustrator':['agenda-tke-2027','corma','el-salon'],
        'InDesign':['pecados-capitales','ohno','noodo'],
        'Figma':['noodo','corma','el-salon'],
        'Affinity':[],
        'After Effects':['corma','el-salon']
      };
      const slugs=toolProjects[name]||[];
      thumbs.innerHTML=slugs.map(slug=>{
        const project=projects[slug];
        if(!project) return '';
        const src=project.hero||project.portada;
        if(!src) return '';
        return `<a class="tool-thumb" href="proyecto.html?p=${slug}" aria-label="Ver proyecto ${project.titulo}">${imageMarkup(src,project.titulo,'4 / 3')}</a>`;
      }).join('');
    }
    thumbs.classList.remove('changing');
  },120);
}
buttons.forEach(b=>b.addEventListener('click',()=>selectTool(b.dataset.tool)));
selectTool('Procreate');

// Juego independiente: Atrapar la luz.
(function initLightGame(){
  const page=document.querySelector('.contact-layout');
  if(!page || page.dataset.lightGame==='ready') return;
  page.dataset.lightGame='ready';

  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileQuery=window.matchMedia('(max-width: 699px)');
  const total=()=>mobileQuery.matches?4:7;
  const layer=document.createElement('div');
  layer.className='light-game-layer';
  layer.setAttribute('aria-label','Luces flotantes para atrapar');
  page.appendChild(layer);

  const jar=document.createElement('div');
  jar.className='light-game-jar';
  const fallbackJar=`<svg viewBox="0 0 90 120" role="img" aria-label="Tarro de cristal">
    <path d="M27 12h36M31 12V5h28v7M25 18c-5 5-7 11-7 19v63c0 8 5 13 13 13h28c8 0 13-5 13-13V37c0-8-2-14-7-19" fill="none" stroke="#E8E4DC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 28h42M22 100h46" fill="none" stroke="#E8E4DC" stroke-width="1" opacity=".55"/>
  </svg>`;
  jar.innerHTML=`
    <button class="light-game-jar-button" type="button" aria-label="Atrapar una luz">
      <img class="light-game-jar-art" src="assets/juego/tarro.svg" alt="" width="90" height="120">
      <span class="light-game-fill" aria-hidden="true"></span>
    </button>
    <span class="light-game-count" aria-live="polite">0/7</span>
    <button class="light-game-release" type="button" hidden>Soltar las luces</button>`;
  page.appendChild(jar);

  const jarButton=jar.querySelector('.light-game-jar-button');
  const jarArt=jar.querySelector('.light-game-jar-art');
  jarArt.addEventListener('error',()=>{jarArt.replaceWith(document.createRange().createContextualFragment(fallbackJar));},{once:true});
  const fill=jar.querySelector('.light-game-fill');
  const count=jar.querySelector('.light-game-count');
  const release=jar.querySelector('.light-game-release');
  const positions=[
    [35,78],[57,70],[45,58],[31,51],[61,43],[42,34],[55,25]
  ];
  let caught=0, pointer={x:-1000,y:-1000}, frame=0, last=0;
  let orbs=[];
  const maxSpeed=.22;
  const rand=(a,b)=>a+Math.random()*(b-a);
  const bounds=()=>({w:layer.clientWidth,h:layer.clientHeight});

  function updateJar(){
    count.textContent=`${caught}/${total()}`;
    count.setAttribute('aria-label',`${caught} de ${total()} luces atrapadas`);
    fill.innerHTML=positions.slice(0,caught).map(([x,y])=>
      `<i class="light-game-fill-dot" style="left:${x}%;top:${y}%"></i>`
    ).join('');
    const full=caught>=total();
    jar.classList.toggle('is-full',full);
    release.hidden=!full;
    jarButton.disabled=full;
    jarButton.setAttribute('aria-label',full?'Tarro lleno':'Atrapar una luz');
  }

  function placeOrb(orb){
    orb.el.style.left=`${orb.x-20}px`;
    orb.el.style.top=`${orb.y-20}px`;
  }

  function makeOrb(index){
    const el=document.createElement('button');
    el.type='button';
    el.className='light-game-orb';
    el.setAttribute('aria-label',`Atrapar luz ${index+1}`);
    el.innerHTML='<span class="visually-hidden">Atrapar luz</span>';
    const {w,h}=bounds();
    const orb={
      el,x:rand(34,Math.max(35,w-34)),y:rand(45,Math.max(46,h-45)),
      vx:reduced?0:rand(-maxSpeed,maxSpeed),vy:reduced?0:rand(-maxSpeed,maxSpeed),
      size:rand(14,22),phase:rand(0,Math.PI*2),caught:false
    };
    el.style.setProperty('--orb-size',`${orb.size}px`);
    el.addEventListener('click',()=>catchOrb(orb));
    layer.appendChild(el);
    placeOrb(orb);
    return orb;
  }

  function seed(){
    layer.innerHTML='';
    orbs=[];
    const amount=total();
    for(let i=0;i<amount;i++) orbs.push(makeOrb(i));
  }

  function catchOrb(orb){
    if(orb.caught || caught>=total()) return;
    orb.caught=true;
    const start=orb.el.getBoundingClientRect();
    const end=jarButton.getBoundingClientRect();
    const dx=end.left+end.width/2-(start.left+start.width/2);
    const dy=end.top+end.height*.28-(start.top+start.height/2);
    const lift=Math.min(-28,dy*.18);
    const animation=orb.el.animate([
      {transform:'translate3d(0,0,0) scale(1)',opacity:1},
      {transform:`translate3d(${dx*.55}px,${dy*.55+lift}px,0) scale(.72)`,opacity:1,offset:.62},
      {transform:`translate3d(${dx}px,${dy}px,0) scale(.12)`,opacity:0}
    ],{duration:350,easing:'cubic-bezier(.45,0,.7,1)',fill:'forwards'});
    orb.el.disabled=true;
    animation.onfinish=()=>{
      orb.el.remove();
      orbs=orbs.filter(item=>item!==orb);
      caught=Math.min(total(),caught+1);
      updateJar();
    };
  }

  jarButton.addEventListener('click',()=>{
    if(caught>=total()) return;
    const available=orbs.find(orb=>!orb.caught);
    if(available) catchOrb(available);
  });

  release.addEventListener('click',()=>{
    caught=0;
    updateJar();
    seed();
  });

  page.addEventListener('pointermove',event=>{
    if(mobileQuery.matches || reduced) return;
    const rect=layer.getBoundingClientRect();
    pointer.x=event.clientX-rect.left;
    pointer.y=event.clientY-rect.top;
  },{passive:true});
  page.addEventListener('pointerleave',()=>{pointer.x=-1000;pointer.y=-1000;});

  function tick(time){
    if(!reduced){
      const dt=Math.min(32,time-(last||time));
      last=time;
      const {w,h}=bounds();
      for(const orb of orbs){
        if(orb.caught) continue;
        orb.phase+=dt*.0014;
        let ax=Math.sin(orb.phase*.8)*.0007;
        let ay=Math.cos(orb.phase*.65)*.0006;
        if(!mobileQuery.matches){
          const dx=orb.x-pointer.x,dy=orb.y-pointer.y;
          const distance=Math.hypot(dx,dy);
          if(distance>0 && distance<110){
            const force=(110-distance)/110*.012;
            ax+=(dx/distance)*force;
            ay+=(dy/distance)*force;
          }
        }
        orb.vx=Math.max(-maxSpeed,Math.min(maxSpeed,orb.vx+ax*dt));
        orb.vy=Math.max(-maxSpeed,Math.min(maxSpeed,orb.vy+ay*dt));
        orb.vx*=.999;orb.vy*=.999;
        orb.x+=orb.vx*dt;orb.y+=orb.vy*dt;
        if(orb.x<22){orb.x=22;orb.vx=Math.abs(orb.vx)*.65;}
        if(orb.x>w-22){orb.x=w-22;orb.vx=-Math.abs(orb.vx)*.65;}
        if(orb.y<22){orb.y=22;orb.vy=Math.abs(orb.vy)*.65;}
        if(orb.y>h-22){orb.y=h-22;orb.vy=-Math.abs(orb.vy)*.65;}
        orb.el.style.setProperty('--orb-opacity',String(.875+.125*Math.sin(orb.phase*1.7)));
        placeOrb(orb);
      }
    }
    frame=requestAnimationFrame(tick);
  }

  mobileQuery.addEventListener?.('change',()=>{
    caught=0;updateJar();seed();
  });
  updateJar();
  seed();
  if(!reduced) frame=requestAnimationFrame(tick);
  window.addEventListener('pagehide',()=>{cancelAnimationFrame(frame);},{once:true});
})();
