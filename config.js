/* Tim McCabe webinar funnel settings. The ONLY file to edit before launch. Every page reads it. */
window.TM = {
  FIRST_CLASS: "2027-01-05T19:00", // first class, local time in TZ
  WEEKLY: true,      // true = rolls to the next Tuesday by itself. false = one class only.
  TZ: "America/New_York",
  LENGTH_MIN: 60,    // only used for the calendar entry
  WEBHOOK: "",       // GoHighLevel inbound webhook. Empty = safe preview, nothing is sent.
  JOIN_URL: "",      // Zoom link, added to the calendar entry
  CALENDAR_URL: "",  // GHL calendar widget link for book.html
  ORGS: "", PLANS: "", // Medicare disclaimer counts. The required line prints in every footer once both are set.
  PRIVACY_URL: "", TERMS_URL: "",
  THANKS: "confirmed.html"
};
(function(){
  var L=window.TM,d=document;
  /* wall-clock time in L.TZ to a real Date, correct across daylight saving */
  function at(y,m,dd,h,mi){var u=Date.UTC(y,m-1,dd,h,mi),p={};new Intl.DateTimeFormat('en-US',{timeZone:L.TZ,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(new Date(u)).forEach(function(x){p[x.type]=+x.value});return new Date(u-(Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-u))}
  L.next=function(now){var m=/^(\d+)-(\d+)-(\d+)T(\d+):(\d+)/.exec(L.FIRST_CLASS||'');if(!m)return null;now=now||new Date();for(var w=0;w<(L.WEEKLY?520:1);w++){var x=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]+7*w)),e=at(x.getUTCFullYear(),x.getUTCMonth()+1,x.getUTCDate(),+m[4],+m[5]);if(e.getTime()+15*6e4>now.getTime())return e}return null};
  L.fmt=function(e,o){o.timeZone=L.TZ;return e.toLocaleDateString('en-US',o)};
  L.time=function(e){var z=new Intl.DateTimeFormat('en-US',{timeZone:L.TZ,timeZoneName:'short'}).formatToParts(e).filter(function(x){return x.type==='timeZoneName'})[0].value;return e.toLocaleTimeString('en-US',{timeZone:L.TZ,hour:'numeric',minute:'2-digit'}).replace(':00','')+' '+z};
  L.init=function(){
    d.documentElement.classList.add('js');
    var $$=function(s){return [].slice.call(d.querySelectorAll(s))};
    $$('[data-year]').forEach(function(n){n.textContent=new Date().getFullYear()});
    var e=L.next();
    if(e){var v={day:L.fmt(e,{weekday:'long'}),date:L.fmt(e,{month:'long',day:'numeric'}),time:L.time(e),mon:L.fmt(e,{month:'short'}),num:L.fmt(e,{day:'numeric'})};
      Object.keys(v).forEach(function(k){$$('[data-'+k+']').forEach(function(n){n.textContent=v[k]})});$$('[data-dated]').forEach(function(n){n.hidden=false})}
    if(L.ORGS&&L.PLANS)$$('[data-tpmo]').forEach(function(n){n.textContent='We do not offer every plan available in your area. Currently we represent '+L.ORGS+' organizations which offer '+L.PLANS+' products in your area. Please contact Medicare.gov, 1-800-MEDICARE, or your local State Health Insurance Program (SHIP) to get information on all of your options.';n.hidden=false});
    $$('[data-legal]').forEach(function(n){[['PRIVACY_URL','Privacy Policy'],['TERMS_URL','Terms']].forEach(function(k){if(L[k[0]]){var a=d.createElement('a');a.href=L[k[0]];a.textContent=k[1];n.appendChild(a);n.hidden=false}})});
    var r=$$('.rv');
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});r.forEach(function(n){io.observe(n)})}else r.forEach(function(n){n.classList.add('in')});
  };
})();
