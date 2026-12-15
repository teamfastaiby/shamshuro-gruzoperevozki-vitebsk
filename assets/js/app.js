(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var rv=$$(".rv");
  if("IntersectionObserver" in window && !reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    rv.forEach(function(e){io.observe(e)});
  } else { rv.forEach(function(e){e.classList.add("in")}); }

  var bg=$(".bg"), mnav=$(".mnav");
  if(bg&&mnav){
    bg.addEventListener("click",function(){
      var on=mnav.classList.toggle("on");
      document.body.style.overflow=on?"hidden":"";
      bg.setAttribute("aria-expanded",on?"true":"false");
    });
    $$("a",mnav).forEach(function(a){a.addEventListener("click",function(){mnav.classList.remove("on");document.body.style.overflow=""})});
  }

  /* термо-шкала: −20…+20 */
  var tR=$("#tempRange");
  if(tR){
    var mk=$("#tempMk"), tv=$("#tempVal"), td=$("#tempDesc");
    function upd(){
      var t=parseInt(tR.value,10);
      var pct=(t+20)/40*100;
      mk.style.left=pct+"%";
      tv.textContent=(t>0?"+":"")+t+" °C";
      tv.style.color = t<=0 ? "#2C7FA8" : (t<10 ? "#8A7F58" : "#D9542F");
      var txt;
      if(t<=-10) txt="<b>Заморозка.</b> Мороженые продукты, полуфабрикаты, мясо и рыба. Рефрижератор держит минус на всём маршруте.";
      else if(t<0) txt="<b>Минус.</b> Охлаждённые и замороженные продукты, доставка между складами и магазинами.";
      else if(t<=8) txt="<b>Холодильный режим.</b> Молочная продукция, мясо, овощи, кондитерка, напитки.";
      else if(t<=16) txt="<b>Прохлада.</b> Шоколад, косметика, лекарства без заморозки, техника, которой не нужен перегрев.";
      else txt="<b>Плюсовая температура.</b> Сухие продукты, личные вещи, стройматериалы, бытовая техника.";
      td.innerHTML=txt;
    }
    tR.addEventListener("input",upd); upd();
  }

  /* калькулятор: машина 35 р/ч + грузчик 15 р/ч */
  var hR=$("#hours"), lR=$("#loaders");
  if(hR&&lR){
    var sum=$("#calcSum"), det=$("#calcDet");
    function upd(){
      var h=+hR.value, l=+lR.value;
      $("#hoursOut").textContent=h+" ч";
      $("#loadersOut").textContent=l===0?"без грузчиков":l+" чел.";
      var car=h*35, ld=h*l*15, total=car+ld;
      sum.textContent=total.toLocaleString("ru-RU")+" р.";
      det.innerHTML="Машина: "+h+" ч × 35 р. = "+car+" р."+(l>0?"<br>Грузчики: "+l+" × "+h+" ч × 15 р. = "+ld+" р.":"<br>Грузчики не выбраны");
      var f=$("#leadForm");
      if(f){
        var a=$("[name=hours]",f); if(a) a.value=h;
        var b=$("[name=loaders]",f); if(b) b.value=l;
      }
    }
    hR.addEventListener("input",upd); lR.addEventListener("input",upd); upd();
  }
  var go=$("#calcGo");
  if(go){go.addEventListener("click",function(e){e.preventDefault();var t=$("#lead");if(t)t.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});var f=$("#leadForm");if(f){var n=$("[name=name]",f);if(n)setTimeout(function(){n.focus({preventScroll:true})},600)}})}

  /* форма -> WhatsApp */
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var d=new FormData(f), lines=[f.getAttribute("data-head")||"Заявка с сайта"];
      d.forEach(function(v,k){
        if(!v) return;
        var el=f.querySelector('[name="'+k+'"]');
        lines.push((el&&el.getAttribute("data-label")||k)+": "+v);
      });
      window.open("https://wa.me/"+f.getAttribute("data-wa")+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
      var ok=$(".form__ok",f); if(ok) ok.classList.add("on");
    });
  });
})();
