(function(){
  var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
  TM.init();
  var form=$('#reg'),dlg=$('#dlg'),ph=$('#phone'),sending=false;
  $$('[data-open]').forEach(function(b){b.addEventListener('click',function(){dlg.showModal();setTimeout(function(){$('#full_name').focus()},80)})});
  $('[data-close]').addEventListener('click',function(){dlg.close()});
  dlg.addEventListener('mousedown',function(e){if(e.target===dlg)dlg.close()});
  /* phone button shows only when no other button is on screen */
  var dock=$('.dock'),seen=new Set(),io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?seen.add(e.target):seen.delete(e.target)});dock.classList.toggle('on',!seen.size)});
  $$('main [data-open]').forEach(function(b){io.observe(b)});
  ph.addEventListener('input',function(){var v=ph.value.replace(/\D/g,'');if(v.length===11&&v[0]==='1')v=v.slice(1);v=v.slice(0,10);ph.value=v.length>6?'('+v.slice(0,3)+') '+v.slice(3,6)+'-'+v.slice(6):v.length>3?'('+v.slice(0,3)+') '+v.slice(3):v});
  var rules={full_name:function(v){return /\S+\s+\S+/.test(v.trim())},phone:function(v){return v.replace(/\D/g,'').length===10},email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())}};
  function check(el){var ok=rules[el.name](el.value);el.closest('.f').classList.toggle('bad',!ok);el.setAttribute('aria-invalid',ok?'false':'true');return ok}
  var ins=$$('input',form);
  ins.forEach(function(el){el.addEventListener('blur',function(){if(el.value)check(el)});el.addEventListener('input',function(){if(el.closest('.f').classList.contains('bad'))check(el)})});
  form.addEventListener('submit',function(e){
    e.preventDefault();if(sending)return;
    var bad=ins.filter(function(el){return !check(el)});if(bad.length){bad[0].focus();return}
    sending=true;var btn=$('button[type=submit]',form),lab=$('[data-lab]',btn),was=lab.innerHTML;btn.disabled=true;lab.textContent='Saving Your Seat';$('#fail').style.display='none';
    var full=form.full_name.value.trim().replace(/\s+/g,' '),sp=full.indexOf(' '),q=new URLSearchParams(location.search),ev=TM.next();
    var data={full_name:full,first_name:full.slice(0,sp),last_name:full.slice(sp+1),email:form.email.value.trim(),phone:'+1'+ph.value.replace(/\D/g,''),source:'New to Medicare Webinar',page:location.origin+location.pathname,event_start:ev?ev.toISOString():'',event_day:ev?TM.fmt(ev,{weekday:'long',month:'long',day:'numeric'})+' at '+TM.time(ev):'',submitted_at:new Date().toISOString()};
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid'].forEach(function(k){if(q.get(k))data[k]=q.get(k)});
    function go(){try{sessionStorage.setItem('tm_seat',JSON.stringify({first_name:data.first_name}))}catch(z){}location.href=TM.THANKS}
    if(!TM.WEBHOOK){setTimeout(go,300);return}
    /* a failed send must show an error, never a fake success */
    fetch(TM.WEBHOOK,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(data).toString()}).then(go,function(){sending=false;btn.disabled=false;lab.innerHTML=was;$('#fail').style.display='block'});
  });
})();
