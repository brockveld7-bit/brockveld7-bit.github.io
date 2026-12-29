'use strict';
function bccMetaReturn(search){
  if(typeof search!=='string'||search.length>16000)throw Error('Retorno inválido.');
  const p=new URLSearchParams(search);
  if(p.getAll('state').length!==1||!/^[A-Za-z0-9_-]{40,128}$/.test(p.get('state')||''))throw Error('Estado inválido.');
  const q=new URLSearchParams({state:p.get('state')});
  if(p.has('error')){q.set('error','access_denied');}
  else{if(p.getAll('code').length!==1||!/^[A-Za-z0-9_.~-]{1,8192}$/.test(p.get('code')||''))throw Error('Código inválido.');q.set('code',p.get('code'));}
  return 'http://127.0.0.1:8876/oauth/meta/callback?'+q.toString();
}
if(typeof window!=='undefined'){
  const search=window.location.search;
  window.history.replaceState(null,'',window.location.pathname);
  try{const target=bccMetaReturn(search);window.location.replace(target);}
  catch(e){document.querySelector('#callbackStatus').textContent='Não foi possível validar este retorno. Inicie novamente a conexão pelo painel no Mac.';}
}
if(typeof module!=='undefined')module.exports={bccMetaReturn};
