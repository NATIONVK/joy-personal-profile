/* JOY.OS Phase 2: install and connection status. */
(()=>{
  const tools=document.getElementById('joy-os-tools');
  if(!tools)return;
  const status=document.createElement('span');
  status.id='joy-os-network';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  const install=document.createElement('button');
  install.id='joy-os-install';install.type='button';install.textContent='INSTALL APP';install.hidden=true;
  tools.append(status,install);
  const updateStatus=()=>{
    const online=navigator.onLine;
    status.textContent=online?'● ONLINE':'● OFFLINE';
    status.dataset.state=online?'online':'offline';
  };
  addEventListener('online',updateStatus);addEventListener('offline',updateStatus);updateStatus();
  let installPrompt=null;
  addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();installPrompt=event;install.hidden=false;
  });
  install.addEventListener('click',async()=>{
    if(!installPrompt)return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt=null;install.hidden=true;
  });
  addEventListener('appinstalled',()=>{install.hidden=true;status.textContent='● APP INSTALLED';});
  if('serviceWorker' in navigator && location.protocol.startsWith('http')){
    addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(error=>{
      console.warn('JOY.OS offline support could not be registered:',error);
    }));
  }
})();
