/* Яндекс Метрика: код счётчика загружается после первого действия посетителя
   (прокрутка, движение мыши, касание, клавиша), чтобы не тормозить открытие страницы.
   Вызовы ym() до загрузки копятся в очереди и отправляются потом. */
(function(w,d){
  var ID=114669607, SRC="https://mc.yandex.ru/metrika/tag.js", done=false;
  w.ym=w.ym||function(){(w.ym.a=w.ym.a||[]).push(arguments)}; w.ym.l=1*new Date();
  w.ym(ID,"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});
  w.ymGoal=function(g){try{w.ym(ID,"reachGoal",g)}catch(e){}};
  var EV=["scroll","wheel","mousemove","pointerdown","touchstart","keydown"];
  function load(){
    if(done)return; done=true;
    EV.forEach(function(e){w.removeEventListener(e,load,{passive:true})});
    var go=function(){var s=d.createElement("script");s.async=true;s.src=SRC;d.head.appendChild(s)};
    (w.requestIdleCallback||function(f){setTimeout(f,1)})(go,{timeout:2000});
  }
  EV.forEach(function(e){w.addEventListener(e,load,{passive:true})});
  d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="t.me/KubrakovaES"]');if(a)w.ymGoal("tg_click");});
  function banner(){
    var K="cookieOk";
    try{if(localStorage.getItem(K))return}catch(e){}
    var b=d.createElement("div");
    b.setAttribute("role","region");b.setAttribute("aria-label","Уведомление о cookie");
    b.style.cssText="position:fixed;left:16px;bottom:16px;z-index:50;max-width:340px;background:#fff;color:#0f2a33;border:1px solid #d3e4e8;border-radius:14px;box-shadow:0 8px 24px rgba(15,42,51,.12);padding:12px 14px;font:13px/1.45 Manrope,system-ui,sans-serif;display:flex;gap:12px;align-items:center";
    b.innerHTML='<span>Сайт использует cookie и Яндекс Метрику, чтобы собирать обезличенную статистику посещений. <a href="/privacy/" style="color:inherit;display:inline-block;padding:3px 0">Подробнее</a></span><button type="button" style="flex:none;font:inherit;font-weight:700;border:0;border-radius:10px;padding:8px 12px;min-height:36px;background:#0a7d82;color:#fff;cursor:pointer">Понятно</button>';
    b.querySelector("button").onclick=function(){try{localStorage.setItem(K,"1")}catch(e){}b.remove()};
    d.body.appendChild(b);
  }
  if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",banner);else banner();
})(window,document);
