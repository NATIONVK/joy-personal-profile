
/* JOY.OS Phase 1: accessible quick navigation and page search. */
(()=> {
  const pages=[...document.querySelectorAll('main .page')];
  const top=document.querySelector('.top');
  const prev=document.getElementById('prev');
  const next=document.getElementById('next');
  if(!pages.length||!top||!prev||!next)return;
  const titleOf=(page,index)=>{
    const heading=page.querySelector('h1,h2');
    return heading?heading.textContent.replace(/\\s+/g,' ').trim():('Page '+(index+1));
  };
  const tools=document.createElement('div');
  tools.id='joy-os-tools';
  const toggle=document.createElement('button');
  toggle.id='joy-os-toggle';toggle.type='button';toggle.textContent='EXPLORE ☰';
  toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','joy-os-panel');
  tools.appendChild(toggle);top.appendChild(tools);
  const panel=document.createElement('aside');
  panel.id='joy-os-panel';panel.hidden=true;panel.setAttribute('aria-label','Explore pages');
  panel.innerHTML='<div class="joy-os-panel-head"><strong>JOY.OS / NAVIGATION</strong><button id="joy-os-close" type="button" aria-label="Close navigation">×</button></div><label for="joy-os-search" class="joy-os-label">SEARCH THIS UNIVERSE</label><input id="joy-os-search" type="search" placeholder="Find a page or topic..." autocomplete="off"><div id="joy-os-links"></div><div class="joy-os-owner"><b>OWNER CONSOLE · LOCKED</b>Private editing and visitor-message storage will be enabled only after secure backend authentication is configured. This public page does not store admin passwords.</div>';
  document.body.appendChild(panel);
  const search=panel.querySelector('#joy-os-search');
  const links=panel.querySelector('#joy-os-links');
  const close=()=>{panel.hidden=true;toggle.setAttribute('aria-expanded','false')};
  const open=()=>{panel.hidden=false;toggle.setAttribute('aria-expanded','true');search.focus()};
  function goTo(index){
    const active=pages.findIndex(p=>p.classList.contains('active'));
    let delta=index-active;
    const button=delta<0?prev:next;
    for(let i=0;i<Math.abs(delta);i++)button.click();
    close();toggle.focus();
  }
  function render(query=''){
    links.replaceChildren();
    const q=query.trim().toLowerCase();
    let count=0;
    pages.forEach((page,index)=>{
      const title=titleOf(page,index);
      const content=(title+' '+page.textContent).toLowerCase();
      if(q&&!content.includes(q))return;
      const button=document.createElement('button');
      button.type='button';button.className='joy-os-link';
      const number=document.createElement('span');number.textContent=String(index+1).padStart(2,'0');
      const label=document.createElement('strong');label.textContent=title;
      button.append(number,label);button.addEventListener('click',()=>goTo(index));
      links.appendChild(button);count++;
    });
    if(!count){const empty=document.createElement('div');empty.id='joy-os-empty';empty.textContent='No matching page found. Try another word.';links.appendChild(empty)}
  }
  toggle.addEventListener('click',()=>panel.hidden?open():close());
  panel.querySelector('#joy-os-close').addEventListener('click',()=>{close();toggle.focus()});
  search.addEventListener('input',()=>render(search.value));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){close();toggle.focus()}});
  document.addEventListener('click',event=>{if(!panel.hidden&&!panel.contains(event.target)&&!toggle.contains(event.target))close()});
  render();
})();
