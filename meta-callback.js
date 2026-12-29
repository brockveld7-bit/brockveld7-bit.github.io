'use strict';
function bccMetaParse(search){
  if(typeof search!=='string'||search.length>16000)throw Error('Retorno inválido.');
  const p=new URLSearchParams(search);
  if(p.getAll('state').length!==1||!/^[A-Za-z0-9_-]{40,128}$/.test(p.get('state')||''))throw Error('Estado inválido.');
  const d={state:p.get('state')};
  if(p.has('error'))d.error='access_denied';
  else{if(p.getAll('code').length!==1||!/^[A-Za-z0-9_.~-]{1,8192}$/.test(p.get('code')||''))throw Error('Código inválido.');d.code=p.get('code');}
  return d;
}
function bccMetaReturn(search){return 'http://127.0.0.1:8876/oauth/meta/callback?'+new URLSearchParams(bccMetaParse(search)).toString();}
if(typeof window!=='undefined'){
  const search=window.location.search;
  window.history.replaceState(null,'',window.location.pathname);
  try{
    const d=bccMetaParse(search);
    if(d.state.startsWith('iaadsr_')){
      const status=document.querySelector('#callbackStatus');
      if(d.error){status.textContent='Autorização não concluída na Meta. Avise o Roger; nenhum acesso foi conectado.';}
      else{
        status.textContent='A Meta retornou uma resposta temporária. A conexão ainda depende de validação no Mac do Roger. Copie a resposta abaixo e envie somente ao Roger por mensagem privada, imediatamente. Não publique este conteúdo.';
        const label=document.createElement('label');label.htmlFor='remoteResponse';label.textContent='Resposta temporária para o Roger';
        const field=document.createElement('textarea');field.id='remoteResponse';field.readOnly=true;field.rows=8;field.cols=70;field.autocomplete='off';field.spellcheck=false;field.value=JSON.stringify(d);
        const button=document.createElement('button');button.textContent='Selecionar resposta para copiar';button.addEventListener('click',()=>{field.focus();field.select();});
        document.querySelector('main').append(label,field,button);
      }
    }else window.location.replace(bccMetaReturn(search));
  }catch(e){document.querySelector('#callbackStatus').textContent='Não foi possível validar este retorno. Solicite um novo link ao Roger.';}
}
if(typeof module!=='undefined')module.exports={bccMetaReturn,bccMetaParse};
