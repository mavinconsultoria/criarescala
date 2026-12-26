/* Calculadoras do Criar Escala. As contas ficam em CE_CALC (testadas fora do navegador); o resto só liga os campos. */
(function(root){
  'use strict';
  var C={
    num:function(s){ // aceita 2200 / 2.200 / 2.200,50 / 2200.50
      s=String(s==null?'':s).replace(/[^\d.,-]/g,'');if(!s)return NaN;
      if(s.indexOf(',')>=0)s=s.replace(/\./g,'').replace(',','.');
      else if(/^-?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
      return /^-?\d*\.?\d+$|^-?\d+\.$/.test(s)?parseFloat(s):NaN},
    hora:function(sal,div){return sal/div},
    extra:function(sal,div,adic,horas){var h=sal/div,e=h*(1+adic/100),t=e*horas;return {hora:h,extra:e,total:t,dsr:t/6}},
    dsr:function(sal,div,adic,sem){var e=sal/div*(1+adic/100),t=sem.reduce(function(a,b){return a+b},0)*e;return {extra:e,total:t,dsr:t/6,soma:t+t/6}},
    /* entrada e saída em minutos do dia; saída menor ou igual à entrada = dia seguinte */
    noite:function(ent,sai,pausa,depois){
      if(sai<=ent)sai+=1440;var m=0;
      [[-120,300],[1320,1740]].forEach(function(f){m+=Math.max(0,Math.min(sai,f[1])-Math.max(ent,f[0]))});
      var cheia=(ent<=1320&&sai>=1740),pr=0;
      if(depois&&cheia)pr=sai-1740;
      return {relogio:Math.max(0,m-(pausa||0)),prorroga:pr,cheia:cheia}},
    noturno:function(sal,div,adic,ent,sai,pausa,noites,depois){
      var n=C.noite(ent,sai,pausa,depois),h=(n.relogio+n.prorroga)/52.5,v=sal/div*adic/100;
      return {hora:sal/div,porHora:v,horasNoite:h,relogio:n.relogio+n.prorroga,cheia:n.cheia,noite:h*v,total:h*v*noites}}
  };
  if(typeof module!=='undefined'&&module.exports){module.exports=C;return}
  root.CE_CALC=C;
  var d=document,f=d.querySelector('form[data-calc]');if(!f)return;
  var $=function(n){return f.elements[n]},out=function(k,v){var e=d.querySelector('[data-r="'+k+'"]');if(e)e.textContent=v};
  var R=function(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})};
  var hm=function(h){var m=Math.round(h*60);return Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'')};
  function ler(n,min,max,msg,vazio){
    var el=$(n),v=C.num(el.value);if(vazio!=null&&el.value.trim()==='')v=vazio;
    var ok=isFinite(v)&&v>=min&&v<=max,er=d.getElementById(n+'-erro');
    el.setAttribute('aria-invalid',ok?'false':'true');if(er)er.textContent=ok?'':msg;
    return ok?v:null}
  function min(n){var m=/^(\d\d):(\d\d)/.exec($(n).value);return m?+m[1]*60+ +m[2]:null}
  function limpa(){d.querySelectorAll('[data-r]').forEach(function(e){e.textContent='—'})}
  function calc(){
    var sal=ler('salario',1,1e6,'Escreva o salário, por exemplo 2.200.'),div=ler('divisor',1,220,'Use um divisor de até 220.'),t=f.getAttribute('data-calc');
    var ad=t==='noturno'?ler('adicional',20,500,'O mínimo na CLT é 20%.'):ler('adicional',50,500,'O mínimo é 50%.');
    if(t==='extra'){var h=ler('horas',0,300,'Escreva as horas, por exemplo 10.'),m=ler('minutos',0,59,'De 0 a 59.',0);
      if([sal,div,ad,h,m].indexOf(null)>=0)return limpa();
      var r=C.extra(sal,div,ad,h+m/60);out('total',R(r.total));out('hora',R(r.hora));out('extra',R(r.extra));out('dsr',R(r.dsr))}
    if(t==='dsr'){var s=[1,2,3,4,5].map(function(i){return ler('s'+i,0,80,'',0)});
      var es=d.getElementById('sem-erro');es.textContent=s.indexOf(null)>=0?'Confira as horas: use números de 0 a 80.':'';
      if([sal,div,ad].concat(s).indexOf(null)>=0)return limpa();
      var q=C.dsr(sal,div,ad,s);out('dsr',R(q.dsr));out('extra',R(q.extra));out('total',R(q.total));out('soma',R(q.soma))}
    if(t==='noturno'){var e=min('entrada'),x=min('saida'),p=ler('pausa',0,300,'De 0 a 300 minutos.',0),n=ler('noites',1,31,'De 1 a 31.');
      if([sal,div,ad,p,n,e,x].indexOf(null)>=0)return limpa();
      var c=C.noturno(sal,div,ad,e,x,p,n,$('depois').checked);
      out('total',R(c.total));out('porHora',R(c.porHora));out('noite',R(c.noite));out('horasNoite',hm(c.horasNoite)+' (no relógio, '+hm(c.relogio/60)+')')}
  }
  var ev=false;
  f.addEventListener('input',function(){calc();if(!ev&&typeof root.gtag==='function'){ev=true;root.gtag('event','calculadora_usada',{calculadora:f.getAttribute('data-calc')})}});
  f.addEventListener('submit',function(e){e.preventDefault();calc()});
  calc();
})(typeof window!=='undefined'?window:this);
